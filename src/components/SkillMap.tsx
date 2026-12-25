import { useEffect, useState } from 'react';
import { skillGroups, sources, usedIn } from '../data/skillmap';

// Layout constants, in SVG units. Phones get a tighter layout so the labels stay readable.
const WIDE = { W: 680, LEFT_X: 230, RIGHT_X: 450 };
const NARROW = { W: 400, LEFT_X: 166, RIGHT_X: 234 };
const ROW = 26;
const GROUP_GAP = 22;
const TOP = 30;
const PHONE = '(max-width: 600px)';

function useNarrow() {
  const [narrow, setNarrow] = useState(() => window.matchMedia(PHONE).matches);
  useEffect(() => {
    const mq = window.matchMedia(PHONE);
    const update = () => setNarrow(mq.matches);
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);
  return narrow;
}

type Sel = { side: 'source' | 'skill'; id: string } | null;

export function SkillMap() {
  const [sel, setSel] = useState<Sel>(null);
  const [pinned, setPinned] = useState<Sel>({ side: 'source', id: 'zing' });
  const active = sel ?? pinned;
  const narrow = useNarrow();
  const { W, LEFT_X, RIGHT_X } = narrow ? NARROW : WIDE;

  // Position skills in groups down the right-hand side.
  const skillY = new Map<string, number>();
  const groupY: { group: string; y: number }[] = [];
  let y = TOP;
  for (const g of skillGroups) {
    groupY.push({ group: g.group, y: y - 4 });
    y += 16;
    for (const s of g.skills) { skillY.set(s, y); y += ROW; }
    y += GROUP_GAP;
  }
  const H = y - GROUP_GAP + 10;

  // Spread projects evenly down the left-hand side.
  const step = (H - TOP * 2) / (sources.length - 1);
  const sourceY = new Map(sources.map((s, i) => [s.id, TOP + 20 + i * step * 0.9]));

  const edges = Object.entries(usedIn).flatMap(([src, skills]) => skills.map((sk) => ({ src, sk })));
  const isLit = (src: string, sk: string) =>
    !active || (active.side === 'source' ? active.id === src : active.id === sk);
  const litSkill = (sk: string) => !active || edges.some((e) => e.sk === sk && isLit(e.src, e.sk));
  const litSource = (src: string) => !active || edges.some((e) => e.src === src && isLit(e.src, e.sk));

  const hoverProps = (side: 'source' | 'skill', id: string) => ({
    onMouseEnter: () => setSel({ side, id }),
    onMouseLeave: () => setSel(null),
    onFocus: () => setSel({ side, id }),
    onBlur: () => setSel(null),
    onClick: () => setPinned((p) => (p?.id === id ? null : { side, id })),
    tabIndex: 0,
    role: 'button',
  });

  return (
    <figure className="map">
      <figcaption className="map__cap">
        Tap a project to see the skills it used, or a skill to see where I used it.
      </figcaption>
      <div className="map__scroll">
        <svg viewBox={`0 0 ${W} ${H}`} className={narrow ? 'map__svg map__svg--narrow' : 'map__svg'} aria-label="Which skills I used in each project">
          {edges.map(({ src, sk }) => {
            const y1 = sourceY.get(src)!;
            const y2 = skillY.get(sk)!;
            const mid = (LEFT_X + RIGHT_X) / 2;
            return (
              <path
                key={src + sk}
                d={`M${LEFT_X},${y1} C${mid},${y1} ${mid},${y2} ${RIGHT_X},${y2}`}
                className={active ? (isLit(src, sk) ? 'map__edge map__edge--on' : 'map__edge map__edge--off') : 'map__edge'}
              />
            );
          })}

          {sources.map((s) => {
            const sy = sourceY.get(s.id)!;
            return (
              <g key={s.id} className={`map__item${litSource(s.id) ? '' : ' map__item--off'}`} {...hoverProps('source', s.id)}>
                <rect x={0} y={sy - 13} width={LEFT_X + 8} height={26} className="map__hit" />
                <text x={LEFT_X - 14} y={sy} className="map__label map__label--source">{s.label}</text>
                <circle cx={LEFT_X} cy={sy} r={5} className="map__dot map__dot--source" />
              </g>
            );
          })}

          {groupY.map((g) => (
            <text key={g.group} x={RIGHT_X + 14} y={g.y} className="map__group">{g.group}</text>
          ))}

          {[...skillY.entries()].map(([sk, sy]) => (
            <g key={sk} className={`map__item${litSkill(sk) ? '' : ' map__item--off'}`} {...hoverProps('skill', sk)}>
              <rect x={RIGHT_X - 8} y={sy - 12} width={W - RIGHT_X + 8} height={24} className="map__hit" />
              <circle cx={RIGHT_X} cy={sy} r={3.5} className="map__dot" />
              <text x={RIGHT_X + 14} y={sy} className="map__label">{sk}</text>
            </g>
          ))}
        </svg>
      </div>
    </figure>
  );
}
