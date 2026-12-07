import { useEffect, useRef, useState } from 'react';

/** Website disclaimer shown on the home page until the visitor accepts — same text and the same two agreements (Terms of Use, Privacy Policy) as the pop-up on dsklegal.ae.
 *  Allow is enabled once both boxes are ticked. Acceptance is remembered in localStorage for 30 days; Decline keeps the page blocked. */
const KEY = 'dsk_disclaimer';
const DAYS = 30;
const accepted = () => { try { const v = Number(localStorage.getItem(KEY)); return v > 0 && Date.now() - v < DAYS * 864e5; } catch { return false; } };

const TEXT = [
  'DSK makes no warranties, representations or claims with respect to any of the information on this Website and accepts no responsibility for any loss or damage that may result from accessing or relying on any content on, or available via this Website. DSK disclaims to the fullest extent permitted by applicable law any and all liability with respect to acts or omissions made by users of this Website based on the content of this Website. Further, DSK assumes no responsibility for computer viruses resulting from use of this Website.',
  'Although DSK tries to maintain up-to-date and accurate information, we do not guarantee the accuracy or completeness of the information on this Website, and any information or statements on this Website, or available via this Website, on the status of a given law or legal issue may not be current, accurate or complete, or apply to your particular circumstances.',
  'Any information included in, or available via, this Website regarding representative matters or the experience of our individual attorneys may not be current, and you should not rely on such information in making any decision, taking any action or refraining from taking any action',
];

export default function DisclaimerGate() {
  const [open, setOpen] = useState(() => !accepted());
  const [declined, setDeclined] = useState(false);
  const [terms, setTerms] = useState(false);
  const [privacy, setPrivacy] = useState(false);
  const [more, setMore] = useState(true); // more text below the fold
  const ok = useRef(null);
  const body = useRef(null);
  const check = () => { const el = body.current; if (el) setMore(el.scrollTop + el.clientHeight < el.scrollHeight - 8); };

  useEffect(() => { check(); }, [open]);
  useEffect(() => {
    if (!open) return undefined;
    const root = document.documentElement;
    root.dataset.disclaimer = 'open';
    return () => { delete root.dataset.disclaimer; };
  }, [open]);

  if (!open) return null;
  const ready = terms && privacy;
  const accept = () => { if (!ready) return; try { localStorage.setItem(KEY, String(Date.now())); } catch { /* private mode: asked again next visit */ } setOpen(false); };
  // keep Tab inside the dialog
  const trap = (e) => {
    if (e.key !== 'Tab') return;
    const f = [...e.currentTarget.querySelectorAll('button:not([disabled]), a[href], input, [tabindex="0"]')];
    const i = f.indexOf(document.activeElement);
    if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); } else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); }
  };

  return (
    <div className="dg" role="dialog" aria-modal="true" aria-labelledby="dg-title" onKeyDown={trap}>
      <div className="dg-card">
        <header className="dg-head">
          <img src="/logo.png" alt="DSK Legal" />
          <h2 id="dg-title">Disclaimer</h2>
        </header>
        <div className="dg-scroll">
          <div className="dg-body" tabIndex={0} ref={body} onScroll={check}>
            {TEXT.map((t) => <p key={t.slice(0, 20)} className="dg-lead">{t}</p>)}
          </div>
          {more && <span className="dg-hint" aria-hidden="true">Scroll to read all <i /></span>}
        </div>
        <footer className="dg-foot">
          <label className="dg-chk"><input type="checkbox" checked={terms} onChange={(e) => setTerms(e.target.checked)} /> <span>I agree to the <a href="/terms-of-use" target="_blank" rel="noopener noreferrer">Terms of Use</a></span></label>
          <label className="dg-chk"><input type="checkbox" checked={privacy} onChange={(e) => setPrivacy(e.target.checked)} /> <span>I agree to the <a href="/privacy-policy" target="_blank" rel="noopener noreferrer">Privacy Policy</a></span></label>
          {declined && <p role="alert">You need to accept the disclaimer to enter the website.</p>}
          <div className="dg-btns">
            <button type="button" className="dg-no" onClick={() => setDeclined(true)}>Decline</button>
            <button type="button" className="dg-yes" ref={ok} disabled={!ready} onClick={accept}>Allow <b aria-hidden="true">→</b></button>
          </div>
        </footer>
      </div>
    </div>
  );
}
