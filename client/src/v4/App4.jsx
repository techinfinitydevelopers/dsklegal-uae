// v4 "Deloitte Nav design": starts as an exact copy of v2 (src/v2/App2.jsx); shared v2 modules are imported from ../v2.
import { useEffect, useState } from 'react';
import Header4 from './Header4.jsx';
import { Loader } from '../v2/Mark.jsx';
import Footer from '../components/Footer.jsx';
import { Hero2, Values2, Profile2, Practice2, Leadership2, Offices2 } from './Sections4.jsx';

export default function App4() {
  const [data, setData] = useState(null);
  const [error, setError] = useState(false);
  useEffect(() => {
    fetch('/api/home').then((r) => (r.ok ? r.json() : Promise.reject())).then(setData).catch(() => setError(true));
  }, []);
  if (error) return <p className="state">Unable to load content. Please try again later.</p>;
  if (!data) return <Loader />;
  return (
    <div className="v2 v4">
      <Header4 data={data} />
      <main>
        <Hero2 data={data.hero} />
        <Values2 items={data.values} />
        <Profile2 data={data.profile} />
        <Practice2 data={data.practice} />
        <Leadership2 data={data.leadership} />
        <Offices2 data={data.offices} />
      </main>
      <Footer data={data.footer} awardsHref="/awards" teamHref="/people" aboutHref="/about" />
    </div>
  );
}
