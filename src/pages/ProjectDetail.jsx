import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getProjectById } from '../data/projects.js';
import './index.css';

export default function ProjectDetail() {
  const { id } = useParams();
  const p = getProjectById(id);

  useEffect(() => {
    window.scrollTo(0, 0);
    if (p?.title) document.title = `${p.title} • Projects`;
  }, [p]);

  if (!p) {
    return (
      <div className="pd-container">
        <nav className="pd-crumbs">
          <Link to="/" className="pd-link">← Volver</Link>
        </nav>
        <h1 className="pd-title">Proyecto no encontrado</h1>
      </div>
    );
  }

  const hasVideo = p.cover?.type === 'video' && p.cover?.src;
  const hasImage = p.cover?.type !== 'video' && p.cover?.src;

  return (
    <article className="pd-container">
      <nav className="pd-crumbs">
        <Link to="/" className="pd-link">← Volver a proyectos</Link>
      </nav>

      <header className="pd-hero">
        <div className="pd-heroMedia">
          {hasVideo ? (
            <video
              className="pd-media"
              src={p.cover.src}
              poster={p.cover.poster}
              controls
              playsInline
              preload="metadata"
            />
          ) : hasImage ? (
            <img className="pd-media" src={p.cover.src} alt={p.title} />
          ) : (
            <div className="pd-media placeholder" aria-hidden="true" />
          )}
        </div>

        <div className="pd-heroText">
          <h1 className="pd-title">{p.title}</h1>

          {Array.isArray(p.technology) && p.technology.length > 0 && (
            <ul className="pd-tags" aria-label="Tecnologías">
              {p.technology.map((t) => (
                <li className="pd-tag" key={t}>{t}</li>
              ))}
            </ul>
          )}
        </div>
      </header>

      {p.description && (
        <section className="pd-sections">
          <section className="pd-card">
            <h2 className="pd-h2">Descripción</h2>
            <p>{p.description}</p>
          </section>
        </section>
      )}

      {p.objectives && (
        <section className="pd-sections">
          <section className="pd-card">
            <h2 className="pd-h2">Objetivos</h2>
            <p>{p.objectives}</p>
          </section>
        </section>
      )}

      <footer className="pd-actions">
        <Link to="/" className="pd-btn">← Volver</Link>
      </footer>
    </article>
  );
}
