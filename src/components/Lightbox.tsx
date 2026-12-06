import { useEffect } from 'react';
import type { ProjectImage } from '../content';
import { asset } from '../asset';

interface Props {
  images: ProjectImage[];
  index: number | null;
  label: string;
  /** `null` cierra la vista. */
  onChange: (index: number | null) => void;
}

export default function Lightbox({ images, index, label, onChange }: Props) {
  const total = images.length;

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onChange(null);
      if (e.key === 'ArrowRight') onChange((index + 1) % total);
      if (e.key === 'ArrowLeft') onChange((index - 1 + total) % total);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [index, total, onChange]);

  if (index === null) return null;

  return (
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={label}
      onClick={() => onChange(null)}
    >
      <button
        type="button"
        className="lightbox-close"
        onClick={() => onChange(null)}
        aria-label="Close"
      >
        ×
      </button>
      <button
        type="button"
        className="lightbox-nav prev"
        onClick={(e) => {
          e.stopPropagation();
          onChange((index - 1 + total) % total);
        }}
        aria-label="Previous"
      >
        ←
      </button>
      <figure className="lightbox-figure" onClick={(e) => e.stopPropagation()}>
        <img src={asset(images[index].src)} alt={images[index].alt} />
        <figcaption>
          <span>{images[index].caption}</span>
          <span className="lightbox-count">
            {index + 1} / {total}
          </span>
        </figcaption>
      </figure>
      <button
        type="button"
        className="lightbox-nav next"
        onClick={(e) => {
          e.stopPropagation();
          onChange((index + 1) % total);
        }}
        aria-label="Next"
      >
        →
      </button>
    </div>
  );
}
