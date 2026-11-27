import { Link } from 'react-router-dom';
import { opt } from '../img.js';
import { useContent } from '../content.jsx';

export default function PageBanner({ page }) {
  const p = useContent().data.pages?.[page] || {};
  const style = p.banner ? { '--bg': `url(${opt(p.banner, 1600)})` } : {};
  return (
    <div className={`banner${p.banner ? ' has-img' : ''}`} style={style}>
      <span className="banner-blob b1" aria-hidden="true" />
      <span className="banner-blob b2" aria-hidden="true" />
      <div className="banner-in">
        <nav className="crumbs" aria-label="Breadcrumb"><Link to="/">Home</Link><i>/</i><span>{p.title}</span></nav>
        <h1>{p.title}</h1>
        {p.subtitle && <p>{p.subtitle}</p>}
      </div>
      <svg className="banner-wave" viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0,48 C240,88 480,8 720,32 C960,56 1200,72 1440,28 L1440,80 L0,80 Z" />
      </svg>
    </div>
  );
}
