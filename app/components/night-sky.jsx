'use client';

import { memo, useCallback, useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from './ui';

// Two drawings of the same scene. `stars` follow the order of the quests.
const layouts = {
  wide: {
    width: 1200,
    height: 600,
    pivot: [250, 400],
    ground: 548,
    scale: 1,
    stars: [[420, 195], [545, 80], [690, 220], [830, 95], [975, 225], [1095, 120]],
    moon: [135, 105],
    hill: 'M0 530 C 180 500, 320 575, 520 545 S 900 500, 1200 540 V600 H0 Z',
  },
  narrow: {
    width: 400,
    height: 490,
    pivot: [98, 365],
    ground: 458,
    scale: 0.68,
    stars: [[170, 60], [310, 45], [215, 145], [335, 185], [190, 250], [320, 290]],
    moon: [46, 175],
    hill: 'M0 446 C 70 430, 140 474, 220 456 S 340 426, 400 443 V490 H0 Z',
  },
};

// Engines differ in the last decimals, so round to keep server and browser markup equal.
const r = (value) => Math.round(value * 10) / 10;
const MIN_ANGLE = -84;
const MAX_ANGLE = -4;

const angleTo = ([px, py], [x, y]) =>
  Math.max(MIN_ANGLE, Math.min(MAX_ANGLE, (Math.atan2(y - py, x - px) * 180) / Math.PI));

// How close, in drawing units, the sight line must pass to a star to find it.
const CATCH = 14;
// Where the telescope waits before anything is found: at empty sky.
const IDLE_ANGLE = -35;

/* The star the telescope is pointing at, if any. */
function starInSight([px, py], stars, angle) {
  const radians = (angle * Math.PI) / 180;
  const misses = stars.map(([x, y]) =>
    Math.abs((x - px) * Math.sin(radians) - (y - py) * Math.cos(radians)),
  );
  const closest = Math.min(...misses);
  return closest <= CATCH ? misses.indexOf(closest) : null;
}

/* Splits a long project name over two or three lines. */
function wrap(title) {
  return title.split(' ').reduce((lines, word) => {
    const last = lines[lines.length - 1];
    if (last && `${last} ${word}`.length <= 17) lines[lines.length - 1] = `${last} ${word}`;
    else lines.push(word);
    return lines;
  }, []);
}

const Dust = memo(function Dust({ width, height }) {
  let seed = 11;
  const next = (range) => {
    seed = (seed * 16807) % 2147483647;
    return seed % range;
  };

  return Array.from({ length: Math.round(width / 9) }, (_, index) => (
    <circle
      key={index}
      className="night-dust"
      cx={next(width)}
      cy={next(Math.round(height * 0.82))}
      r={(next(10) + 5) / 10}
    />
  ));
});

/* A faint streak that crosses the upper sky now and then, never on a fixed beat. */
function ShootingStar({ width, height }) {
  const [streak, setStreak] = useState(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    let timer;
    let count = 0;
    const between = (low, high) => low + Math.random() * (high - low);

    const schedule = (delay) => {
      timer = setTimeout(() => {
        // Skip while the tab is in the background.
        if (!document.hidden) {
          const leftward = Math.random() < 0.5;
          const slope = between(12, 32);
          count += 1;
          setStreak({
            id: count,
            x: r(between(0.25, 0.75) * width),
            y: r(between(0.04, 0.3) * height),
            angle: r(leftward ? 180 - slope : slope),
          });
        }
        schedule(between(4000, 14000));
      }, delay);
    };

    schedule(between(1500, 5000));
    return () => clearTimeout(timer);
  }, [width, height]);

  if (!streak) return null;

  return (
    <g transform={`translate(${streak.x} ${streak.y}) rotate(${streak.angle})`}>
      {/* A new key restarts the animation for each streak. */}
      <g
        key={streak.id}
        className="meteor"
        style={{ '--travel': `${r(width * 0.28)}px` }}
        onAnimationEnd={() => setStreak(null)}
      >
        <path d="M-60 0 H-24" className="meteor-tail" />
        <path d="M-24 0 H0" />
      </g>
    </g>
  );
}

