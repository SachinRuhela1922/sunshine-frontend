import { useEffect, useMemo, useState } from 'react';
import { useContent } from '../content.jsx';
import PageBanner from '../components/PageBanner.jsx';
import { Cover } from '../components/Cards.jsx';
import { Head, Section, CtaBand, Modal, Pic, lines, toDate, has } from '../components/PageKit.jsx';

const SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function Details({ item, onClose, video }) {
  return (
    <Modal onClose={onClose}>
      {video && item.video ? <Cover image={item.image} video={item.video} /> : <Pic src={item.image} w={1100} className="pg-modal-img" />}
      <div className="pg-modal-body">
        <div className="pg-meta">
          {item.category && <span className="pg-pill sm">{item.category}</span>}
          {item.date && <span>📅 {item.date}</span>}
          {item.time && <span>🕘 {item.time}</span>}
          {item.venue && <span>📍 {item.venue}</span>}
        </div>
        <h2>{item.title}</h2>
        {(lines(item.details).length ? lines(item.details) : [item.desc]).map((p, k) => <p key={k}>{p}</p>)}
      </div>
    </Modal>
  );
}

function Filter({ items, value, onChange }) {
  const cats = [...new Set(items.map((x) => (x.category || '').trim()).filter(Boolean))];
  if (cats.length < 2) return null;
  return (
    <div className="pg-filter rv">
      {['All', ...cats].map((c) => <button key={c} className={c === value ? 'on' : ''} onClick={() => onChange(c)}>{c}</button>)}
    </div>
  );
}

/* ======================= News ======================= */
export function News() {
  const { data } = useContent();
  // newest first when the dates can be read, otherwise keep the admin order
  const all = useMemo(() => {
    const l = (data.news || []).filter((n) => n && n.title);
    return l.every((n) => toDate(n.date)) ? l.sort((a, b) => toDate(b.date) - toDate(a.date)) : l;
  }, [data.news]);
  const [cat, setCat] = useState('All');
  const [open, setOpen] = useState(null);
  const list = cat === 'All' ? all : all.filter((n) => (n.category || '').trim() === cat);
  const [first, ...rest] = list;

  return (
    <>
      <PageBanner page="news" />
      <Section>
        <Head eyebrow="Newsroom" title="Latest from Sunshine" />
        <Filter items={all} value={cat} onChange={setCat} />
        {first && (
          <article className="pg-feature rv" onClick={() => setOpen(first)}>
            <div className="pg-feature-img"><Pic src={first.image} w={1100} alt={first.title} /></div>
            <div className="pg-feature-body">
              <div className="pg-meta">{first.category && <span className="pg-pill sm">{first.category}</span>}<span>📅 {first.date}</span></div>
              <h3>{first.title}</h3>
              <p>{first.desc}</p>
              <span className="pg-more">Read full story &rarr;</span>
            </div>
          </article>
        )}
        {has(rest) && (
          <div className="pg-news">
            {rest.map((n, k) => (
              <article className="pg-news-card rv" key={k} onClick={() => setOpen(n)} style={{ '--d': (k % 3) * 90 + 'ms' }}>
                <div className="pg-news-img"><Pic src={n.image} w={700} alt={n.title} />{n.category && <span className="pg-pill sm on-img">{n.category}</span>}</div>
                <div className="pg-news-body">
                  <small className="date">{n.date}</small>
                  <h3>{n.title}</h3>
                  <p>{n.desc}</p>
                  <span className="pg-more">Read more &rarr;</span>
                </div>
              </article>
            ))}
          </div>
        )}
        {!list.length && <p className="center">Nothing here yet.</p>}
      </Section>
      <CtaBand />
      {open && <Details item={open} onClose={() => setOpen(null)} />}
    </>
  );
}

