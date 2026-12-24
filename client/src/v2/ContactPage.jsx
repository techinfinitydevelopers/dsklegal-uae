import { siteEmail } from '../seo.js';
import PageShell, { PageHero } from './PageShell.jsx';
import { Reveal } from '../hooks.jsx';
import ContactForm from './ContactForm.jsx';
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
  const topic = new URLSearchParams(window.location.search).get('topic') || '';
  return (
    <>
      <PageHero
        crumbs={[['Contact us']]}
        parts={[{ text: 'Contact' }, { text: 'Us', as: 'em' }]}
        lede="Send us your question, and we will get back to you as soon as possible."
      />
      <section className="x-sec">
        <div className="container x-ct-in">
          <Reveal>
            <p className="x-kicker">Get in touch</p>
            <ContactForm topic={topic} />
          </Reveal>
          <Reveal delay={150}>
            <p className="x-kicker">Our offices</p>
            <ul className="x-ct-offices">
              {OFFICES.map((o) => (
                <li key={o.slug}><b><a href={`/offices/${o.slug}`}>{o.city}</a></b><a href={`tel:${o.phone.replace(/[^\d+]/g, '')}`}>{o.phone}</a></li>
              ))}
            </ul>
            <p className="x-ct-mail"><small>Email</small><a href={`mailto:${siteEmail()}`}>{siteEmail()}</a></p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
