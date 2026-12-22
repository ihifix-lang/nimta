'use client';

import Image from 'next/image';
import { useCallback, useEffect, useState } from 'react';
import {
  campusPhotoFilters,
  campusPhotos,
  type CampusPhotoCategory,
} from '@/lib/data/campus';

export default function CampusGallery() {
  const [filter, setFilter] = useState<'all' | CampusPhotoCategory>('all');
  const [open, setOpen] = useState<number | null>(null);

  const visible = campusPhotos.filter(
    (photo) => filter === 'all' || photo.category === filter,
  );

  const close = useCallback(() => setOpen(null), []);
  const step = useCallback(
    (delta: number) =>
      setOpen((current) =>
        current === null
          ? current
          : (current + delta + visible.length) % visible.length,
      ),
    [visible.length],
  );

  useEffect(() => {
    if (open === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close();
      if (event.key === 'ArrowRight') step(1);
      if (event.key === 'ArrowLeft') step(-1);
    };
    const { overflow } = document.body.style;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, close, step]);

  const current = open === null ? null : visible[open];

  return (
    <>
      <div className="filters cg-filters" role="tablist" aria-label="Filter campus photos">
        {campusPhotoFilters.map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={filter === tab.id}
            className={`ftab${filter === tab.id ? ' on' : ''}`}
            onClick={() => setFilter(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="cg-grid">
        {visible.map((photo, index) => (
          <button
            key={photo.src}
            type="button"
            className="cg-item"
            onClick={() => setOpen(index)}
            aria-label={`View photo: ${photo.title}`}
          >
            <Image
              quality={90}
              src={photo.src}
              alt={photo.alt}
              fill
              sizes="(max-width: 560px) 100vw, (max-width: 900px) 50vw, 33vw"
              className="cg-photo"
            />
            <span className="cg-cap">{photo.title}</span>
          </button>
        ))}
      </div>

      {current ? (
        <div
          className="lb"
          role="dialog"
          aria-modal="true"
          aria-label={current.title}
          onClick={close}
        >
          <button type="button" className="lb-close" onClick={close} aria-label="Close">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
          <button
            type="button"
            className="lb-nav lb-prev"
            onClick={(event) => {
              event.stopPropagation();
              step(-1);
            }}
            aria-label="Previous photo"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M15 5l-7 7 7 7" />
            </svg>
          </button>
          <figure className="lb-fig" onClick={(event) => event.stopPropagation()}>
            <div className="lb-img">
              <Image
                quality={90}
                src={current.src}
                alt={current.alt}
                fill
                sizes="90vw"
                className="lb-photo"
                priority
              />
            </div>
            <figcaption>
              <b>{current.title}</b>
              <span>
                {(open ?? 0) + 1} / {visible.length}
              </span>
            </figcaption>
          </figure>
          <button
            type="button"
            className="lb-nav lb-next"
            onClick={(event) => {
              event.stopPropagation();
              step(1);
            }}
            aria-label="Next photo"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      ) : null}
    </>
  );
}
