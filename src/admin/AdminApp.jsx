import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api, getToken } from '../api.js';
import { SCHEMA } from './schema.js';
import { Fields, ListEditor } from './Fields.jsx';
import Enquiries from './Enquiries.jsx';
import SocialStatus from './SocialStatus.jsx';
import './admin.css';

const EXTRA = { enquiries: 'Contact Messages', socialstatus: 'Social Feed Status' };

/* ---------- Display only: how the sidebar is grouped (no effect on data / saving) ----------
   Any schema item that is not listed here is added automatically under "More",
   so a newly added section never disappears from the admin. */
const NAV = [
  { title: 'Website', color: '#94a3b8', groups: [{ keys: ['general'] }] },
  { title: 'Home page', color: '#f59e0b', groups: [
    { name: 'Banner & texts', keys: ['hero', 'home', 'whyFeatures', 'stats', 'testimonials'] },
    { name: 'Leadership', keys: ['leadershipInfo', 'leadership'] },
    { name: 'Campus', keys: ['campusFacts', 'campusDay'] },
    { name: 'Little Achievers', keys: ['tally', 'spotlight', 'achievers', 'recognitions'] },
    { name: 'Visit School', keys: ['visitHours', 'visitReach', 'visitSteps', 'visitBring', 'visitFaqs'] },
  ] },
  { title: 'Other pages', color: '#38bdf8', groups: [
    { name: 'All pages', keys: ['pages', 'cta'] },
    { name: 'About page', keys: ['about', 'aboutInfo', 'aboutValues', 'aboutMilestones', 'aboutAffiliations'] },
    { name: 'Programs page', keys: ['programsInfo', 'programs', 'programsApproach', 'admissionSteps', 'programFaqs'] },
    { name: 'Facilities page', keys: ['facilitiesInfo', 'facilities', 'safetyFeatures'] },
    { name: 'Teachers page', keys: ['teachersInfo', 'teachers', 'teacherStats'] },
    { name: 'Gallery page', keys: ['galleryInfo', 'gallery', 'galleryVideos'] },
    { name: 'News & Events', keys: ['news', 'events'] },
    { name: 'Contact page', keys: ['contactInfo', 'contactDepartments', 'contactFaqs'] },
  ] },
  { title: 'Inbox & Social', color: '#34d399', groups: [{ keys: ['enquiries', 'socialstatus'] }] },
];

