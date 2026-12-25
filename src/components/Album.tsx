import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { url } from '../url';
import type { Photo } from '../data/me';

// The look of each snap in a row, by position: photo height (px), drop from the top (px) and tilt (deg).
// Photos sit side by side with a small overlap; smaller ones go on top. On phones they simply wrap.
const SNAPS = [
  { h: 150, y: 6, r: -5 },
  { h: 122, y: 44, r: 4 },
  { h: 160, y: 0, r: -2 },
  { h: 126, y: 40, r: 6 },
  { h: 148, y: 10, r: -4 },
  { h: 118, y: 46, r: 3 },
  { h: 142, y: 4, r: -6 },
];
const FRAME = 14; // white border left + right
const OVERLAP = 22;

export function Album({ photos }: { photos: Photo[] }) {
  const list = photos.slice(0, 7);
  const box = useRef<HTMLUListElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState<Photo | null>(null);
  const [width, setWidth] = useState(0);
  const [ratios, setRatios] = useState<number[]>(() => list.map(() => 4 / 3));

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setWidth(e.contentRect.width));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Shrink the whole row evenly if the photos would be wider than the space.
  const total = list.reduce((sum, _, i) => sum + ratios[i] * SNAPS[i].h + FRAME, 0) - OVERLAP * (list.length - 1);
  const scale = width ? Math.min(1, (width - 16) / total) : 1;

  // Note each photo's shape once it has loaded (or straight away if the browser already has it).
  const record = (i: number, img: HTMLImageElement | null) => {
    if (!img || !img.complete || !img.naturalHeight) return;
    const ratio = img.naturalWidth / img.naturalHeight;
    setRatios((r) => (Math.abs(r[i] - ratio) < 0.01 ? r : r.map((v, j) => (j === i ? ratio : v))));
  };

  const show = (p: Photo) => {
    setOpen(p);
    dialog.current?.showModal();
  };

  return (
    <>
      <ul className="album" ref={box}>
        {list.map((p, i) => {
          const s = SNAPS[i];
          const style = {
            '--h': `${Math.round(s.h * scale)}px`,
            '--y': `${Math.round(s.y * scale)}px`,
            '--tilt': `${s.r}deg`,
            zIndex: 200 - s.h,
          } as CSSProperties;
          return (
            <li key={p.src} className="album__item" style={style}>
              <button type="button" className="album__snap" onClick={() => show(p)} aria-label={`Open photo: ${p.alt}`}>
                <img
                  src={url(p.src)}
                  alt={p.alt}
                  ref={(el) => record(i, el)}
                  onLoad={(e) => record(i, e.currentTarget)}
                />
              </button>
            </li>
          );
        })}
      </ul>
      <dialog
        ref={dialog}
        className="lightbox"
        onClose={() => setOpen(null)}
        onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
      >
        {open && (
          <figure className="lightbox__snap">
            <img src={url(open.src)} alt={open.alt} />
            <figcaption>
              {open.alt}
              {open.credit && (
                <a className="lightbox__credit" href={open.credit.href} target="_blank" rel="noreferrer">
                  {open.credit.text}
                </a>
              )}
            </figcaption>
          </figure>
        )}
        <button type="button" className="lightbox__close" onClick={() => dialog.current?.close()} aria-label="Close photo">
          ×
        </button>
      </dialog>
    </>
  );
}
