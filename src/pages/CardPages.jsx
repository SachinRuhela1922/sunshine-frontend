import { useMemo, useState } from 'react';
import { useContent } from '../content.jsx';
import PageBanner from '../components/PageBanner.jsx';
import { Head, Section, Checks, Faqs, StatStrip, CtaBand, Pic, Go, lines, tags, has } from '../components/PageKit.jsx';

/* ======================= Programs ======================= */
export function Programs() {
  const { data } = useContent();
  const i = data.programsInfo || {};
  const list = data.programs || [];
  return (
    <>
      <PageBanner page="programs" />

      <Section>
        <Head eyebrow="Academics" title={i.introTitle} sub={i.introText} />
        {has(list) && (
          <nav className="pg-chips rv" aria-label="Programs">
            {list.map((p, k) => <a key={k} href={`#program-${k}`}>{p.title}</a>)}
          </nav>
        )}
        <div className="pg-rows">
          {list.map((p, k) => (
            <article className={`pg-row rv${k % 2 ? ' flip' : ''}`} id={`program-${k}`} key={k}>
              <div className="pg-row-img">
                <Pic src={p.image} w={900} alt={p.title} />
                <span className="pg-num">{String(k + 1).padStart(2, '0')}</span>
              </div>
              <div className="pg-row-text">
                {p.age && <span className="pg-pill">{p.age}</span>}
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
                <Checks text={p.highlights} />
                {tags(p.subjects).length > 0 && (
                  <div className="pg-tags">{tags(p.subjects).map((t) => <span key={t}>{t}</span>)}</div>
                )}
              </div>
            </article>
          ))}
          {!has(list) && <p className="center">Nothing here yet.</p>}
        </div>
      </Section>

      {has(data.programsApproach) && (
        <Section alt>
          <Head eyebrow="How we teach" title={i.approachTitle} sub={i.approachSubtitle} />
          <div className="pg-icons four">
            {data.programsApproach.map((x, k) => (
              <div className="pg-icon-card rv" key={k} style={{ '--d': k * 90 + 'ms' }}>
                <span className="pg-ico">{x.icon || '★'}</span>
                <h3>{x.title}</h3>
                <p>{x.text}</p>
              </div>
            ))}
          </div>
        </Section>
      )}

      {has(data.admissionSteps) && (
        <Section>
          <Head eyebrow="Join us" title={i.admissionTitle} sub={i.admissionSubtitle} />
          <ol className="pg-steps">
            {data.admissionSteps.map((s, k) => (
              <li className="rv" key={k} style={{ '--d': k * 100 + 'ms' }}>
                <span className="pg-step-n">{k + 1}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </Section>
      )}

      {has(data.programFaqs) && (
        <Section alt>
          <Head eyebrow="FAQs" title={i.faqTitle} />
          <Faqs items={data.programFaqs} />
        </Section>
      )}

      <CtaBand />
    </>
  );
}

/* ======================= Facilities ======================= */
export function Facilities() {
  const { data } = useContent();
  const i = data.facilitiesInfo || {};
  const list = data.facilities || [];
  return (
    <>
      <PageBanner page="facilities" />

      <Section>
        <Head eyebrow="Campus" title={i.introTitle} sub={i.introText} />
        <div className="pg-fac">
          {list.map((f, k) => (
            <article className="pg-fac-card rv" key={k} style={{ '--d': (k % 3) * 90 + 'ms' }}>
              <div className="pg-fac-img"><Pic src={f.image} w={700} alt={f.title} /><span className="pg-num sm">{String(k + 1).padStart(2, '0')}</span></div>
              <div className="pg-fac-body">
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
                {lines(f.highlights).length > 0 && (
                  <div className="pg-tags">{lines(f.highlights).map((t) => <span key={t}>{t}</span>)}</div>
                )}
              </div>
            </article>
          ))}
        </div>
        {!has(list) && <p className="center">Nothing here yet.</p>}
      </Section>

      {i.transportTitle && (
        <Section alt>
          <div className="pg-split">
            <div className="rv">
              <Head left eyebrow="Transport" title={i.transportTitle} />
              <p className="pg-lead">{i.transportText}</p>
              <Checks text={i.transportPoints} />
            </div>
            <div className="pg-frame rv"><Pic src={i.transportImage} w={900} /><span className="pg-frame-tag">🚌 On time, every day</span></div>
          </div>
        </Section>
      )}

      {has(data.safetyFeatures) && (
        <Section dark>
          <Head light eyebrow="Safety" title={i.safetyTitle} sub={i.safetySubtitle} />
          <div className="pg-icons">
            {data.safetyFeatures.map((x, k) => (
              <div className="pg-icon-card glass rv" key={k} style={{ '--d': (k % 3) * 90 + 'ms' }}>
                <span className="pg-ico">{x.icon || '✔'}</span>
                <h3>{x.title}</h3>
                <p>{x.text}</p>
              </div>
            ))}
          </div>
        </Section>
      )}

      <CtaBand />
    </>
  );
}

/* ======================= Teachers ======================= */
export function Teachers() {
  const { data } = useContent();
  const i = data.teachersInfo || {};
  const list = data.teachers || [];
  const depts = useMemo(() => [...new Set(list.map((t) => (t.dept || '').trim()).filter(Boolean))], [list]);
  const [dept, setDept] = useState('All');
  const shown = dept === 'All' ? list : list.filter((t) => (t.dept || '').trim() === dept);

  return (
    <>
      <PageBanner page="teachers" />

      {i.introTitle && (
        <Section>
          <div className="pg-split">
            <div className="rv">
              <Head left eyebrow="Our faculty" title={i.introTitle} />
              <p className="pg-lead">{i.introText}</p>
              <Go to="/contact" className="pg-btn dark">Talk to us</Go>
            </div>
            <div className="pg-frame rv"><Pic src={i.image} w={900} /></div>
          </div>
        </Section>
      )}

      {has(data.teacherStats) && <Section dark><StatStrip items={data.teacherStats} /></Section>}

      <Section alt>
        <Head eyebrow="Meet the team" title="Our Teachers" />
        {depts.length > 1 && (
          <div className="pg-filter rv">
            {['All', ...depts].map((d) => <button key={d} className={d === dept ? 'on' : ''} onClick={() => setDept(d)}>{d}</button>)}
          </div>
        )}
        <div className="pg-team">
          {shown.map((t, k) => (
            <article className="pg-person rv" key={t.name + k}>
              <div className="pg-person-img">
                {t.image ? <Pic src={t.image} w={500} alt={t.name} /> : <div className="pg-initial">{(t.name || '?').replace(/^(Mr|Mrs|Ms|Dr)\.?\s*/i, '')[0]}</div>}
                {(t.bio || t.qualification || t.experience) && (
                  <div className="pg-person-over">
                    {t.bio && <p>{t.bio}</p>}
                    {t.qualification && <small>🎓 {t.qualification}</small>}
                    {t.experience && <small>⏳ {t.experience}</small>}
                  </div>
                )}
              </div>
              <div className="pg-person-body">
                <h3>{t.name}</h3>
                <p>{t.role}</p>
                {t.dept && <span className="pg-pill sm">{t.dept}</span>}
              </div>
            </article>
          ))}
        </div>
        {!has(list) && <p className="center">Nothing here yet.</p>}
      </Section>

      {i.devTitle && (
        <Section>
          <div className="pg-dev rv">
            <div>
              <Head left eyebrow="Training" title={i.devTitle} />
              <p className="pg-lead">{i.devText}</p>
            </div>
            <Checks text={i.devPoints} />
          </div>
        </Section>
      )}

      <CtaBand />
    </>
  );
}
