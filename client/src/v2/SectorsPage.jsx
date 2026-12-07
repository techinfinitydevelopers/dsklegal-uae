import { tx } from '../seo.js';
import PageShell, { PageHero } from './PageShell.jsx';
import { CtaBand } from './Sections2.jsx';
import { Reveal } from '../hooks.jsx';

/** /sectors — intro copy from dsklegal.com/sectors-and-industries; the sector list comes from the menu data (/api/home). */
export default function SectorsPage() {
  return (
    <PageShell title="Sectors & Industries">
      {(data) => <Sectors list={data.menu.sectors} />}
    </PageShell>
  );
}

function Sectors({ list }) {
  return (
    <>
      <PageHero
        crumbs={[['Sectors & industries']]}
        parts={[{ text: 'Sectors &' }, { text: 'Industries', as: 'em' }]}
        lede="Tailored legal solutions across a diverse range of sectors and industries."
      />
      <section className="x-sec">
        <div className="container">
          <Reveal className="x-head x-sc-intro">
            <p className="x-kicker">{tx('sectors.page.kicker', 'Service sectors and industries')}</p>
            <p className="x-pg-lead">{tx('sectors.page.intro', `At DSK Legal, we leverage our extensive expertise across a diverse range of sectors and industries to provide tailored legal solutions. Our dedicated team of legal professionals understands the unique challenges faced by businesses in these fields and is committed to delivering comprehensive support to help our clients achieve their objectives while mitigating risks.`)}</p>
          </Reveal>
        </div>
      </section>
      <section className="x-sec">
        <div className="container">
          <ul className="x-sc-list">
            {list.map((n, i) => <Reveal as="li" key={n} delay={(i % 3) * 80}><span className="x-num">{String(i + 1).padStart(2, '0')}</span><b>{n}</b></Reveal>)}
          </ul>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