/* The kid and telescope, posed for the angle the telescope is at. */
function Stargazer({ layout, angle }) {
  const { pivot, ground, scale } = layout;
  const [px, py] = pivot;
  const radians = (angle * Math.PI) / 180;
  const along = (distance) => [
    r(px + Math.cos(radians) * distance * scale),
    r(py + Math.sin(radians) * distance * scale),
  ];
  const offset = ([x, y], dx, dy) => [r(x + dx * scale), r(y + dy * scale)];

  const eye = along(-56);
  const head = offset(eye, -17, -2);
  const neck = offset(head, -7, 20);
  const hip = [r(px - 78 * scale), r(ground - 54 * scale)];
  const hand = along(14);
  const elbow = [r((neck[0] + hand[0]) / 2), r(Math.max(neck[1], hand[1]) + 18 * scale)];

  return (
    <g>
      {/* Legs of the kid, then of the tripod */}
      <path
        className="kid-limb"
        strokeWidth={r(11 * scale)}
        d={`M${hip} L${[r(hip[0] - 18 * scale), ground]} M${hip} L${[r(hip[0] + 20 * scale), ground]}`}
      />
      <path
        className="tripod"
        strokeWidth={r(5 * scale)}
        d={`M${pivot} L${[r(px - 36 * scale), ground]} M${pivot} L${[r(px + 46 * scale), ground]} M${pivot} L${[r(px + 8 * scale), r(ground + 8 * scale)]}`}
      />

      <path className="kid-body" strokeWidth={r(25 * scale)} d={`M${neck} L${hip}`} />

      <g transform={`translate(${px} ${py}) rotate(${r(angle)}) scale(${scale})`} className="tube">
        <rect x="-56" y="-6" width="22" height="12" rx="2" />
        <rect x="-36" y="-11" width="112" height="22" rx="4" />
        <rect x="74" y="-15" width="22" height="30" rx="3" />
        <path d="M-6 -11 V11 M48 -11 V11" />
      </g>
      <circle className="tripod-joint" cx={px} cy={py} r={r(7 * scale)} />

      <circle className="kid-head" cx={head[0]} cy={head[1]} r={r(18 * scale)} />
      <path
        className="kid-hair"
        d={`M${offset(head, -17, -5)} A${r(18 * scale)} ${r(18 * scale)} 0 0 1 ${offset(head, 9, -16)} Q${offset(head, 3, -26)} ${offset(head, -4, -17)} Q${offset(head, -8, -9)} ${offset(head, -17, -5)} Z`}
      />
      <path className="kid-limb" strokeWidth={r(8 * scale)} d={`M${neck} Q${elbow} ${hand}`} />
    </g>
  );
}

function Scene({ name, quests, selected, onPick, onChoose }) {
  const layout = layouts[name];
  const { width, height, pivot, stars, scale } = layout;
  // `null` while nothing has been found.
  const resting = selected === null ? null : angleTo(pivot, stars[selected]);
  const [angle, setAngle] = useState(resting ?? IDLE_ANGLE);
  const [dragging, setDragging] = useState(false);
  const current = useRef(resting ?? IDLE_ANGLE);
  const frame = useRef(0);
  const svg = useRef(null);

  const point = useCallback((value) => {
    current.current = value;
    setAngle(value);
  }, []);

  /* Swing smoothly to the chosen star whenever the choice changes or a drag ends. */
  useEffect(() => {
    if (dragging || resting === null) return undefined;

    const from = current.current;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      point(resting);
      return undefined;
    }

    let start;
    const step = (time) => {
      start ??= time;
      const t = Math.min(1, (time - start) / 800);
      point(from + (resting - from) * (1 - (1 - t) ** 3));
      if (t < 1) frame.current = requestAnimationFrame(step);
    };

    frame.current = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame.current);
  }, [resting, dragging, point]);

  const locate = (event) => {
    const spot = new DOMPoint(event.clientX, event.clientY).matrixTransform(
      svg.current.getScreenCTM().inverse(),
    );
    return [spot.x, spot.y];
  };

  const drag = {
    onPointerDown(event) {
      if (event.button !== 0) return;
      // Stars respond to a click, so a swipe that starts on one still scrolls the page.
      if (event.target.closest('[data-star]')) return;
      // On touch screens only the telescope itself drags, so the page can still scroll.
      if (event.pointerType === 'touch' && !event.currentTarget.dataset.handle) return;
      event.preventDefault();
      event.currentTarget.setPointerCapture(event.pointerId);
      setDragging(true);
    },
    onPointerMove(event) {
      if (!dragging) return;
      const spot = locate(event);
      // Ignore the small area around the pivot, where the direction jumps about.
      if (Math.hypot(spot[0] - pivot[0], spot[1] - pivot[1]) < 40 * scale) return;
      const aim = angleTo(pivot, spot);
      point(aim);
      onPick(starInSight(pivot, stars, aim));
    },
    onPointerUp() {
      setDragging(false);
    },
    onPointerCancel() {
      setDragging(false);
    },
  };

  function onKeyDown(event) {
    const step = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1 }[event.key];
    const from = selected ?? (step > 0 ? -1 : quests.length);
    const target = { Home: 0, End: quests.length - 1 }[event.key] ?? (step && from + step);
    if (target === undefined) return;
    event.preventDefault();
    onPick(Math.max(0, Math.min(quests.length - 1, target)));
  }

  const radians = (angle * Math.PI) / 180;
  const tip = [
    r(pivot[0] + Math.cos(radians) * 98 * scale),
    r(pivot[1] + Math.sin(radians) * 98 * scale),
  ];
  const found =
    selected !== null && (dragging || Math.abs(angle - resting) < 0.6) ? selected : null;
  // With nothing found, the sight line runs straight out of the tube into the sky.
  const reach = width * 0.4;
  const end =
    found !== null
      ? stars[found]
      : [r(tip[0] + Math.cos(radians) * reach), r(tip[1] + Math.sin(radians) * reach)];

  return (
    <div className={`night-scene night-${name}`}>
      <svg ref={svg} viewBox={`0 0 ${width} ${height}`} aria-hidden="true" {...drag}>
        <Dust width={width} height={height} />
        <path
          className="moon"
          transform={`translate(${layout.moon}) scale(${scale < 1 ? 0.7 : 1})`}
          d="M10 -34 A36 36 0 1 0 34 20 A29 29 0 0 1 10 -34 Z"
        />

        <ShootingStar width={width} height={height} />

        <path className="sight" d={`M${tip} L${end}`} />

        {quests.map((quest, index) => {
          const [x, y] = stars[index];
          const isFound = found === index;

          return (
            <g
              key={quest.title}
              data-star={index}
              onClick={() => onChoose(index)}
              transform={`translate(${x} ${y})`}
              className="night-star"
            >
              <circle r="34" className="night-hit" />
              {isFound ? (
                /* The reward for finding it: the point blooms and gives its name. */
                <g className="night-found">
                  <circle r="16" className="night-burst" />
                  <circle r="16" className="night-burst night-burst-late" />
                  <path
                    className="night-bloom"
                    d="M0 -16 Q 2.5 -2.5, 16 0 Q 2.5 2.5, 0 16 Q -2.5 2.5, -16 0 Q -2.5 -2.5, 0 -16 Z"
                  />
                  <text y="38">
                    {wrap(quest.title).map((line, row) => (
                      <tspan key={line} x="0" dy={row ? '1.15em' : 0}>
                        {line}
                      </tspan>
                    ))}
                  </text>
                </g>
              ) : (
                /* As small as the background stars; blinking sets it apart. */
                <circle
                  r="1.5"
                  className="night-point"
                  style={{ animationDelay: `${index * -0.37}s` }}
                />
              )}
            </g>
          );
        })}

        <path className="hill" d={layout.hill} />
        <Stargazer layout={layout} angle={angle} />
      </svg>

      {/* A grab area over the telescope: the touch and keyboard way to move it. */}
      <div
        {...drag}
        data-handle="true"
        className="scope-handle"
        style={{
          left: `${r((pivot[0] / width) * 100)}%`,
          top: `${r((pivot[1] / height) * 100)}%`,
          width: `${r(((190 * scale) / width) * 100)}%`,
        }}
        tabIndex={0}
        role="slider"
        aria-label="Telescope. Use the arrow keys to point at a project."
        aria-valuemin={0}
        aria-valuemax={quests.length}
        aria-valuenow={selected === null ? 0 : selected + 1}
        aria-valuetext={
          selected === null
            ? 'Empty sky'
            : `${quests[selected].title}, ${quests[selected].status}`
        }
        onKeyDown={onKeyDown}
      />
    </div>
  );
}

