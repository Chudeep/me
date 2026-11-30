const description =
  'A trail from the big bang through edu-tech, fintech, distributed systems and AI, where the speck is now, with a dotted line onward to space exploration.';

// Two drawings of one trail, so labels stay readable on narrow and wide screens.
const layouts = {
  wide: {
    className: 'hidden md:block',
    viewBox: '0 0 1100 280',
    past: 'M12 235 C 110 235, 140 150, 240 150 S 350 200, 450 175 S 570 75, 670 90 S 760 170, 850 150',
    ahead: 'M850 150 C 940 130, 960 40, 1085 36',
    now: [850, 150],
    // The first stretch of `ahead`, where the rocket comes to rest.
    liftoff: 'C 863.5 147.0, 875.4 142.4, 886.4 136.8',
    parked: 'translate(886.4 136.8) rotate(-27.2)',
    stops: [
      { label: 'Big bang', x: 12, y: 235, tx: 6, ty: 265, anchor: 'start' },
      { label: 'Edu-tech', x: 240, y: 150, tx: 240, ty: 128, anchor: 'middle' },
      { label: 'Fintech', x: 450, y: 175, tx: 450, ty: 207, anchor: 'middle' },
      { label: 'Distributed systems', x: 670, y: 90, tx: 670, ty: 66, anchor: 'middle' },
      { label: 'AI', x: 850, y: 150, tx: 850, ty: 182, anchor: 'middle' },
    ],
    end: { x: 1085, y: 36, tx: 1068, ty: 24 },
    note: { x: 868, y: 205, anchor: 'start' },
  },
  narrow: {
    className: 'md:hidden',
    viewBox: '0 0 330 300',
    past: 'M14 260 C 45 260, 50 200, 82 200 S 122 232, 146 208 S 170 110, 202 118 S 232 185, 258 170',
    ahead: 'M258 170 C 290 150, 290 55, 316 50',
    now: [258, 170],
    liftoff: 'C 266.3 164.8, 272.5 154.5, 277.5 142.1',
    parked: 'translate(277.5 142.1) rotate(-68.1)',
    stops: [
      { label: 'Big bang', x: 14, y: 260, tx: 8, ty: 284, anchor: 'start' },
      { label: 'Edu-tech', x: 82, y: 200, tx: 82, ty: 182, anchor: 'middle' },
      { label: 'Fintech', x: 146, y: 208, tx: 146, ty: 232, anchor: 'middle' },
      { label: 'Systems', x: 202, y: 118, tx: 202, ty: 98, anchor: 'middle' },
      { label: 'AI', x: 258, y: 170, tx: 258, ty: 195, anchor: 'middle' },
    ],
    end: { x: 316, y: 50, tx: 324, ty: 28 },
    note: { x: 258, y: 214, anchor: 'middle' },
  },
};

/* Drawn pointing right, so it can be rotated to follow the trail. */
export function RocketShape() {
  return (
    <g className="rocket">
      <path d="M-11 -3 L-19 0 L-11 3" className="rocket-flame" />
      <path d="M-7 -5 L-13 -10 L-2 -6 Z M-7 5 L-13 10 L-2 6 Z" />
      <path d="M-11 -5 C -2 -8, 8 -6, 14 0 C 8 6, -2 8, -11 5 Z" />
      <circle cx="3" cy="0" r="2.5" className="rocket-window" />
    </g>
  );
}

function Trail({ layout }) {
  const { className, viewBox, past, ahead, now, liftoff, parked, stops, end, note } = layout;

  return (
    <svg viewBox={viewBox} className={`w-full ${className}`} role="img" aria-label={description}>
      <path d={past} pathLength="1" className="trail-past" />
      <path d={ahead} className="trail-ahead" />

      {stops.map((stop) => (
        <g key={stop.label}>
          <circle cx={stop.x} cy={stop.y} r="3.5" className="trail-stop" />
          <text x={stop.tx} y={stop.ty} textAnchor={stop.anchor} className="map-label">
            {stop.label}
          </text>
        </g>
      ))}

      <circle cx={end.x} cy={end.y} r="3.5" className="trail-stop" />
      <text x={end.tx} y={end.ty} textAnchor="end" className="map-label">
        Space exploration
      </text>

      <circle cx={now[0]} cy={now[1]} r="9" className="speck" />
      <text x={note.x} y={note.y} textAnchor={note.anchor} className="map-note speck-note">
        current orbit
      </text>

      {/* Flies the trail once, in step with the line being drawn. */}
      <g aria-hidden="true" className="rocket-flying">
        <RocketShape />
        <animateMotion
          path={`${past} ${liftoff}`}
          dur="3.5s"
          rotate="auto"
          fill="freeze"
          calcMode="spline"
          keyPoints="0;1"
          keyTimes="0;1"
          keySplines="0.42 0 0.58 1"
        />
      </g>
      {/* Shown instead when reduced motion is requested. */}
      <g aria-hidden="true" className="rocket-parked" transform={parked}>
        <RocketShape />
      </g>
    </svg>
  );
}

export default function InterestMap() {
  return (
    <figure>
      <Trail layout={layouts.wide} />
      <Trail layout={layouts.narrow} />
    </figure>
  );
}
