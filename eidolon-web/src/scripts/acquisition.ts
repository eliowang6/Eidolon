/**
 * Landing -> Web Lite attribution & language passthrough (#432).
 *
 * Preserves sanitized UTM / ref / scene / lang parameters across same-tab
 * navigation within sholarel.instarmony.com and forwards them onto links
 * targeting web.sholarel.instarmony.com so source and language context are
 * never lost on CTA clicks.
 */

const STORAGE_KEY = 'sholarel_landing_attr_v1';
const WEB_APP_HOST = 'web.sholarel.instarmony.com';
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

interface AttributionSnapshot {
  readonly params: Partial<Record<AttrKey, string>>;
  readonly lang?: AllowedLang;
}

const SAFE_VALUE_RE = /^[A-Za-z0-9._-]{1,64}$/;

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

  // 1. Forward attribution & language onto all Web Lite links.
  document.querySelectorAll<HTMLAnchorElement>('a[href]').forEach((anchor) => {
    const rawHref = anchor.getAttribute('href');
    if (!rawHref) return;
    let url: URL;
    try {
      url = new URL(rawHref, window.location.origin);
    } catch {
      return;
    }
    if (url.hostname !== WEB_APP_HOST) return;

    // Language resolution: explicit incoming lang takes precedence when compatible,
    // otherwise /en/ defaults to lang=en and / preserves bare root unless explicit.
    const targetLang: AllowedLang | null =
      explicitLang ?? (pageLang === 'en' ? 'en' : null);

    if (targetLang === 'en' || targetLang === 'ja' || (targetLang === 'zh' && explicitLang === 'zh')) {
      url.searchParams.set('lang', targetLang);
    }

    for (const key of ATTR_KEYS) {
      const val = effectiveParams[key];
      if (val && !url.searchParams.has(key)) {
        url.searchParams.set(key, val);
      }
    }

    anchor.setAttribute('href', url.toString());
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
