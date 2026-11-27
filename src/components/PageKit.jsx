// Small shared building blocks for the inner pages (About, Programs, Facilities, ...).
import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useContent } from '../content.jsx';
import { opt } from '../img.js';
import '../pages.css';

// "Line one\nLine two" -> ['Line one', 'Line two']
export const lines = (t) => String(t || '').split('\n').map((s) => s.trim()).filter(Boolean);
// "a, b, c" -> ['a', 'b', 'c']
export const tags = (t) => String(t || '').split(',').map((s) => s.trim()).filter(Boolean);
export const has = (arr) => Array.isArray(arr) && arr.length > 0;

/* Fade-up animation: any element with class "rv" animates in when it scrolls into view. */
export function useReveal() {
  const { pathname } = useLocation();
  useEffect(() => {
    if (!('IntersectionObserver' in window)) { document.querySelectorAll('.rv').forEach((e) => e.classList.add('in')); return; }
    const io = new IntersectionObserver((list) => list.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    }), { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    const scan = () => document.querySelectorAll('.rv:not(.in)').forEach((e) => io.observe(e));
    scan();
    // lazy pages / filtered lists add new elements later
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => { io.disconnect(); mo.disconnect(); };
  }, [pathname]);
}

/* Section heading: small chip + title with the last word in the accent colour + subtitle */
export function Head({ eyebrow, title, sub, left, light }) {
  if (!title) return null;
  const w = String(title).split(' ');
  const last = w.pop();
  return (
    <header className={`pg-head rv${left ? ' left' : ''}${light ? ' light' : ''}`}>
      {eyebrow && <span className="pg-eyebrow">{eyebrow}</span>}
      <h2>{w.join(' ')} <span className="pg-accent">{last}</span></h2>
      {sub && <p>{sub}</p>}
    </header>
  );
}

export function Section({ alt, dark, id, children, className = '' }) {
  return (
    <section id={id} className={`pg-sec${alt ? ' alt' : ''}${dark ? ' dark' : ''} ${className}`}>
      <div className="pg-wrap">{children}</div>
    </section>
  );
}

/* Tick list from "one per line" admin text */
export function Checks({ text, light }) {
  const l = lines(text);
  if (!l.length) return null;
  return <ul className={`pg-checks${light ? ' light' : ''}`}>{l.map((x, i) => <li key={i}>{x}</li>)}</ul>;
}

/* Accordion FAQs */
export function Faqs({ items }) {
  const [open, setOpen] = useState(0);
  if (!has(items)) return null;
  return (
    <div className="pg-faqs">
      {items.map((f, i) => (
        <div className={`pg-faq rv${open === i ? ' open' : ''}`} key={i}>
          <button type="button" onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i}>
            <span>{f.q}</span><i aria-hidden="true">+</i>
          </button>
          <div className="pg-faq-a"><div><p>{f.a}</p></div></div>
        </div>
      ))}
    </div>
  );
}

/* Big numbers strip */
export function StatStrip({ items }) {
  if (!has(items)) return null;
  return (
    <div className="pg-stats">
      {items.map((s, i) => <div className="rv" key={i} style={{ '--d': i * 80 + 'ms' }}><b>{s.value}</b><span>{s.label}</span></div>)}
    </div>
  );
}

/* Popup used for news / event details */
export function Modal({ onClose, children }) {
  useEffect(() => {
    const k = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', k);
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', k); document.body.style.overflow = ''; };
  }, [onClose]);
  return (
    <div className="pg-modal" onClick={onClose} role="dialog" aria-modal="true">
      <div className="pg-modal-box" onClick={(e) => e.stopPropagation()}>
        <button className="pg-x" onClick={onClose} aria-label="Close">&times;</button>
        {children}
      </div>
    </div>
  );
}

/* Internal links use the router, "#" / http links use a normal <a> */
export function Go({ to, className, children }) {
  if (!to) return null;
  if (/^(https?:|mailto:|tel:)/.test(to)) return <a className={className} href={to} target={to.startsWith('http') ? '_blank' : undefined} rel="noreferrer">{children}</a>;
  return <Link className={className} to={to}>{children}</Link>;
}

/* Call-to-action band shown at the bottom of every inner page (Admin -> Call to Action) */
export function CtaBand() {
  const { data } = useContent();
  const c = data.cta || {};
  if (!c.title) return null;
  return (
    <section className="pg-cta-wrap">
      <div className="pg-cta rv">
        <span className="pg-cta-sun" aria-hidden="true" />
        <div>
          <h2>{c.title}</h2>
          {c.text && <p>{c.text}</p>}
        </div>
        <div className="pg-cta-btns">
          {c.buttonText && <Go to={c.buttonLink || '/contact'} className="pg-btn">{c.buttonText}</Go>}
          {c.secondText && <Go to={c.secondLink || '/'} className="pg-btn ghost">{c.secondText}</Go>}
        </div>
      </div>
    </section>
  );
}

/* Image with Cloudinary / Unsplash optimisation */
export const Pic = ({ src, w = 800, alt = '', className }) =>
  src ? <img className={className} src={opt(src, w)} alt={alt} loading="lazy" decoding="async" /> : null;

/* Parse "15 Dec 2026", "15 December 2026" or "2026-12-15" -> Date (null if not a date) */
const MONTHS = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];
export function toDate(s) {
  const t = String(s || '').trim();
  let m = /^(\d{4})-(\d{1,2})-(\d{1,2})/.exec(t);
  if (m) return new Date(+m[1], +m[2] - 1, +m[3]);
  m = /(\d{1,2})(?:st|nd|rd|th)?\s+([a-z]{3})[a-z]*,?\s+(\d{4})/i.exec(t);
  if (m && MONTHS.includes(m[2].toLowerCase())) return new Date(+m[3], MONTHS.indexOf(m[2].toLowerCase()), +m[1]);
  m = /([a-z]{3})[a-z]*\s+(\d{1,2}),?\s+(\d{4})/i.exec(t);
  if (m && MONTHS.includes(m[1].toLowerCase())) return new Date(+m[3], MONTHS.indexOf(m[1].toLowerCase()), +m[2]);
  return null;
}
