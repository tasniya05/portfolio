import { average, markGroups } from '../data/content';

// The scale runs from 0 to 100, with the First-class band (70+) shaded,
// so a 74 reads as what it is: a First.
const MIN = 0;
const MAX = 100;
const FIRST = 70;
const pct = (v: number) => ((v - MIN) / (MAX - MIN)) * 100;

export function Marks() {
  return (
    <figure className="marks">
      <figcaption className="marks__cap">
        Module marks from years 1 and 2. Every one is a First (70 or above), shown in the shaded band.
      </figcaption>
      <div className="marks__axis">
        <span style={{ left: '0%' }}>0</span>
        <span style={{ left: `${pct(FIRST)}%` }}>70 First</span>
        <span style={{ left: '100%' }}>100</span>
      </div>
      {markGroups.map((g) => (
        <div key={g.group} className="marks__group">
          <p className="marks__groupname">{g.group}</p>
          <ol className="marks__list">
            {g.marks.map((m) => (
              <li key={m.module} className="marks__row">
                <span className="marks__name">{m.module}</span>
                <span className="marks__track">
                  <span className="marks__band" style={{ left: `${pct(FIRST)}%` }} />
                  <span className="marks__bar" style={{ width: `${pct(m.mark)}%` }} />
                </span>
                <span className="marks__num">{m.mark}</span>
              </li>
            ))}
          </ol>
        </div>
      ))}
      <p className="marks__avg">
        Average across all modules: <strong>{average}</strong>
      </p>
    </figure>
  );
}
