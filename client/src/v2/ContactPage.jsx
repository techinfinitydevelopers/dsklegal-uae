import { siteEmail } from '../seo.js';
import PageShell, { PageHero } from './PageShell.jsx';
import { Reveal } from '../hooks.jsx';
import ContactForm from './ContactForm.jsx';
import { useState } from 'react';
import { OFFICES } from './officeData.js';

/**
 * /contact — "Get in touch" form (name, phone, email, message) from dsklegal.com/contact, plus office numbers.
 * There is no mail backend, so submitting opens the visitor's email client with the message prefilled to the firm's address.
 */


export default function ContactPage() {
  return (
    <PageShell title="Contact Us">
      {() => <Contact />}
    </PageShell>
  );
}

function Contact() {
  const [sel, setSel] = useState(0);
  const topic = new URLSearchParams(window.location.search).get('topic') || '';
  return (
    <>
      <PageHero
        crumbs={[['Contact us']]}
        parts={[{ text: 'Contact' }, { text: 'Us', as: 'em' }]}
        lede="Send us your question, and we will get back to you as soon as possible."
      />
      <section className="x-sec">
        <div className="container">
          <div className="x-ct-in">
            <Reveal>
              <p className="x-kicker">Get in touch</p>
              <ContactForm topic={topic} />
            </Reveal>
            <Reveal delay={150} className="x-ct-side">
              <div className="x-of-map x-ct-map">
                <iframe title={`Map of the ${OFFICES[sel].title}`} src={`https://maps.google.com/maps?q=${encodeURIComponent(OFFICES[sel].mapQuery)}&z=16&output=embed`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
              </div>
              <p className="x-ct-mail"><small>Email</small><a href={`mailto:${siteEmail()}`}>{siteEmail()}</a></p>
            </Reveal>
          </div>
          <Reveal className="x-ct-offs">
            <p className="x-kicker">Our offices</p>
            <ul className="x-ct-grid">
              {OFFICES.map((o, i) => (
                <li key={o.slug} className={i === sel ? 'on' : ''}>
                  <button type="button" onClick={() => setSel(i)} aria-pressed={i === sel}><b>{o.city}</b></button>
                  <address>{o.address.join(' ')}</address>
                  <a href={`tel:${o.phone.replace(/[^d+]/g, '')}`}>{o.phone}</a>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>
    </>
  );
}