/* ======================= Events ======================= */
function Countdown({ date }) {
  const [now, setNow] = useState(Date.now());
  useEffect(() => { const t = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(t); }, []);
  const ms = Math.max(0, date - now);
  const parts = [['Days', ms / 864e5], ['Hours', (ms / 36e5) % 24], ['Minutes', (ms / 6e4) % 60], ['Seconds', (ms / 1e3) % 60]];
  return <div className="pg-count">{parts.map(([l, v]) => <div key={l}><b>{String(Math.floor(v)).padStart(2, '0')}</b><span>{l}</span></div>)}</div>;
}

function DateBlock({ d, text }) {
  if (!d) return <span className="pg-dateblock txt">{text}</span>;
  return <span className="pg-dateblock"><b>{d.getDate()}</b><span>{SHORT[d.getMonth()]} {d.getFullYear()}</span></span>;
}

export function Events() {
  const { data } = useContent();
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const all = (data.events || []).filter((e) => e && e.title).map((e) => ({ ...e, _d: toDate(e.date) }));
  const upcoming = all.filter((e) => !e._d || e._d >= today).sort((a, b) => (a._d && b._d ? a._d - b._d : 0));
  const past = all.filter((e) => e._d && e._d < today).sort((a, b) => b._d - a._d);
  const [tab, setTab] = useState(upcoming.length ? 'up' : 'past');
  const [open, setOpen] = useState(null);
  const next = upcoming.find((e) => e._d);
  const list = tab === 'up' ? upcoming : past;

  return (
    <>
      <PageBanner page="events" />

      {next && (
        <Section dark>
          <div className="pg-next rv">
            <div className="pg-next-img"><Cover image={next.image} video={next.video} /></div>
            <div>
              <span className="pg-eyebrow">Next event</span>
              <h2 className="pg-next-title">{next.title}</h2>
              <div className="pg-meta light"><span>📅 {next.date}</span>{next.time && <span>🕘 {next.time}</span>}{next.venue && <span>📍 {next.venue}</span>}</div>
              <p>{next.desc}</p>
              <Countdown date={new Date(next._d).setHours(...timeOf(next.time))} />
              <button className="pg-btn" onClick={() => setOpen(next)}>View details</button>
            </div>
          </div>
        </Section>
      )}

      <Section>
        <Head eyebrow="Calendar" title="School Events" />
        {past.length > 0 && (
          <div className="pg-filter rv">
            <button className={tab === 'up' ? 'on' : ''} onClick={() => setTab('up')}>Upcoming ({upcoming.length})</button>
            <button className={tab === 'past' ? 'on' : ''} onClick={() => setTab('past')}>Past ({past.length})</button>
          </div>
        )}
        <div className="pg-events">
          {list.map((e, k) => (
            <article className={`pg-event rv${tab === 'past' ? ' past' : ''}`} key={e.title + k}>
              <div className="pg-event-img"><Cover image={e.image} video={e.video} /></div>
              <div className="pg-event-body">
                <DateBlock d={e._d} text={e.date} />
                <div>
                  {e.category && <span className="pg-pill sm">{e.category}</span>}
                  <h3>{e.title}</h3>
                  <div className="pg-meta">{e.time && <span>🕘 {e.time}</span>}{e.venue && <span>📍 {e.venue}</span>}</div>
                  <p>{e.desc}</p>
                  <button className="pg-more" onClick={() => setOpen(e)}>Details &rarr;</button>
                </div>
              </div>
            </article>
          ))}
        </div>
        {!list.length && <p className="center">No events to show right now.</p>}
      </Section>

      <CtaBand />
      {open && <Details item={open} onClose={() => setOpen(null)} video />}
    </>
  );
}

// "10:30 AM" -> [10, 30]; empty -> start of the day
function timeOf(t) {
  const m = /(\d{1,2})(?::(\d{2}))?\s*(am|pm)?/i.exec(t || '');
  if (!m) return [0, 0];
  let h = +m[1];
  const ap = (m[3] || '').toLowerCase();
  if (ap === 'pm' && h < 12) h += 12;
  if (ap === 'am' && h === 12) h = 0;
  return [Math.min(h, 23), +(m[2] || 0)];
}
