import { useContent } from '../content.jsx';
import { yearsSince } from '../utils.js';
import PageBanner from '../components/PageBanner.jsx';
import Leadership from '../components/Leadership/Leadership.jsx';
import { Head, Section, StatStrip, CtaBand, Pic, has } from '../components/PageKit.jsx';

export default function About() {
  const { data } = useContent();
  const a = data.about || {};
  const i = data.aboutInfo || {};
  const years = yearsSince(data.general?.established);

  return (
    <>
      <PageBanner page="about" />

      {/* Story */}
      <Section>
        <div className="pg-split">
          <div className="pg-collage rv">
            <Pic src={a.image} w={900} className="c1" />
            {i.image2 && <Pic src={i.image2} w={600} className="c2" />}
            <div className="pg-float"><b>{years}+</b><span>Years of<br />excellence</span></div>
          </div>
          <div className="rv">
            <Head left eyebrow={i.eyebrow} title={a.title} />
            <p className="pg-lead">{a.text}</p>
            <div className="pg-mv">
              {a.mission && <div><span>🎯</span><h3>Our Mission</h3><p>{a.mission}</p></div>}
              {a.vision && <div><span>🌟</span><h3>Our Vision</h3><p>{a.vision}</p></div>}
            </div>
          </div>
        </div>
      </Section>

      <Section dark><StatStrip items={data.stats} /></Section>

      {/* Values */}
      {has(data.aboutValues) && (
        <Section alt>
          <Head eyebrow="What we believe" title={i.valuesTitle} sub={i.valuesSubtitle} />
          <div className="pg-icons">
            {data.aboutValues.map((v, k) => (
              <div className="pg-icon-card rv" key={k} style={{ '--d': (k % 3) * 90 + 'ms' }}>
                <span className="pg-ico">{v.icon || '★'}</span>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </div>
            ))}
          </div>
        </Section>
      )}

      {/* Journey timeline */}
      {has(data.aboutMilestones) && (
        <Section>
          <Head eyebrow="Since 2003" title={i.journeyTitle} sub={i.journeySubtitle} />
          <ol className="pg-timeline">
            {data.aboutMilestones.map((m, k) => (
              <li className="rv" key={k}>
                <span className="pg-dot" />
                <div className="pg-tl-card">
                  <b className="pg-year">{m.year}</b>
                  <h3>{m.title}</h3>
                  <p>{m.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </Section>
      )}

      <Leadership />

      {/* Affiliations */}
      {has(data.aboutAffiliations) && (
        <Section alt>
          <Head eyebrow="Trust" title={i.affiliationsTitle} sub={i.affiliationsSubtitle} />
          <div className="pg-badges">
            {data.aboutAffiliations.map((x, k) => (
              <div className="pg-badge rv" key={k} style={{ '--d': k * 80 + 'ms' }}>
                <span>{x.icon || '🏅'}</span>
                <div><h3>{x.title}</h3><p>{x.text}</p></div>
              </div>
            ))}
          </div>
        </Section>
      )}

      <CtaBand />
    </>
  );
}
