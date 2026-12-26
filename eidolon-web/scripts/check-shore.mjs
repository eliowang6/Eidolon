// Run against a built site served locally, e.g. node scripts/check-shore.mjs http://127.0.0.1:4367/
import assert from 'node:assert/strict';
import puppeteer from 'puppeteer-core';
const base = new URL(process.argv[2] || 'http://localhost:4321/');
const browser = await puppeteer.launch({
  executablePath: process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  headless: true,
});
const errors = [];
try {
  const page = await browser.newPage();
  page.setDefaultTimeout(6000);
  page.on('pageerror', error => errors.push(error.message));
  await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
  await page.setRequestInterception(true);
  page.on('request', req => {
    const url = new URL(req.url());
    if (url.origin === base.origin || url.protocol === 'data:') return req.continue();
    if (url.pathname.endsWith('/updater/changelog')) {
      return req.respond({contentType:'application/json', headers:{'Access-Control-Allow-Origin':'*'},
        body:JSON.stringify({latest_version:'9.9.1',releases:[{version:'9.9.1',date:'2030-01-02',items:['Test']}]})});
    }
    return req.abort();
  });
  const go = async path => {
    const res = await page.goto(new URL(path, base).href, {waitUntil:'load'});
    assert.equal(res.status(),200,path);
    await page.evaluate(() => document.fonts.ready);
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true,path);
  };
  const checkChoice = async id => {
    const state = await page.evaluate(() => ({
      who: document.documentElement.dataset.companion,
      open: document.querySelector('[data-letter]:not([hidden])')?.dataset.letter,
      active: document.querySelector('.picker [aria-pressed=true]')?.dataset.companionSet,
      image: document.querySelector('[data-demo-screen]')?.src,
      names: [...document.querySelectorAll('[data-preview-name]')].map(el=>el.textContent),
      actual: document.querySelector('[data-round]:not([hidden]) p:last-child')?.textContent,
      expected: document.querySelector('[data-round]:not([hidden]) p:last-child')?.getAttribute('data-'+document.documentElement.dataset.companion),
      destinations: [...document.querySelectorAll('[data-shore-chat]')].map(el=>el.href),
    }));
    assert.deepEqual([state.who,state.open,state.active],[id,id,id]);
    assert.ok(state.image.endsWith('-'+id+'.jpg'));
    assert.ok(state.actual && state.actual === state.expected);
    assert.ok(state.names[0] && state.names.every(name=>name===state.names[0]));
    assert.equal(state.destinations.length,3);
    for (const href of state.destinations) {
      const url = new URL(href);
      assert.equal(url.searchParams.get('companion'),id);
      assert.equal(url.searchParams.get('shore'),'interview');
      assert.equal(url.searchParams.get('view'),'chat');
      assert.equal(url.searchParams.get('lang'),page.url().includes('/en/')?'en':'zh');
    }
  };
  for (const width of [390,1366]) {
    await page.setViewport({width,height:844});
    for (const locale of ['', 'en/']) {
      await go(locale+'?c=otter&utm_source=shore');
      await checkChoice('otter');
      await page.click('.envelope');
      await page.click('[data-writer="ael"]');
      await page.keyboard.press('Escape');
      await checkChoice('ael');
      await page.click('[data-next]');
      await checkChoice('ael');
      await page.click('.picker [data-companion-set="fea"]');
      await checkChoice('fea');
      await page.reload();
      await checkChoice('fea');
      await page.click('[data-tide-light]');
      await go(locale+'about.html');
      assert.equal(await page.$eval('html',e=>e.dataset.tide),'night');
      assert.equal(await page.$eval('.cast-list [aria-pressed=true]',e=>e.dataset.companionSet),'fea');
      await page.click('.cast-list [data-companion-set="ael"]');
      await go(locale);
      await checkChoice('ael');
      const other = await page.$eval('[data-lang-switch]',e=>e.href);
      await go(other);
      await checkChoice('ael');
      await page.click('[data-forget]');
      await checkChoice('otter');
      await go(locale+'login.html?invite=example');
      const entry=await page.$eval('.entry-actions [data-resume]',e=>({y:e.getBoundingClientRect().bottom,url:e.href}));
      assert.ok(entry.y<844);
      const query = new URL(entry.url).searchParams;
      assert.equal(query.get('mode'),'login');
      assert.equal(query.has('companion'),false);
      assert.equal(query.get('invite'),'example');
      await go(locale+'register.html?invite=example');
      const start = await page.$eval('.entry-actions a:first-child',e=>e.href);
      assert.equal(new URL(start).searchParams.get('shore'),'interview');
      assert.equal(new URL(start).searchParams.get('invite'),'example');
      await go(locale+'blog.html#guide');
      assert.ok(await page.$$eval('[data-art-cat]:not([hidden])',cards=>cards.length>0 && cards.every(c=>c.dataset.artCat==='guide')));
      await page.click('[data-cat-pill="all"]');
      await page.waitForFunction(()=>!document.querySelector('[data-art-cat][hidden]'));
      await go(locale+'changelog.html');
      await page.waitForFunction(()=>document.querySelector('[data-cl-current]').textContent.includes('9.9.1'));
      assert.equal(await page.$eval('[data-cl-span-to]',e=>e.textContent),'9.9.1');
      assert.equal(await page.$eval('[data-day-iso]',e=>e.dataset.dayIso),'2030-01-02');
      await go(locale+'investors.html');
      await page.click('[data-seek="34"]');
      await page.waitForFunction(()=>document.querySelector('video').currentTime>=34 && !document.querySelector('video').paused);
      assert.equal(Math.round(await page.$eval('video',e=>e.duration)),60);
      console.log('PASS',width,locale||'zh');
    }
  }
  assert.deepEqual(errors,[]);
} finally {
  await browser.close();
}
