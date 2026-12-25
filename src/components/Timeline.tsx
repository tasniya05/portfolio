import { useState } from 'react';
import { roles } from '../data/content';

const FROM = 2021;
const TO = 2027;
const years = Array.from({ length: TO - FROM + 1 }, (_, i) => FROM + i);
const pos = (y: number) => ((y - FROM) / (TO - FROM)) * 100;

export function Timeline() {
  const [hovered, setHovered] = useState<string | null>(null);
  const [chosen, setChosen] = useState(roles[0].id);
  const shownId = hovered ?? chosen;
  const role = roles.find((r) => r.id === shownId)!;

  return (
    <div className="tl">
      <p className="tl__cap">Hover over or tap a role to read about it.</p>

      <div className="tl__chart">
        <div className="tl__axis" aria-hidden>
          {years.map((y) => (
            <span key={y} style={{ left: `${pos(y)}%` }}>
              {y}
            </span>
          ))}
        </div>
        <ul className="tl__lanes">
          {roles.map((r) => (
            <li key={r.id}>
              <button
                className={`tl__lane${r.id === shownId ? ' tl__lane--on' : ''}`}
                onMouseEnter={() => setHovered(r.id)}
                onMouseLeave={() => setHovered(null)}
                onFocus={() => setHovered(r.id)}
                onBlur={() => setHovered(null)}
                onClick={() => setChosen(r.id)}
                aria-pressed={r.id === chosen}
              >
                <span className="tl__name">{r.short}</span>
                <span className="tl__track">
                  <span
                    className="tl__span"
                    style={{ left: `${pos(r.start)}%`, width: `${pos(r.end) - pos(r.start)}%` }}
                  />
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <article className="tl__detail" key={role.id}>
        <p className="entry__when">{role.when}</p>
        <h3 className="entry__title">
          {role.title}, <span>{role.org}</span>
        </h3>
        <p>{role.text}</p>
        {role.highlights && (
          <ul className="tl__stats">
            {role.highlights.map((h) => (
              <li key={h.label} className="tl__stat">
                <p className="tl__figure">{h.figure}</p>
                <p className="tl__label">{h.label}</p>
                <p className="tl__more">{h.detail}</p>
              </li>
            ))}
          </ul>
        )}
      </article>
    </div>
  );
}
