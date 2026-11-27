import { useState } from 'react';
import { useContent } from '../content.jsx';
import { api } from '../api.js';
import PageBanner from '../components/PageBanner.jsx';
import { Head, Section, Faqs, lines, has } from '../components/PageKit.jsx';

const digits = (s) => String(s || '').replace(/[^\d+]/g, '');

export default function Contact() {
  const { data } = useContent();
  const g = data.general || {};
  const c = data.contactInfo || {};
  const subjects = lines(c.subjects);
  const empty = { name: '', phone: '', email: '', subject: subjects[0] || '', message: '' };
  const [f, setF] = useState(empty);
  const [st, setSt] = useState({ type: '', text: '' });
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    setSt({ type: 'busy', text: 'Sending...' });
    try {
      await api('/api/enquiries', { method: 'POST', body: f });
      setSt({ type: 'ok', text: 'Thank you! Your message has been sent. We will contact you soon.' });
      setF(empty);
    } catch (err) { setSt({ type: 'err', text: 'Error: ' + err.message }); }
  }

  const wa = digits(c.whatsapp).replace('+', '');
  const cards = [
    { icon: '📍', title: 'Visit us', text: g.address, href: g.address && `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(g.address)}`, action: 'Get directions' },
    { icon: '📞', title: 'Call us', text: g.phone, href: g.phone && `tel:${digits(g.phone)}`, action: 'Call now' },
    { icon: '✉️', title: 'Email us', text: g.email, href: g.email && `mailto:${g.email}`, action: 'Send email' },
    { icon: '🕘', title: 'Office hours', text: c.officeHours },
  ].filter((x) => x.text);

  return (
    <>
      <PageBanner page="contact" />

      <Section>
        <Head eyebrow="Contact" title={c.title || 'Get in touch'} sub={c.text} />
        <div className="pg-contact-cards">
          {cards.map((x, k) => (
            <div className="pg-ccard rv" key={x.title} style={{ '--d': k * 80 + 'ms' }}>
              <span className="pg-ico">{x.icon}</span>
              <h3>{x.title}</h3>
              <p>{x.text}</p>
              {x.href && <a href={x.href} target={x.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">{x.action} &rarr;</a>}
            </div>
          ))}
        </div>
      </Section>

      <Section alt>
        <div className="pg-contact">
          <form className="pg-form rv" onSubmit={submit}>
            <h3>{c.formTitle || 'Send us a message'}</h3>
            {c.formText && <p className="pg-muted">{c.formText}</p>}
            <div className="pg-form-row">
              <label><span>Your name *</span><input value={f.name} onChange={set('name')} required maxLength={100} /></label>
              <label><span>Phone</span><input type="tel" value={f.phone} onChange={set('phone')} maxLength={30} /></label>
            </div>
            <div className="pg-form-row">
              <label><span>Email</span><input type="email" value={f.email} onChange={set('email')} maxLength={100} /></label>
              {subjects.length > 0 && (
                <label><span>Subject</span>
                  <select value={f.subject} onChange={set('subject')}>{subjects.map((s) => <option key={s}>{s}</option>)}</select>
                </label>
              )}
            </div>
            <label><span>Message *</span><textarea value={f.message} onChange={set('message')} required maxLength={2000} /></label>
            <button className="pg-btn dark" disabled={st.type === 'busy'}>{st.type === 'busy' ? 'Sending...' : 'Send Message'}</button>
            {st.text && st.type !== 'busy' && <p className={`pg-status ${st.type}`}>{st.text}</p>}
          </form>

          <aside className="pg-side rv">
            {wa && (
              <a className="pg-wa" href={`https://wa.me/${wa}`} target="_blank" rel="noreferrer">
                <span>💬</span><div><b>Chat on WhatsApp</b><small>{c.whatsapp}</small></div>
              </a>
            )}
            {has(data.contactDepartments) && (
              <div className="pg-depts">
                <h3>Departments</h3>
                {data.contactDepartments.map((d, k) => (
                  <div className="pg-dept" key={k}>
                    <b>{d.name}</b>
                    {d.phone && <a href={`tel:${digits(d.phone)}`}>📞 {d.phone}</a>}
                    {d.email && <a href={`mailto:${d.email}`}>✉️ {d.email}</a>}
                  </div>
                ))}
              </div>
            )}
            {g.mapEmbed && <iframe className="pg-map" title="School location map" src={g.mapEmbed} loading="lazy" />}
          </aside>
        </div>
      </Section>

      {has(data.contactFaqs) && (
        <Section>
          <Head eyebrow="FAQs" title={c.faqTitle || 'Quick answers'} />
          <Faqs items={data.contactFaqs} />
        </Section>
      )}

    </>
  );
}
