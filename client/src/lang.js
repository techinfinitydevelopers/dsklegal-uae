// Language variants. 'en' = the text as written; 'en-AE' = English (UAE): UAE currency/terms swapped in on screen.
// Edit GLOSSARY to add UAE wording: [pattern, replacement]. Applied to visible text only (originals are kept, so switching back restores them).
export const GLOSSARY = {
  'en-AE': [
    [/(?:₹|\bINR\b|\bRs\.?)\s?(?=\d)/g, 'AED '],
    [/\bIndian [Rr]upees?\b/g, 'UAE Dirhams'],
    [/\bRupees?\b/g, 'Dirhams'],
    [/\bIndia and the UAE\b/g, 'the UAE'],
    [/\bIndia & UAE\b/g, 'UAE'],
  ],
};

const SKIP = new Set(['SCRIPT', 'STYLE', 'TEXTAREA', 'INPUT', 'NOSCRIPT']);
const originals = new WeakMap();
let current = 'en'; let observer = null; let busy = false;

function convert(text, rules) { let t = text; for (const [re, to] of rules) t = t.replace(re, to); return t; }

function walk(root) {
  const rules = GLOSSARY[current] || [];
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  for (let n = w.nextNode(); n; n = w.nextNode()) {
    if (SKIP.has(n.parentNode?.nodeName)) continue;
    const had = originals.has(n);
    // a node already converted by us holds our output; anything else is fresh source text
    const src = had && originals.get(n).out === n.nodeValue ? originals.get(n).src : n.nodeValue;
    const out = rules.length ? convert(src, rules) : src;
    if (out !== n.nodeValue) { originals.set(n, { src, out }); n.nodeValue = out; }
    else if (had && out === src) originals.delete(n);
  }
}

/** Switch the on-screen text variant and keep new content (route changes, lazy sections) in sync. */
export function applyLang(lang) {
  current = lang;
  document.documentElement.lang = lang;
  observer?.disconnect(); observer = null;
  const run = (root) => { if (busy) return; busy = true; try { walk(root); } finally { busy = false; } };
  run(document.body);
  if (GLOSSARY[lang]?.length) {
    observer = new MutationObserver((ms) => { if (busy) return; busy = true; try { for (const m of ms) { if (m.type === 'characterData') walk(m.target.parentNode || document.body); else m.addedNodes.forEach((x) => walk(x.nodeType === 1 ? x : document.body)); } } finally { busy = false; } });
    observer.observe(document.body, { childList: true, subtree: true, characterData: true });
  }
}
