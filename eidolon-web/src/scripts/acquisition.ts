/**
 * Landing -> Web Lite / Client Download anonymous funnel attribution (#432).
 *
 * 1. Generates a per-tab random `visit_id` (no cookies, no IP/PII, no fingerprinting).
 * 2. Preserves sanitized UTM / ref / scene / lang parameters across same-tab navigation
 *    and forwards them + `vid` onto links targeting `SITE.webApp`.
 * 3. Emits non-blocking `sendBeacon` events (`landing`, `cta_web`, `download_click`)
 *    to the API `/eidolon/api/acquisition/event` endpoint (`text/plain`, zero preflight)
 *    so official-site visits, Web Lite clicks, and Windows/Android/MS-Store downloads
 *    can be measured end-to-end.
 */
import { SITE } from '../config/site';

const STORAGE_KEY = 'sholarel_landing_attr_v1';
const VISIT_ID_KEY = 'sholarel_landing_visit_id_v1';
const LANDING_SENT_KEY = 'sholarel_landing_sent_v1';
const WEB_APP_HOST = new URL(SITE.webApp).hostname;
const ACQUISITION_ENDPOINT = `${new URL(SITE.release.windows).origin}/eidolon/api/acquisition/event`;
const ATTR_KEYS = [
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_content',
  'utm_term',
  'ref',
  'scene',
] as const;

type AttrKey = (typeof ATTR_KEYS)[number];
type AllowedLang = 'zh' | 'en' | 'ja';
type DownloadPlatform = 'windows' | 'android' | 'msstore' | 'download_page';

interface AttributionSnapshot {
  readonly params: Partial<Record<AttrKey, string>>;
  readonly lang?: AllowedLang;
}

const SAFE_VALUE_RE = /^[A-Za-z0-9._-]{1,64}$/;
const VISIT_ID_RE = /^[A-Za-z0-9_-]{12,64}$/;

function sanitizeValue(raw: string | null): string | null {
  if (!raw) return null;
  const trimmed = raw.trim();
  if (!SAFE_VALUE_RE.test(trimmed)) return null;
  return trimmed;
}

function sanitizeLang(raw: string | null): AllowedLang | null {
  if (!raw) return null;
  const lower = raw.trim().toLowerCase();
  if (lower === 'zh' || lower === 'en' || lower === 'ja') return lower;
  return null;
}

function readStoredSnapshot(): AttributionSnapshot | null {
  try {
    const raw = window.sessionStorage?.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as AttributionSnapshot;
    if (!parsed || typeof parsed !== 'object' || !parsed.params) return null;
    return parsed;
  } catch {
    return null;
  }
}

function writeStoredSnapshot(snapshot: AttributionSnapshot): void {
  try {
    window.sessionStorage?.setItem(STORAGE_KEY, JSON.stringify(snapshot));
  } catch {
    /* private mode or storage restricted */
  }
}

function getOrCreateVisitId(): string {
  try {
    const existing = (window.sessionStorage?.getItem(VISIT_ID_KEY) ?? '').trim();
    if (VISIT_ID_RE.test(existing)) return existing;
  } catch {
    /* ignore */
  }
  let created: string;
  try {
    const bytes = new Uint8Array(15);
    window.crypto.getRandomValues(bytes);
    const chars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let suffix = '';
    for (let i = 0; i < bytes.length; i += 1) {
      suffix += chars[bytes[i] % chars.length];
    }
    created = `v_${suffix}`;
  } catch {
    created = `v_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 10)}`;
  }
  try {
    window.sessionStorage?.setItem(VISIT_ID_KEY, created);
  } catch {
    /* ignore */
  }
  return created;
}

function readExternalReferrerHost(): string | null {
  try {
    if (!document.referrer) return null;
    const host = new URL(document.referrer).hostname.toLowerCase();
    if (!host || host === window.location.hostname.toLowerCase()) return null;
    const siteHost = new URL(SITE.url).hostname.toLowerCase();
    if (host === siteHost || host === WEB_APP_HOST || host === 'instarmony.com') {
      return null;
    }
    return host.slice(0, 120);
  } catch {
    return null;
  }
}

function sendAcquisitionBeacon(payload: Record<string, unknown>): void {
  try {
    const body = JSON.stringify(payload);
    if (typeof navigator !== 'undefined' && typeof navigator.sendBeacon === 'function') {
      const blob = new Blob([body], { type: 'text/plain;charset=UTF-8' });
      if (navigator.sendBeacon(ACQUISITION_ENDPOINT, blob)) {
        return;
      }
    }
    void fetch(ACQUISITION_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=UTF-8' },
      body,
      keepalive: true,
    }).catch(() => {
      /* best-effort telemetry */
    });
  } catch {
    /* ignore */
  }
}

function readFromLocation(): AttributionSnapshot | null {
  let searchParams: URLSearchParams;
  try {
    searchParams = new URLSearchParams(window.location.search || '');
  } catch {
    return null;
  }

  const params: Partial<Record<AttrKey, string>> = {};
  let hasAny = false;
  for (const key of ATTR_KEYS) {
    const clean = sanitizeValue(searchParams.get(key));
    if (clean) {
      params[key] = clean;
      hasAny = true;
    }
  }
  const explicitLang = sanitizeLang(searchParams.get('lang'));
  if (!hasAny && !explicitLang) return null;

  return {
    params,
    ...(explicitLang ? { lang: explicitLang } : {}),
  };
}

function currentPageLang(): 'zh' | 'en' {
  const htmlLang = (document.documentElement.getAttribute('lang') || '').toLowerCase();
  return htmlLang.startsWith('en') ? 'en' : 'zh';
}