/* one line under each heading: what this part changes on the website */
const DESC = {
  general: 'School name, logo, contact details and social links. Used in the header, footer and contact page.',
  hero: 'The first banner of the Home page: headline, button text and background video.',
  home: 'Small texts and subtitles shown above the Home page sections.',
  whyFeatures: 'The four cards of the "Why Sunshine" section on the Home page.',
  stats: 'Number counters such as students, teachers and years of excellence.',
  testimonials: 'Parent and student reviews shown on the website.',
  leadershipInfo: 'Heading and short intro of the Leadership section on the Home page.',
  leadership: 'Director, Principal and Vice Principal. Each one opens a detail popup on the website.',
  campusFacts: 'Quick numbers about the campus (area, labs, classrooms) in the Campus section.',
  campusDay: 'Hour-by-hour timeline of a normal day at school.',
  tally: 'Medal counters at the top of the Little Achievers section.',
  spotlight: 'The big featured card: Achiever of the Year.',
  achievers: 'Student achievement cards with medal, level and category.',
  recognitions: 'Special awards given by the school.',
  visitHours: 'Weekly timings. The website also shows whether the school is open right now.',
  visitReach: 'Ways to reach the school: by road, rail, bus and so on.',
  visitSteps: 'Steps a visitor follows when coming to the school.',
  visitBring: 'Checklist of things visitors should bring.',
  visitFaqs: 'Frequently asked questions about visiting the school.',
  pages: 'Title, subtitle and banner image shown at the top of every page.',
  cta: 'The coloured "Apply for Admission" band shown at the bottom of every inner page.',
  about: 'Story text, main photo, mission and vision. Also used in the About section of the Home page.',
  aboutInfo: 'Small label, the second photo of the story collage, and the headings of the About page sections.',
  aboutValues: 'Value cards (emoji icon, title, text) on the About page.',
  aboutMilestones: 'Year-by-year timeline of the school on the About page.',
  aboutAffiliations: 'Board affiliation, awards and partners shown on the About page.',
  programsInfo: 'Headings and intro text of the Programs page.',
  programs: 'Each program gets a big row with photo, age group, tick list of highlights and subject tags.',
  programsApproach: 'Teaching approach cards on the Programs page.',
  admissionSteps: 'Numbered admission steps on the Programs page.',
  programFaqs: 'Admission questions and answers on the Programs page.',
  facilitiesInfo: 'Intro, the School Transport section and the Safety heading of the Facilities page.',
  facilities: 'Facility cards with photo, description and highlight tags.',
  safetyFeatures: 'Safety feature cards (dark section) on the Facilities page.',
  teachersInfo: 'Intro and the training section of the Teachers page.',
  teachers: 'Teacher cards. Bio, qualification and experience appear when visitors hover the photo.',
  teacherStats: 'Numbers strip on the Teachers page.',
  galleryInfo: 'Headings of the Gallery page.',
  gallery: 'Photos of the Gallery page. You can upload many at once. Add a category to get filter buttons.',
  galleryVideos: 'Videos shown below the photos on the Gallery page.',
  news: 'News posts. The newest one is shown big at the top; clicking a card opens the full story.',
  events: 'Events. Upcoming and past are separated automatically from the date, and the next event gets a countdown.',
  contactInfo: 'Texts, office hours, WhatsApp number and form subjects of the Contact page.',
  contactDepartments: 'Department-wise phone numbers and emails on the Contact page.',
  contactFaqs: 'Questions and answers at the bottom of the Contact page.',
  enquiries: 'Messages sent through the website contact form.',
  socialstatus: 'Check whether the Instagram and Facebook feeds are connected.',
};

const ALL = [...SCHEMA, ...Object.entries(EXTRA).map(([key, title]) => ({ key, title }))];
const BY_KEY = Object.fromEntries(ALL.map((x) => [x.key, x]));
const clean = (t) => String(t || '').replace(/^[^-]+ - /, ''); // "Home - Hero Section" -> "Hero Section"

const SECTIONS = (() => {
  const nav = NAV.map((s) => ({ ...s, groups: s.groups.map((g) => ({ ...g, keys: g.keys.filter((k) => BY_KEY[k]) })).filter((g) => g.keys.length) })).filter((s) => s.groups.length);
  const used = new Set(nav.flatMap((s) => s.groups.flatMap((g) => g.keys)));
  const rest = ALL.map((x) => x.key).filter((k) => !used.has(k));
  return rest.length ? [...nav, { title: 'More', color: '#a78bfa', groups: [{ keys: rest }] }] : nav;
})();

function where(key) {
  for (const sec of SECTIONS) for (const grp of sec.groups) if (grp.keys.includes(key)) return { sec, grp };
  return { sec: SECTIONS[0], grp: SECTIONS[0].groups[0] };
}

function Login({ onLogin }) {
  const [u, setU] = useState('');
  const [p, setP] = useState('');
  const [err, setErr] = useState('');
  async function submit(e) {
    e.preventDefault();
    try { const r = await api('/api/login', { method: 'POST', body: { username: u, password: p } }); localStorage.setItem('admin_token', r.token); onLogin(); }
    catch (x) { setErr(x.message); }
  }
  return (
    <div className="a-login">
      <form className="a-box" onSubmit={submit}>
        <h2>Admin Login</h2>
        <p className="a-sub">Sign in to manage your school website.</p>
        <input placeholder="Username" value={u} onChange={(e) => setU(e.target.value)} />
        <input type="password" placeholder="Password" value={p} onChange={(e) => setP(e.target.value)} />
        <button className="save">Login</button>
        {err && <p className="err">{err}</p>}
      </form>
    </div>
  );
}

