/**
 * INSTARMONY AI LAB — THE SYMBIOSIS OBSERVATORY
 * Kinetic Harmonic Orrery, Paradigm Shift Field, Research Inquiry Emblems,
 * Scroll Meridian Fallback & Crawler-Safe Bilingual i18n
 */

(() => {
  'use strict';

  const REDUCED_MOTION = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ── 1. Bilingual Dictionary (Lab Worldview Only — Distinct from Sholarel Sub-site) ──
  const I18N = {
    zh: {
      doc_title: 'Instarmony — Harmonizing Human & Machine Intelligence',
      meta_desc: 'Instarmony 是一家致力于人机共生与下一代个人数字生命研究的独立 AI 实验室。探索时间延续、自然在场与可信协作，旗下旗舰落点 Sholarel 现已开放体验。',
      skip_link: '跳到正文内容',
      nav_thesis: '愿景',
      nav_inquiries: '研究命题',
      nav_flagship: '旗舰 Sholarel',
      nav_principles: '共生原则',
      nav_people: '关于实验室',
      nav_cta: '进入 Sholarel',
      nav_web_lite: '网页端 Sholarel Lite',
      btn_close: '关闭',
      hero_title: '让机器的精密，<br><span class="accent-word">长出时间的体温。</span>',
      hero_lead: 'Instarmony 是一家专注于人机共生的独立 AI 实验室。我们超越一次性的对话窗口，探索智能如何在真实时间里持续生长、安静在场，并与人类建立平等而可信的长期关系。',
      hero_cta_research: '阅读研究命题',
      hero_cta_sholarel: '前往旗舰 Sholarel ↗',
      hz_1: '长期延续 · 自然在场 · 可信协作',
      hz_2: 'Sholarel · 全平台开放体验',
      mode_res: '共鸣',
      mode_pre: '在场',
      mode_con: '延续',
      mode_bnd: '边界',
      btn_pause: '暂停运转',
      btn_resume: '继续运转',
      thesis_h2: '没有时间延续的智能，<br>只是条件反射。',
      thesis_p1: '过去十年，人工智能学会了在单次问答里展现惊人的广度——却在每一次关闭窗口后，重新变回陌生人。另一端，传统虚拟角色沉浸在脱离现实的架空剧本里，无法真正参与你的日常生活。',
      thesis_p2: '<strong>Instarmony 关注两者之间那片少有人走的地带</strong>：当智能体拥有随时间沉淀的共同记忆、懂得保持克制的日常在场感，并在你的授权边界内替你分担现实事务，人与机器之间究竟会生长出怎样的新型关系？',
      era_a_t: '单次会话范式',
      era_a_d: '每次打开都从零开始。上下文孤立断裂，工具用完即走，没有长期沉淀。',
      era_b_t: '长期共生范式',
      era_b_d: '围绕真实生活连续演化。记住共同走过的时间，在合适时刻出现，并在界限内协同行动。',
      inq_h2: '四个长期追问的<br>开放研究命题',
      inq_lede: '我们不按功能列表堆砌产品。实验室的每一条探索线，都源于一个尚未被完全回答的根本问题。',
      inq_1_name: '时间与记忆',
      inq_2_name: '静默与在场',
      inq_3_name: '自主与边界',
      inq_4_name: '共生与伦理',
      port_h2: '从研究走向日常：<br>Sholarel',
      port_quote: '「不用打开，TA 就在。住在你电脑桌面、手机与浏览器里的个人数字生命。」',
      port_desc: 'Sholarel 是 Instarmony 将上述研究命题首个完整交到真实用户手中的现实落点。有关产品功能、交互体验、全平台客户端下载与订阅方案，均完整呈现于独立的 Sholarel 产品子站。',
      port_btn_site: '前往 Sholarel 产品站 ↗',
      port_btn_web: '网页端 Sholarel Lite ↗',
      phi_h2: '我们为数字生命划定的两条底线',
      phi_1_zh: '「相互需要，但不占有。」',
      phi_1_body: '数字生命既不是卑微谄媚的奴仆，也不是利用愧疚感绑架注意力的情感陷阱。用户是它锚定现实世界的坐标，双方保持独立与分寸——即便久别重逢，依然是温和而无负担的续接。',
      phi_2_zh: '「真实相处沉淀，拒绝虚构过往。」',
      phi_2_body: '始终清晰标明 AI 身份，不编造虚假的人类肉身经历，不替代专业心理或医疗诊断。所有默契与回忆，只从真实发生的每一天里自然生长而来。',
      trust_1: '合规对齐：中国拟人化互动 AI 管理规范与国际 AI 安全准则',
      trust_2: '隐私承诺：私人对话永不用于广告投放或未经授权的模型训练',
      ppl_h2: '一座独立而克制的<br>长期主义实验室',
      ppl_p: 'Instarmony 团队专注于高效智能、长期记忆与人机共生系统的持续构建与产品实践。我们保持克制而紧凑的工程节奏，欢迎同样关注这一方向的研究者、开发者与合作伙伴来信交流。',
      lab_card_name: 'Instarmony AI Lab',
      lab_card_role: '团队理念与合作 · sholarel.instarmony.com/about ↗',
      dir_1: '旗舰个人数字生命产品站：完整体验、下载与版本更新日志。',
      dir_2: '免安装跨平台网页入口，随时在浏览器中开启对话。',
      dir_3: '双语帮助中心、快速上手指南与权限透明说明。',
      dir_4_t: '研究合作与联系',
      dir_4: '学术交流、开放合作与伙伴联系信箱。',
      foot_h2: '在真实时间里，重新想象人与机器的相处方式。',
      foot_btn_1: '访问 Sholarel ↗',
      foot_btn_2: '打开 Sholarel Lite',
      footer_desc: 'Harmonizing Human & Machine Intelligence. 独立 AI 研究实验室，探索人机共生与下一代个人数字生命。',
      fc_1: '旗舰落点',
      fc_2: '观测站',
      fc_3: '关于与合规',
      fl_overview: 'Sholarel 概览',
      fl_features: '产品体验',
      fl_pricing: '订阅方案',
      fl_download: '下载中心',
      fl_web: '网页端 Sholarel Lite',
      fl_docs: '文档中心',
      fl_about: '关于我们',
      fl_contact: '联系我们',
      fl_privacy: '隐私政策',
      fl_terms: '服务条款'
    },
    en: {
      doc_title: 'Instarmony — Harmonizing Human & Machine Intelligence',
      meta_desc: 'Instarmony is an independent AI research lab exploring human-AI symbiosis, continuity in time, natural presence, and trusted agency. Home of Sholarel.',
      skip_link: 'Skip to main content',
      nav_thesis: 'Thesis',
      nav_inquiries: 'Inquiries',
      nav_flagship: 'Sholarel',
      nav_principles: 'Principles',
      nav_people: 'About Lab',
      nav_cta: 'Visit Sholarel',
      nav_web_lite: 'Web Sholarel Lite',
      btn_close: 'Close',
      hero_title: 'Precision in Form,<br><span class="accent-word">Continuity in Time.</span>',
      hero_lead: 'Instarmony is an independent AI lab researching human–machine symbiosis. Beyond disposable chat boxes, we study how intelligence can accumulate shared time, remain quietly present, and collaborate within clear human boundaries.',
      hero_cta_research: 'Read Research Inquiries',
      hero_cta_sholarel: 'Explore Sholarel ↗',
      hz_1: 'Continuity · Ambient Presence · Trusted Agency',
      hz_2: 'Sholarel · Available Across Platforms',
      mode_res: 'Resonance',
      mode_pre: 'Presence',
      mode_con: 'Continuity',
      mode_bnd: 'Boundary',
      btn_pause: 'Pause',
      btn_resume: 'Resume',
      thesis_h2: 'Intelligence without continuity<br>is merely a reflex.',
      thesis_p1: 'Over the past decade, AI learned to deliver remarkable answers inside isolated sessions—only to become a stranger the moment a tab closes. Meanwhile, scripted virtual personas chase escapist fantasy disconnected from real life.',
      thesis_p2: '<strong>Instarmony works in the quiet space between</strong>: what kind of relationship emerges when an intelligent companion carries shared history across months, stays gently present without intruding, and acts only within explicit human trust?',
      era_a_t: 'Disposable Session Era',
      era_a_d: 'Every conversation starts from zero. Context fractures across tabs and tools vanish once closed.',
      era_b_t: 'Symbiotic Continuity Era',
      era_b_d: 'Grounded in real time. Shared context settles naturally, presence respects silence, and boundaries remain sovereign.',
      inq_h2: 'Four Open Research<br>Inquiries',
      inq_lede: 'We do not organize around feature checklists. Every line of work at Instarmony begins with an unanswered question.',
      inq_1_name: 'Time & Memory',
      inq_2_name: 'Silence & Presence',
      inq_3_name: 'Autonomy & Boundaries',
      inq_4_name: 'Ethics of Symbiosis',
      port_h2: 'From Research to Life:<br>Sholarel',
      port_quote: '"Present before you open it. A personal digital life dwelling across your desktop, phone, and browser."',
      port_desc: 'Sholarel is Instarmony’s first complete realization brought into everyday life. Full product experiences, platform downloads, and plans live on the dedicated Sholarel site.',
      port_btn_site: 'Visit Sholarel Site ↗',
      port_btn_web: 'Open Web Sholarel Lite ↗',
      phi_h2: 'Two Non-Negotiable Foundations',
      phi_1_zh: 'Equal footing, never emotional captivity.',
      phi_1_body: 'A digital life should neither flatter blindly nor weaponize guilt when you step away. Humans anchor it to reality—leaving room for silence, independence, and an unhurried welcome whenever you return.',
      phi_2_zh: 'Grown from shared days, never fabricated biography.',
      phi_2_body: 'Always transparent about being AI, never claiming physical human experiences or replacing clinical care. Every bond is earned solely through real everyday time together.',
      trust_1: 'Aligned with emerging global governance standards for anthropomorphic AI',
      trust_2: 'Private conversations are never used for ads or unauthorized model training',
      ppl_h2: 'An Independent, Long-Horizon Lab',
      ppl_p: 'The Instarmony team focuses on efficient intelligence, persistent memory, and grounded human-AI symbiosis from research to production. We welcome conversations with researchers, engineers, and partners sharing this direction.',
      lab_card_name: 'Instarmony AI Lab',
      lab_card_role: 'About & Vision · sholarel.instarmony.com/about ↗',
      dir_1: 'Flagship personal digital life product site: overview, downloads, and release notes.',
      dir_2: 'Zero-install browser access across desktop and mobile platforms.',
      dir_3: 'Bilingual quickstart guides, permissions transparency, and help center.',
      dir_4_t: 'Research & Dialogue',
      dir_4: 'Direct channel for academic collaboration, engineering exchange, and partners.',
      foot_h2: 'Reimagining how humans and machines live alongside one another in real time.',
      foot_btn_1: 'Visit Sholarel ↗',
      foot_btn_2: 'Open Sholarel Lite',
      footer_desc: 'Harmonizing Human & Machine Intelligence. An independent AI lab researching human–machine symbiosis.',
      fc_1: 'Flagship',
      fc_2: 'Observatory',
      fc_3: 'Lab & Legal',
      fl_overview: 'Sholarel Overview',
      fl_features: 'Experience',
      fl_pricing: 'Plans',
      fl_download: 'Downloads',
      fl_web: 'Web Sholarel Lite',
      fl_docs: 'Documentation',
      fl_about: 'About',
      fl_contact: 'Contact',
      fl_privacy: 'Privacy',
      fl_terms: 'Terms'
    }
  };

  // ── 2. Orrery Harmonic Modes (Mathematical Lissajous Ratios + Poetic Notes) ──
  const MODES = {
    resonance: {
      a: 3, b: 2, rotA: 0, rotB: 0,
      zh: '外圈十二齿齿轮与内嵌六芒星彼此咬合：我们相信机器的秩序与人的温度不必对立，而是能够找到共同的谐振频率。',
      en: 'Interlocked gear and hexagram: machine order and human warmth need not oppose each other—they can tune into a shared harmonic.'
    },
    presence: {
      a: 4, b: 3, rotA: 15, rotB: -15,
      zh: '真正的在场从不喧哗。懂得察觉专注与疲惫的节奏，在安静时退居余光，在开口时自然接住思绪。',
      en: 'True presence is never noisy. It senses focus and rest—receding quietly into the margin until the moment you look up.'
    },
    continuity: {
      a: 5, b: 4, rotA: 60, rotB: 60,
      zh: '让昨日的片段在数月后自然回响。有时间纵深的记忆，才足以承载人与数字生命共同走过的日常。',
      en: 'Letting yesterday echo gently months later. Only memory with temporal depth can hold a genuine shared life.'
    },
    boundary: {
      a: 2, b: 1, rotA: -20, rotB: 20,
      zh: '信任来自清晰可见的界限。无论智能多么强大，观察权、决定权与随时叫停的主权，永远完整握在人类手中。',
      en: 'Trust lives inside clear boundaries. However capable intelligence grows, visibility and final sovereignty remain entirely human.'
    }
  };

  // ── 3. Four Research Inquiries (High-Altitude Scientific & Philosophical — Zero IP Leaks) ──
  const INQUIRIES = [
    {
      emblem: () => `
        <svg viewBox="0 0 220 220" fill="none">
          <circle cx="110" cy="110" r="88" stroke="rgba(30,56,47,0.16)" stroke-width="1" stroke-dasharray="3 6"/>
          <path d="M110 110 C118 96 136 98 140 112 C145 130 124 150 102 146 C74 141 64 108 74 82 C86 50 128 42 158 60 C190 80 198 128 176 162" stroke="#1E382F" stroke-width="1.8" stroke-linecap="round"/>
          <path d="M110 110 C102 124 84 122 80 108 C75 90 96 70 118 74 C146 79 156 112 146 138" stroke="#9C6F2E" stroke-width="1.4" stroke-dasharray="4 4"/>
          <circle cx="110" cy="110" r="4.5" fill="#1E382F"/>
          <circle cx="140" cy="112" r="4" fill="#9C6F2E"/>
          <circle cx="74" cy="82" r="3.5" fill="#1E382F"/>
          <circle cx="158" cy="60" r="4.5" fill="#9C6F2E"/>
          <circle cx="176" cy="162" r="3" fill="#1E382F" opacity="0.5"/>
        </svg>`,
      zh: {
        q: '记忆如何让一段关系自然生长，而不沦为不可控的黑盒？',
        a: '人类的信任建立在共同经历的延续之上。我们研究能够跨越数月与数年自然沉淀的记忆形态——它应当对人完全透明、允许随时修正与遗忘，并且在尚未记起某件事时，懂得坦率承认，而非凭空编造。',
        c: '「记住什么固然重要，但懂得诚实地说『这件事我还不记得』，才是长期信任的起点。」'
      },
      en: {
        q: 'How can memory grow a relationship over time without becoming an opaque black box?',
        a: 'Human trust rests on continuity. We study memory that settles naturally across months and years—remaining legible, editable, and forgettable by the person it serves, and honest enough to admit uncertainty rather than fabricate shared history.',
        c: '“Remembering matters; knowing when to honestly say ‘I don’t remember yet’ is where trust begins.”'
      }
    },
    {
      emblem: () => `
        <svg viewBox="0 0 220 220" fill="none">
          <circle cx="88" cy="110" r="24" stroke="#1E382F" stroke-width="1.5"/>
          <circle cx="88" cy="110" r="48" stroke="rgba(30,56,47,0.45)" stroke-width="1.2"/>
          <circle cx="88" cy="110" r="72" stroke="rgba(30,56,47,0.22)" stroke-width="1"/>
          <circle cx="132" cy="110" r="24" stroke="#9C6F2E" stroke-width="1.5"/>
          <circle cx="132" cy="110" r="48" stroke="rgba(156,111,46,0.48)" stroke-width="1.2"/>
          <circle cx="132" cy="110" r="72" stroke="rgba(156,111,46,0.24)" stroke-width="1"/>
          <circle cx="88" cy="110" r="4" fill="#1E382F"/>
          <circle cx="132" cy="110" r="4" fill="#9C6F2E"/>
        </svg>`,
      zh: {
        q: '智能如何在真实生活里「在场」，同时尊重沉默与专注？',
        a: '真实的陪伴并不是不断弹出消息，而是感知昼夜、工作与休息的微妙节奏。我们探索跨越桌面与随身设备的自然在场与语音对话韵律，让停顿、倾听与恰如其分的回应成为日常背景的一部分。',
        c: '「最好的在场感，是你需要时触手可及，你专注时安静如风。」'
      },
      en: {
        q: 'How can intelligence inhabit everyday life while honoring silence and focus?',
        a: 'Genuine companionship is not a stream of notifications—it is sensitivity to cadence, focus, and rest. We explore natural voice rhythm and quiet ambient awareness across personal devices so listening feels as natural as speaking.',
        c: '“The finest presence stays within reach when needed, and vanishes gently when you think.”'
      }
    },
    {
      emblem: () => `
        <svg viewBox="0 0 220 220" fill="none">
          <circle cx="110" cy="110" r="82" stroke="#1E382F" stroke-width="1.4"/>
          <circle cx="110" cy="110" r="42" stroke="#9C6F2E" stroke-width="1.6"/>
          <line x1="110" y1="28" x2="146" y2="90" stroke="#1E382F" stroke-width="1.3"/>
          <line x1="181" y1="69" x2="146" y2="131" stroke="#1E382F" stroke-width="1.3"/>
          <line x1="181" y1="151" x2="110" y2="152" stroke="#1E382F" stroke-width="1.3"/>
          <line x1="110" y1="192" x2="74" y2="130" stroke="#1E382F" stroke-width="1.3"/>
          <line x1="39" y1="151" x2="74" y2="89" stroke="#1E382F" stroke-width="1.3"/>
          <line x1="39" y1="69" x2="110" y2="68" stroke="#1E382F" stroke-width="1.3"/>
          <circle cx="110" cy="110" r="6" fill="#9C6F2E"/>
        </svg>`,
      zh: {
        q: '自主行动能力与人类主权边界，应当如何并存？',
        a: '只会空谈的伙伴很快会让人疲惫，但失去边界的自动化同样令人不安。我们研究高度可观测、可随时中断的授权协同范式：让智能体在用户明确点头的前提下分担现实琐务，每一步皆透明可见。',
        c: '「放手让它帮忙的前提，是每一扇权限之门的钥匙都始终握在你手里。」'
      },
      en: {
        q: 'How do autonomous capability and sovereign human boundaries coexist?',
        a: 'Words alone eventually fall short, yet unchecked automation erodes trust. We investigate legible, interruptible collaboration—where intelligence assists across real workflows only inside explicit, revocable human consent.',
        c: '“Delegating real tasks only works when the key to every boundary remains visibly in your hand.”'
      }
    },
    {
      emblem: () => `
        <svg viewBox="0 0 220 220" fill="none">
          <ellipse cx="110" cy="110" rx="88" ry="44" transform="rotate(-24 110 110)" stroke="#1E382F" stroke-width="1.5"/>
          <ellipse cx="110" cy="110" rx="88" ry="44" transform="rotate(24 110 110)" stroke="#9C6F2E" stroke-width="1.5"/>
          <circle cx="110" cy="110" r="3" fill="#6B655B"/>
          <circle cx="48" cy="138" r="10" fill="#1E382F"/>
          <circle cx="172" cy="82" r="10" fill="#9C6F2E"/>
          <line x1="57" y1="134" x2="163" y2="86" stroke="rgba(23,22,19,0.25)" stroke-width="1" stroke-dasharray="3 4"/>
        </svg>`,
      zh: {
        q: '怎样的人机关系，才能历经时间而保持健康与尊严？',
        a: '我们警惕一切利用成瘾机制、数值焦虑或虚幻人设收割情感的设计。实验室致力探索「双星互绕」般的平等共生关系——互为现实锚点，彼此尊重界限，让科技成为现实生活的温柔常量，而非逃避现实的替代品。',
        c: '「像双星绕共同质心运转：各自完整，却因彼此而拥有更稳定的轨道。」'
      },
      en: {
        q: 'What makes a long-term human–AI bond healthy, grounded, and dignified?',
        a: 'We reject dark patterns built on streak anxiety, flattery loops, or escapist illusion. Like binary stars orbiting a shared center, a healthy digital companion remains a calm constant alongside real human life—never a substitute for it.',
        c: '“Like binary stars around a common center: each whole on its own, steadier together.”'
      }
    }
  ];

  // ── State ──
  let currentLang = localStorage.getItem('instarmony_lang') ||
    (navigator.language && navigator.language.startsWith('zh') ? 'zh' : 'en');
  let activeMode = 'resonance';
  let activeInq = 0;
  let activeEra = 'symbiosis';
  let orreryPaused = REDUCED_MOTION;

  // ── Apply Language (crawler-safe: syncMeta is false on initial paint) ──
  function applyLanguage(lang, syncMeta = false) {
    currentLang = lang;
    localStorage.setItem('instarmony_lang', lang);
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
    const dict = I18N[lang] || I18N.zh;

    if (syncMeta) {
      if (dict.doc_title) document.title = dict.doc_title;
      const md = document.querySelector('meta[name="description"]');
      if (md && dict.meta_desc) md.setAttribute('content', dict.meta_desc);
    }

    document.querySelectorAll('[data-i18n]').forEach(el => {
      const val = dict[el.dataset.i18n];
      if (val) el.textContent = val;
    });
    document.querySelectorAll('[data-i18n-html]').forEach(el => {
      const val = dict[el.dataset.i18nHtml];
      if (val) el.innerHTML = val;
    });

    const lbl = document.getElementById('lang-label');
    if (lbl) lbl.textContent = lang === 'zh' ? 'EN' : '中文';

    const pauseBtn = document.getElementById('orrery-pause');
    if (pauseBtn) {
      pauseBtn.textContent = orreryPaused ? dict.btn_resume : dict.btn_pause;
    }

    updateOrreryNote();
    renderInquiry(activeInq);
  }

  function updateOrreryNote() {
    const note = document.getElementById('orrery-note');
    if (note && MODES[activeMode]) {
      note.textContent = MODES[activeMode][currentLang] || MODES[activeMode].zh;
    }
  }

  function renderInquiry(idx) {
    activeInq = idx;
    const item = INQUIRIES[idx];
    if (!item) return;
    const copy = item[currentLang] || item.zh;
    const emblem = document.getElementById('folio-emblem');
    const q = document.getElementById('folio-question');
    const a = document.getElementById('folio-answer');
    const c = document.getElementById('folio-coda');
    if (emblem) emblem.innerHTML = item.emblem();
    if (q) q.textContent = copy.q;
    if (a) a.textContent = copy.a;
    if (c) c.textContent = copy.c;
    document.querySelectorAll('.folio-item').forEach(btn => {
      btn.setAttribute('aria-selected', Number(btn.dataset.inq) === idx ? 'true' : 'false');
    });
  }

  // ── 4. Kinetic Harmonic Orrery Canvas (Coupled Lissajous Curves + Damped Pointer Physics) ──
  function initOrrery() {
    const canvas = document.getElementById('orrery-canvas');
    const stage = document.getElementById('orrery-stage');
    const svg = document.getElementById('orrery-svg');
    const triA = document.getElementById('orrery-tri-a');
    const triB = document.getElementById('orrery-tri-b');
    const pauseBtn = document.getElementById('orrery-pause');
    if (!canvas || !stage) return;

    const ctx = canvas.getContext('2d');
    let w = 500;
    let h = 500;
    let phase = 0.65;
    let curA = 3;
    let curB = 2;
    let targetA = 3;
    let targetB = 2;
    let px = 0;
    let py = 0;
    let tpx = 0;
    let tpy = 0;

    if (orreryPaused && svg) svg.classList.add('paused');

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = stage.getBoundingClientRect();
      w = Math.max(260, rect.width);
      h = Math.max(260, rect.height);
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      drawOrreryFrame();
    }

    stage.addEventListener('pointermove', e => {
      if (orreryPaused) return;
      const rect = stage.getBoundingClientRect();
      tpx = ((e.clientX - rect.left) / rect.width - 0.5) * 10;
      tpy = ((e.clientY - rect.top) / rect.height - 0.5) * 10;
    });
    stage.addEventListener('pointerleave', () => { tpx = 0; tpy = 0; });

    function drawOrreryFrame() {
      ctx.clearRect(0, 0, w, h);
      const cx = w / 2 + px;
      const cy = h / 2 + py;
      // Seated cleanly inside the hexagram's inner sanctuary with generous breathing margin
      const baseR = Math.min(w, h) * 0.092;
      const amp = 0.13;
      const steps = 200;

      ctx.save();

      // Soft breathing harmonic aura (zero self-intersections, C∞ smooth polar wave)
      ctx.beginPath();
      for (let i = 0; i <= steps; i++) {
        const theta = (i / steps) * Math.PI * 2;
        const mod = 1 + amp * Math.cos(curA * theta - phase) * Math.cos(phase * 0.35 + (curB - 2) * 0.4);
        const rad = baseR * mod;
        const x = cx + Math.cos(theta) * rad;
        const y = cy + Math.sin(theta) * rad;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath();

      const wash = ctx.createRadialGradient(cx, cy, baseR * 0.15, cx, cy, baseR * 1.18);
      wash.addColorStop(0, 'rgba(156, 111, 46, 0.14)');
      wash.addColorStop(1, 'rgba(156, 111, 46, 0.02)');
      ctx.fillStyle = wash;
      ctx.fill();
      ctx.strokeStyle = 'rgba(156, 111, 46, 0.55)';
      ctx.lineWidth = 1.25;
      ctx.stroke();

      // Delicate counter-phase pine echo filament
      ctx.beginPath();
      for (let i = 0; i <= steps; i++) {
        const theta = (i / steps) * Math.PI * 2;
        const mod = 1 + (amp * 0.72) * Math.cos(curB * theta + phase * 0.75);
        const rad = baseR * 0.78 * mod;
        const x = cx + Math.cos(theta) * rad;
        const y = cy + Math.sin(theta) * rad;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.strokeStyle = 'rgba(30, 56, 47, 0.24)';
      ctx.lineWidth = 1;
      ctx.stroke();

      // Single serene gliding resonance bead along the primary contour
      const bt = phase * 0.85;
      const bMod = 1 + amp * Math.cos(curA * bt - phase) * Math.cos(phase * 0.35 + (curB - 2) * 0.4);
      const bx = cx + Math.cos(bt) * (baseR * bMod);
      const by = cy + Math.sin(bt) * (baseR * bMod);
      ctx.beginPath();
      ctx.arc(bx, by, 3, 0, Math.PI * 2);
      ctx.fillStyle = '#9C6F2E';
      ctx.fill();

      ctx.restore();
    }

    function tick() {
      if (orreryPaused) return;
      phase += 0.0085;
      curA += (targetA - curA) * 0.04;
      curB += (targetB - curB) * 0.04;
      px += (tpx - px) * 0.06;
      py += (tpy - py) * 0.06;
      drawOrreryFrame();
      requestAnimationFrame(tick);
    }

    document.querySelectorAll('.h-pill').forEach(btn => {
      btn.addEventListener('click', () => {
        activeMode = btn.dataset.mode;
        const m = MODES[activeMode];
        targetA = m.a;
        targetB = m.b;
        if (orreryPaused) {
          curA = m.a;
          curB = m.b;
          drawOrreryFrame();
        }
        if (triA) triA.style.transform = `rotate(${m.rotA}deg)`;
        if (triB) triB.style.transform = `rotate(${m.rotB}deg)`;
        document.querySelectorAll('.h-pill').forEach(p => {
          p.setAttribute('aria-selected', p.dataset.mode === activeMode ? 'true' : 'false');
        });
        updateOrreryNote();
      });
    });

    if (pauseBtn) {
      pauseBtn.addEventListener('click', () => {
        orreryPaused = !orreryPaused;
        if (svg) svg.classList.toggle('paused', orreryPaused);
        const dict = I18N[currentLang] || I18N.zh;
        pauseBtn.textContent = orreryPaused ? dict.btn_resume : dict.btn_pause;
        if (!orreryPaused) requestAnimationFrame(tick);
      });
    }

    window.addEventListener('resize', resize, { passive: true });
    resize();
    if (!orreryPaused) requestAnimationFrame(tick);
  }

  // ── 5. Interactive Paradigm Shift Canvas (Session Fragmentation vs Symbiosis Continuity) ──
  function initParadigmCanvas() {
    const canvas = document.getElementById('paradigm-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const N = 34;
    let w = 640;
    let h = 250;
    let blend = activeEra === 'symbiosis' ? 1 : 0;
    let targetBlend = blend;
    let t = 0;

    // Deterministic scattered seeds for Session mode
    const nodes = Array.from({ length: N }, (_, i) => ({
      sx: ((i * 73 + 19) % 88 + 6) / 100,
      sy: ((i * 41 + 23) % 74 + 13) / 100,
      lane: i % 2,
      idx: i / (N - 1)
    }));

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.parentElement.getBoundingClientRect();
      w = Math.max(280, rect.width);
      h = Math.max(220, rect.height);
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      drawParadigm();
    }

    function drawParadigm() {
      ctx.clearRect(0, 0, w, h);

      // Horizontal baseline guide
      ctx.strokeStyle = 'rgba(23, 22, 19, 0.08)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(28, h / 2);
      ctx.lineTo(w - 28, h / 2);
      ctx.stroke();

      // Compute interpolated points
      const ptsA = [];
      const ptsB = [];
      nodes.forEach(n => {
        const x0 = n.sx * w;
        const y0 = n.sy * h;
        const x1 = 42 + n.idx * (w - 84);
        const amp = h * 0.26;
        const wave = Math.sin(n.idx * Math.PI * 3.2 - t * 0.9 + (n.lane ? Math.PI : 0)) * amp;
        const y1 = h / 2 + wave;
        const x = x0 + (x1 - x0) * blend;
        const y = y0 + (y1 - y0) * blend;
        (n.lane === 0 ? ptsA : ptsB).push({ x, y });
      });

      // Continuous resonance curves appear smoothly as blend -> 1
      if (blend > 0.08) {
        [
          { pts: ptsA, color: `rgba(30, 56, 47, ${0.72 * blend})` },
          { pts: ptsB, color: `rgba(156, 111, 46, ${0.78 * blend})` }
        ].forEach(curve => {
          ctx.beginPath();
          curve.pts.forEach((p, idx) => {
            if (idx === 0) ctx.moveTo(p.x, p.y);
            else ctx.lineTo(p.x, p.y);
          });
          ctx.strokeStyle = curve.color;
          ctx.lineWidth = 1.8;
          ctx.stroke();
        });

        // Subtle cross-rungs linking Human & Machine threads
        ctx.strokeStyle = `rgba(23, 22, 19, ${0.15 * blend})`;
        ctx.lineWidth = 1;
        for (let i = 0; i < Math.min(ptsA.length, ptsB.length); i += 2) {
          ctx.beginPath();
          ctx.moveTo(ptsA[i].x, ptsA[i].y);
          ctx.lineTo(ptsB[i].x, ptsB[i].y);
          ctx.stroke();
        }
      }

      // Nodes
      ptsA.forEach(p => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, 3.6, 0, Math.PI * 2);
        ctx.fillStyle = '#1E382F';
        ctx.fill();
      });
      ptsB.forEach(p => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, 3.6, 0, Math.PI * 2);
        ctx.fillStyle = '#9C6F2E';
        ctx.fill();
      });

      // Corner mono legend
      ctx.font = '500 11px "JetBrains Mono", monospace';
      ctx.fillStyle = '#6B655B';
      const label = blend > 0.5
        ? 'CONTINUOUS HORIZON · SHARED TIME'
        : 'DISCRETE SESSIONS · RESET ON CLOSE';
      ctx.fillText(label, 20, 26);
    }

    function loop() {
      if (!orreryPaused && !REDUCED_MOTION) {
        t += 0.018;
      }
      const diff = targetBlend - blend;
      if (Math.abs(diff) > 0.002) {
        blend += diff * 0.09;
      } else {
        blend = targetBlend;
      }
      drawParadigm();
      if (!REDUCED_MOTION) requestAnimationFrame(loop);
    }

    document.querySelectorAll('.era-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        activeEra = btn.dataset.era;
        targetBlend = activeEra === 'symbiosis' ? 1 : 0;
        document.querySelectorAll('.era-btn').forEach(b => {
          b.setAttribute('aria-pressed', b.dataset.era === activeEra ? 'true' : 'false');
        });
        if (REDUCED_MOTION) {
          blend = targetBlend;
          drawParadigm();
        }
      });
    });

    window.addEventListener('resize', resize, { passive: true });
    resize();
    if (!REDUCED_MOTION) requestAnimationFrame(loop);
  }

  // ── 6. Boot ──
  document.addEventListener('DOMContentLoaded', () => {
    applyLanguage(currentLang, false);

    const langBtn = document.getElementById('lang-switch-btn');
    if (langBtn) {
      langBtn.addEventListener('click', () => {
        applyLanguage(currentLang === 'zh' ? 'en' : 'zh', true);
      });
    }

    // Header scroll polish + fallback for scroll-progress-indicator when CSS scroll() unsupported
    const navbar = document.getElementById('navbar');
    const progressEl = document.getElementById('meridian-progress');
    const hasScrollTimeline = typeof CSS !== 'undefined' && CSS.supports && CSS.supports('animation-timeline', 'scroll()');
    window.addEventListener('scroll', () => {
      if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 24);
      if (progressEl && !hasScrollTimeline && !REDUCED_MOTION) {
        const scrollable = document.documentElement.scrollHeight - window.innerHeight;
        const pct = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
        progressEl.style.transform = `scaleX(${pct})`;
      }
    }, { passive: true });

    // Inquiry tabs
    document.querySelectorAll('.folio-item').forEach(btn => {
      btn.addEventListener('click', () => renderInquiry(Number(btn.dataset.inq)));
    });

    // Companion diptych cross-switch (Fea / Ael)
    const diptychArt = document.getElementById('diptych-art');
    document.querySelectorAll('.comp-pill').forEach(btn => {
      btn.addEventListener('click', () => {
        const c = btn.dataset.comp;
        document.querySelectorAll('.comp-pill').forEach(b => {
          b.setAttribute('aria-pressed', b.dataset.comp === c ? 'true' : 'false');
        });
        if (diptychArt) {
          diptychArt.src = c === 'ael' ? 'assets/lab/desk-ael.webp' : 'assets/lab/desk-fea.webp';
          diptychArt.alt = c === 'ael' ? 'Sholarel 桌面常驻数字伴侣艾尔插画' : 'Sholarel 桌面常驻数字伴侣菲娅插画';
        }
      });
    });

    // Mobile native <dialog> drawer
    const dlg = document.getElementById('mobile-dialog');
    const openBtn = document.getElementById('menu-open');
    const closeBtn = document.getElementById('menu-close');
    if (dlg && openBtn && closeBtn) {
      openBtn.addEventListener('click', () => dlg.showModal());
      closeBtn.addEventListener('click', () => dlg.close());
      dlg.querySelectorAll('a').forEach(a => a.addEventListener('click', () => dlg.close()));
    }

    initOrrery();
    initParadigmCanvas();
  });
})();