function detectCtaTarget(anchor: HTMLAnchorElement): string {
  if (anchor.hasAttribute('data-meet')) return 'hero';
  if (anchor.hasAttribute('data-reply')) return 'letter';
  if (anchor.hasAttribute('data-resume')) return 'nav_resume';
  if (anchor.hasAttribute('data-web-lite')) return 'home_bottom';
  if (anchor.closest('footer')) return 'footer';
  if (window.location.pathname.includes('download')) return 'download_page';
  return 'other';
}

function detectDownloadPlatform(anchor: HTMLAnchorElement, url: URL): DownloadPlatform | null {
  if (url.hostname === 'apps.microsoft.com') return 'msstore';
  const hrefLower = url.href.toLowerCase();
  const isPrimaryOrBackup = anchor.hasAttribute('data-dl-primary') || anchor.hasAttribute('data-dl-backup');
  if (isPrimaryOrBackup || hrefLower.endsWith('.apk') || hrefLower.endsWith('.exe')) {
    if (anchor.closest('.plat--android') || hrefLower.includes('.apk') || hrefLower.includes('/android/')) {
      return 'android';
    }
    if (anchor.closest('.plat--windows') || hrefLower.includes('.exe') || hrefLower.includes('/windows/')) {
      return 'windows';
    }
  }
  if (url.origin === window.location.origin && url.pathname.endsWith('/download.html')) {
    return 'download_page';
  }
  return null;
}

export function initAcquisitionPassthrough(): void {
  const fromUrl = readFromLocation();
  const stored = readStoredSnapshot();

  const effectiveParams: Partial<Record<AttrKey, string>> = {
    ...(stored?.params ?? {}),
    ...(fromUrl?.params ?? {}),
  };
  const explicitLang = fromUrl?.lang ?? stored?.lang;

  if (fromUrl) {
    writeStoredSnapshot({
      params: effectiveParams,
      ...(explicitLang ? { lang: explicitLang } : {}),
    });
  }

  const pageLang = currentPageLang();
  const visitId = getOrCreateVisitId();
  const refHost = readExternalReferrerHost();
  const viewportClass = window.innerWidth <= 820 ? 'mobile' : 'desktop';
  const baseFields: Record<string, unknown> = {
    visit_id: visitId,
    ...effectiveParams,
    ...(refHost ? { referrer_host: refHost } : {}),
    landing_path: window.location.pathname || '/',
    page_lang: explicitLang ?? pageLang,
    viewport_class: viewportClass,
  };

  // 0. Record one anonymous landing visit per tab session.
  let alreadyLanded = false;
  try {
    alreadyLanded = window.sessionStorage?.getItem(LANDING_SENT_KEY) === visitId;
  } catch {
    alreadyLanded = false;
  }
  if (!alreadyLanded) {
    try {
      window.sessionStorage?.setItem(LANDING_SENT_KEY, visitId);
    } catch {
      /* ignore */
    }
    sendAcquisitionBeacon({
      ...baseFields,
      event: 'landing',
    });
  }

  // 1. Forward attribution, language, and visit_id onto all Web Lite links + track clicks.
  document.querySelectorAll<HTMLAnchorElement>('a[href]').forEach((anchor) => {
    const rawHref = anchor.getAttribute('href');
    if (!rawHref) return;
    let url: URL;
    try {
      url = new URL(rawHref, window.location.origin);
    } catch {
      return;
    }

    if (url.hostname === WEB_APP_HOST) {
      const targetLang: AllowedLang | null =
        fromUrl?.lang ?? (explicitLang === 'ja' ? 'ja' : pageLang);

      if (targetLang === 'en' || targetLang === 'ja' || targetLang === 'zh') {
        url.searchParams.set('lang', targetLang);
      }

      for (const key of ATTR_KEYS) {
        const val = effectiveParams[key];
        if (val && !url.searchParams.has(key)) {
          url.searchParams.set(key, val);
        }
      }

      url.searchParams.set('vid', visitId);
      anchor.setAttribute('href', url.toString());

      anchor.addEventListener('click', () => {
        sendAcquisitionBeacon({
          ...baseFields,
          event: 'cta_web',
          cta_target: detectCtaTarget(anchor),
        });
      });
      return;
    }

    const dlPlatform = detectDownloadPlatform(anchor, url);
    if (dlPlatform) {
      anchor.addEventListener('click', () => {
        sendAcquisitionBeacon({
          ...baseFields,
          event: 'download_click',
          download_platform: dlPlatform,
        });
      });
    }
  });

  // 2. Preserve UTM / ref / scene across language switches on the website itself.
  const hasAttrParams = Object.keys(effectiveParams).length > 0;
  if (hasAttrParams) {
    document.querySelectorAll<HTMLAnchorElement>('[data-lang-switch]').forEach((anchor) => {
      const rawHref = anchor.getAttribute('href');
      if (!rawHref) return;
      let url: URL;
      try {
        url = new URL(rawHref, window.location.origin);
      } catch {
        return;
      }
      for (const key of ATTR_KEYS) {
        const val = effectiveParams[key];
        if (val && !url.searchParams.has(key)) {
          url.searchParams.set(key, val);
        }
      }
      const nextLang = sanitizeLang(anchor.dataset.langSwitch ?? null);
      if (nextLang) {
        url.searchParams.set('lang', nextLang);
      }
      const pathAndQuery = `${url.pathname}${url.search}${url.hash}`;
      anchor.setAttribute('href', pathAndQuery);
    });
  }
}
