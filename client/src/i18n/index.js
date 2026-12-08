// Language support: Arabic (default) and English. The site content is authored in English; in Arabic mode every visible string
// (text nodes, placeholders, aria-labels, alt/title, document title) is looked up in ar.json and swapped in place — so pages,
// CMS content and server data are all covered by one dictionary. Switching language stores the choice and reloads the page.
const KEY = 'dsk_site_lang'; // new key: the earlier English/UAE-English switcher stored 'en' under dsk_lang
const ADMIN = typeof window !== 'undefined' && /^\/(v[1-4]\/)?admin/.test(window.location.pathname);
const stored = () => { try { const v = localStorage.getItem(KEY); return v === 'en' || v === 'ar' ? v : ''; } catch { return ''; } };

/** 'ar' | 'en' — the dashboard is always English. */
export const lang = ADMIN ? 'en' : stored() || 'ar';
export const isAr = lang === 'ar';
export const setLang = (l) => { try { localStorage.setItem(KEY, l); } catch { /* private mode */ } window.location.reload(); };

if (typeof document !== 'undefined') {
  document.documentElement.lang = lang;
  document.documentElement.dir = isAr ? 'rtl' : 'ltr';
}

let DICT = {};
const MISS = new Set();
if (typeof window !== 'undefined') window.__i18nMiss = MISS; // strings still shown in English (for QA)

const norm = (s) => s.replace(/\s+/g, ' ').trim();
const LATIN = /[A-Za-z]{2}/;

// strings built at runtime (form validation, counts…): [regex, (…groups) => arabic]
const PATTERNS = [
  [/^Please fill in: (.+)$/, (a) => `يرجى تعبئة الحقل: ${tr(a)}`],
  [/^Please attach: (.+)$/, (a) => `يرجى إرفاق: ${tr(a)}`],
  [/^Enter a valid email address for: (.+)$/, (a) => `أدخل بريدًا إلكترونيًا صحيحًا للحقل: ${tr(a)}`],
  [/^Enter a valid phone number for: (.+)$/, (a) => `أدخل رقم هاتف صحيحًا للحقل: ${tr(a)}`],
  [/^Choose one of the listed options for: (.+)$/, (a) => `اختر أحد الخيارات المعروضة للحقل: ${tr(a)}`],
  [/^(.+) can contain letters only$/, (a) => `${tr(a)} يجب أن يحتوي على أحرف فقط`],
  [/^I’d like to discuss: (.+)$/, (a) => `أود مناقشة: ${tr(a)}`],
];

/** Arabic for an English string (whitespace around it is kept); unknown strings are returned as they are. */
export function tr(s) {
  if (!isAr || typeof s !== 'string') return s;
  const k = norm(s);
  if (!k) return s;
  let v = DICT[k];
  if (v === undefined) {
    for (const [re, f] of PATTERNS) { const m = k.match(re); if (m) { v = f(...m.slice(1)); break; } }
  }
  if (v === undefined) { if (LATIN.test(k) && !/[@/؀-ۿ]/.test(k)) MISS.add(k); return s; }
  const lead = s.match(/^\s*/)[0]; const trail = s.match(/\s*$/)[0];
  return lead + v + trail;
}

const ATTRS = ['placeholder', 'aria-label', 'alt', 'title'];
const SKIP = new Set(['SCRIPT', 'STYLE', 'TEXTAREA', 'CODE']);
const fixText = (n) => { const v = tr(n.nodeValue); if (v !== n.nodeValue) n.nodeValue = v; };
const fixAttrs = (el) => { for (const a of ATTRS) { const v = el.getAttribute?.(a); if (v) { const t = tr(v); if (t !== v) el.setAttribute(a, t); } } };
function walk(n) {
  if (n.nodeType === 3) { if (n.parentNode?.closest?.('[translate="no"]')) return; fixText(n); return; }
  if (n.nodeType !== 1 || SKIP.has(n.tagName) || n.getAttribute('translate') === 'no') return;
  fixAttrs(n);
  for (let c = n.firstChild; c; c = c.nextSibling) walk(c);
}

function start() {
  const run = () => {
    walk(document.documentElement);
    new MutationObserver((ms) => {
      for (const m of ms) {
        if (m.type === 'characterData') { if (!m.target.parentNode?.closest?.('[translate="no"]')) fixText(m.target); }
        else if (m.type === 'attributes') { if (!m.target.closest?.('[translate="no"]')) fixAttrs(m.target); }
        else m.addedNodes.forEach(walk);
      }
    }).observe(document.documentElement, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTRS });
  };
  if (document.body) run(); else document.addEventListener('DOMContentLoaded', run);
}

/** Loads the Arabic dictionary and starts translating the page (no-op in English). Resolve before rendering. */
export async function initI18n() {
  if (!isAr) return;
  try { DICT = (await import('./ar.json')).default; } catch { DICT = {}; }
  start();
}