function Panel({ onLogout }) {
  const [data, setData] = useState(null);
  const [cur, setCur] = useState(SCHEMA[0].key);
  const [msg, setMsg] = useState('');
  const toast = (t) => { setMsg(t); setTimeout(() => setMsg(''), 2500); };
  const refresh = () => setData((d) => ({ ...d }));

  useEffect(() => { api('/api/content').then(setData).catch((e) => toast(e.message)); }, []);
  if (!data) return <div className="a-loading"><span className="spin" /> Loading...</div>;

  const s = SCHEMA.find((x) => x.key === cur);
  const isExtra = !!EXTRA[cur];
  async function save() {
    try { await api('/api/content', { method: 'PUT', body: data, auth: true }); toast('Saved! Website updated.'); }
    catch (e) { toast(e.message); }
  }

  let body;
  if (cur === 'enquiries') body = <Enquiries toast={toast} />;
  else if (cur === 'socialstatus') body = <SocialStatus />;
  else if (s.multi) {
    data.pages = data.pages || {};
    body = s.multi.map(([k, t]) => {
      data.pages[k] = data.pages[k] || {};
      return <div className="item" key={k}><div className="item-head">{t} Page</div><Fields obj={data.pages[k]} fields={s.fields} refresh={refresh} /></div>;
    });
  } else if (s.list) {
    data[s.key] = data[s.key] || [];
    body = <ListEditor arr={data[s.key]} s={s} refresh={refresh} toast={toast} />;
  } else {
    data[s.key] = data[s.key] || {};
    body = <div className="item"><Fields obj={data[s.key]} fields={s.fields} refresh={refresh} /></div>;
  }

  const { sec, grp } = where(cur);

  return (
    <div className="a-panel">
      <aside>
        <div className="side-brand">
          <span className="brand-mark" aria-hidden="true" />
          <div><h3>Admin Panel</h3><small>Manage your website</small></div>
        </div>
        <nav className="side-nav">
          {SECTIONS.map((section) => (
            <div className="side-section" key={section.title} style={{ '--dot': section.color }}>
              <p className="side-label">{section.title}</p>
              {section.groups.map((g, gi) => (
                <div className="side-group" key={gi}>
                  {g.name && <p className="side-sub">{g.name}</p>}
                  {g.keys.map((k) => (
                    <button key={k} className={k === cur ? 'on' : ''} onClick={() => setCur(k)}>{clean(BY_KEY[k].title)}</button>
                  ))}
                </div>
              ))}
            </div>
          ))}
        </nav>
        <div className="side-foot">
          <Link to="/" target="_blank" className="side-link">View Website</Link>
          <button className="side-link" onClick={onLogout}>Logout</button>
        </div>
      </aside>
      <main>
        <div className="page-head">
          <p className="crumb">{sec.title}{grp.name && <><i>&rsaquo;</i>{grp.name}</>}</p>
          <h2>{clean(EXTRA[cur] || s.title)}</h2>
          {DESC[cur] && <p className="desc">{DESC[cur]}</p>}
        </div>
        {!isExtra && (
          <div className="top">
            <span className="top-hint">Edit the fields below, then click Save to update the website.</span>
            <button className="save" onClick={save}>Save All Changes</button>
          </div>
        )}
        <div className="panel-body" key={cur}>{body}</div>
      </main>
      {msg && <div className="toast">{msg}</div>}
    </div>
  );
}

export default function AdminApp() {
  const [authed, setAuthed] = useState(!!getToken());
  useEffect(() => {
    const f = () => setAuthed(false);
    window.addEventListener('admin-logout', f);
    return () => window.removeEventListener('admin-logout', f);
  }, []);
  const logout = () => { localStorage.removeItem('admin_token'); setAuthed(false); };
  return authed ? <Panel onLogout={logout} /> : <Login onLogin={() => setAuthed(true)} />;
}