export default function NightSky({ quests }) {
  const [selected, setSelected] = useState(null);
  const stories = useRef([]);

  /* A deliberate choice. On small screens, bring the story's title into view. */
  const choose = useCallback((index) => {
    setSelected(index);
    if (!window.matchMedia('(max-width: 899px)').matches) return;
    requestAnimationFrame(() => {
      stories.current[index]?.querySelector('h2').scrollIntoView({ block: 'nearest' });
    });
  }, []);

  return (
    <div className="night">
      <div className="night-stage">
        <Scene name="wide" quests={quests} selected={selected} onPick={setSelected} onChoose={choose} />
        <Scene name="narrow" quests={quests} selected={selected} onPick={setSelected} onChoose={choose} />

        <div className="night-story">
          {selected === null ? (
            <p className="margin-note">
              Something is blinking up there. Point the telescope at it.
            </p>
          ) : null}
          {quests.map((quest, index) => (
            <article
              key={quest.title}
              ref={(element) => {
                stories.current[index] = element;
              }}
              hidden={selected !== index}
            >
              <p className="margin-note">
                {quest.status}, {quest.year.replace(' —', ' onwards')}
              </p>
              <h2 className="serif mt-1 text-3xl leading-tight">{quest.title}</h2>
              <p className="mt-3 leading-relaxed">{quest.body}</p>
              <p className="mt-2 text-sm opacity-75">{quest.stack.join(', ')}</p>
              {quest.href ? (
                <a className="scope-btn mt-4" href={quest.href} target="_blank" rel="noreferrer noopener">
                  Visit {quest.title.replace('?', '')}
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              ) : null}
            </article>
          ))}
        </div>
      </div>

      <div className="night-footer">
        <p className="text-sm opacity-75">
          Swing the telescope until it catches a blinking star, or tap one.
        </p>
        {/* A way past the search, for anyone who would rather just read. */}
        <details>
          <summary>List all projects</summary>
          <ul className="finder">
            {quests.map((quest, index) => (
              <li key={quest.title}>
                <button type="button" aria-pressed={selected === index} onClick={() => choose(index)}>
                  <span aria-hidden="true">{quest.status === 'Shipped' ? '✦' : '✧'}</span>
                  {quest.title}
                  <span className="sr-only">, {quest.status}</span>
                </button>
              </li>
            ))}
          </ul>
          <p className="mt-2 text-sm opacity-75">
            <span aria-hidden="true">✦</span> shipped, <span aria-hidden="true">✧</span> archived
          </p>
        </details>
      </div>
    </div>
  );
}
