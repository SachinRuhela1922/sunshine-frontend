import { useCallback, useEffect, useMemo, useState } from 'react';
import { useContent } from '../content.jsx';
import { opt } from '../img.js';
import PageBanner from '../components/PageBanner.jsx';
import { VideoCover } from '../components/Cards.jsx';
import { Head, Section, CtaBand, has } from '../components/PageKit.jsx';

function Lightbox({ items, index, setIndex }) {
  const close = useCallback(() => setIndex(null), [setIndex]);
  const go = useCallback((d) => setIndex((i) => (i + d + items.length) % items.length), [items.length, setIndex]);
  useEffect(() => {
    const k = (e) => { if (e.key === 'Escape') close(); if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1); };
    document.addEventListener('keydown', k);
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', k); document.body.style.overflow = ''; };
  }, [close, go]);
  const g = items[index];
  return (
    <div className="pg-lb" onClick={close} role="dialog" aria-modal="true">
      <button className="pg-x" onClick={close} aria-label="Close">&times;</button>
      {items.length > 1 && <button className="pg-lb-nav prev" onClick={(e) => { e.stopPropagation(); go(-1); }} aria-label="Previous">&#8249;</button>}
      <figure onClick={(e) => e.stopPropagation()}>
        <img src={opt(g.image, 1600)} alt={g.caption || ''} />
        <figcaption>{g.caption && <b>{g.caption}</b>}<span>{index + 1} / {items.length}</span></figcaption>
      </figure>
      {items.length > 1 && <button className="pg-lb-nav next" onClick={(e) => { e.stopPropagation(); go(1); }} aria-label="Next">&#8250;</button>}
    </div>
  );
}

export default function Gallery() {
  const { data } = useContent();
  const i = data.galleryInfo || {};
  const all = (data.gallery || []).filter((g) => g.image);
  const cats = useMemo(() => [...new Set(all.map((g) => (g.category || '').trim()).filter(Boolean))], [all]);
  const [cat, setCat] = useState('All');
  const [big, setBig] = useState(null);
  const shown = cat === 'All' ? all : all.filter((g) => (g.category || '').trim() === cat);
  const videos = (data.galleryVideos || []).filter((v) => v.video);

  return (
    <>
      <PageBanner page="gallery" />
      <Section>
        <Head eyebrow={`${all.length} photos`} title={i.photosTitle || 'Photo Gallery'} />
        {cats.length > 1 && (
          <div className="pg-filter rv">
            {['All', ...cats].map((c) => <button key={c} className={c === cat ? 'on' : ''} onClick={() => setCat(c)}>{c}</button>)}
          </div>
        )}
        <div className="pg-masonry">
          {shown.map((g, k) => (
            <button type="button" className="pg-tile rv" key={g.image + k} onClick={() => setBig(k)}>
              <img src={opt(g.image, 600)} alt={g.caption || ''} loading="lazy" decoding="async" onError={(e) => { e.currentTarget.parentElement.style.display = 'none'; }} />
              {(g.caption || g.category) && <span className="pg-tile-cap"><b>{g.caption}</b>{g.category && <small>{g.category}</small>}</span>}
            </button>
          ))}
        </div>
        {!shown.length && <p className="center">Nothing here yet.</p>}
      </Section>

      {has(videos) && (
        <Section alt>
          <Head eyebrow="Watch" title={i.videosTitle || 'Video Gallery'} sub={i.videosSubtitle} />
          <div className="pg-videos">
            {videos.map((v, k) => (
              <div className="pg-video rv" key={k}>
                <VideoCover image={v.image} video={v.video} />
                {v.title && <h3>{v.title}</h3>}
              </div>
            ))}
          </div>
        </Section>
      )}

      <CtaBand />
      {big !== null && shown[big] && <Lightbox items={shown} index={big} setIndex={setBig} />}
    </>
  );
}
