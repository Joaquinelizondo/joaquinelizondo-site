import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { Link } from 'react-router-dom';
import './index.css';
import { PROJECTS } from '../../data/projects.js';

const asArray = (t) =>
  Array.isArray(t) ? t :
  (typeof t === 'string' ? t.split(',').map(s => s.trim()).filter(Boolean) : []);

function Cover({ cover, title }) {
  // Fallback avatar si no hay media
  if (!cover) {
    return (
      <div className="card-illus">
        <div className="avatar" aria-hidden="true">{(title || '?').slice(0,1)}</div>
      </div>
    );
  }

  if (cover.type === 'video') {
    return (
      <div className="card-illus">
        <video
          className="media"
          src={cover.src}
          poster={cover.poster || ''}
          preload="metadata"
          muted
          playsInline
        />
        <span className="play-badge" aria-hidden="true">▶</span>
      </div>
    );
  }

  // Imagen
  return (
    <div className="card-illus">
      <img className="media" src={cover.src} alt="" loading="lazy" />
    </div>
  );
}

export default function Footer() {
  useEffect(() => {
    AOS.init({ duration: 700, offset: 160, once: true });
  }, []);

  return (
    <div className="footer-container">
      <h1 data-aos="fade-up">Projects</h1>

      <div className="project-grid">
        {PROJECTS.map((p, i) => {
          const techs = asArray(p.technology);
          const shown = techs.slice(0, 3);
          const extra = Math.max(0, techs.length - shown.length);

          return (
            <Link
              key={p.id}
              to={`/projects/${p.id}`}
              className="project-card"
              data-aos="fade-up"
              data-aos-delay={i * 90}
              aria-label={`Ver más sobre ${p.title}`}
            >
              <Cover cover={p.cover} title={p.title} />

              <div className="card-body">
                <h3 className="card-title">{p.title}</h3>

                {shown.length > 0 && (
                  <ul className="chips" aria-label="Tecnologías">
                    {shown.map(t => <li className="chip" key={t}>{t}</li>)}
                    {extra > 0 && <li className="chip chip-more">+{extra}</li>}
                  </ul>
                )}
              </div>

              <div className="card-footer">
                <span className="cta">Ver más</span>
                <span className="arrow" aria-hidden>→</span>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
