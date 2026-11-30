import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { usePrefersReducedMotion } from "./useHolidaySeason";
import "./holiday.css";

// Christmas decorations for the admin and SLF Portal shells: sidebar snow, a
// Santa hat on the EMB logo, a garland under the logo, and a row of parols in
// the header. All artwork is inline SVG written here; the only package is
// react-snowfall (pinned exactly in package.json), loaded lazily so it is not
// downloaded outside the season. Nothing here takes user data or input.

const Snowfall = lazy(() => import("react-snowfall"));

const SNOW_PROPS = {
  snowflakeCount: 55,
  radius: [0.8, 2.8],
  speed: [0.4, 1.3],
  wind: [-0.4, 0.9],
  color: "rgba(255, 255, 255, 0.85)",
};

// Snow and a soft drift behind the sider content. The parent must be
// positioned and have `isolation: isolate`.
export function HolidaySiderLayer() {
  const reducedMotion = usePrefersReducedMotion();
  return (
    <div className="holiday-sider-layer" aria-hidden="true">
      {!reducedMotion && (
        <div className="holiday-snow">
          <Suspense fallback={null}>
            <Snowfall {...SNOW_PROPS} />
          </Suspense>
        </div>
      )}
      <div className="holiday-drift">
        <svg viewBox="0 0 230 56" preserveAspectRatio="none">
          <path d="M0 30 C40 18 70 34 115 26 S190 14 230 28 V56 H0Z" fill="#fff" opacity="0.07" />
          <path d="M0 40 C50 30 90 46 140 38 S200 32 230 40 V56 H0Z" fill="#fff" opacity="0.1" />
        </svg>
      </div>
    </div>
  );
}

// Wraps the logo image and puts a Santa hat on it when `on`.
export function HolidayLogo({ on, children }) {
  if (!on) return children;
  return (
    <span className="holiday-logo">
      {children}
      <svg className="holiday-hat" viewBox="0 0 64 56" aria-hidden="true">
        <path d="M8 44 C14 22 30 6 46 8 C54 9 58 18 56 26 C52 20 46 18 42 22 C38 30 40 38 40 44 Z" fill="#d62828" />
        <path d="M40 44 C40 36 38 28 44 22 C48 19 52 21 55 25" fill="none" stroke="#9e1b1b" strokeWidth="1.5" opacity="0.6" />
        <rect x="4" y="40" width="42" height="11" rx="5.5" fill="#fff" />
        <circle cx="56" cy="28" r="6.5" fill="#fff" />
      </svg>
    </span>
  );
}

const GARLAND_PATH = "M0 4 Q 14.4 12 28.75 4 T 57.5 4 T 86.25 4 T 115 4 T 143.75 4 T 172.5 4 T 201.25 4 T 230 4";
const ORNAMENT_COLORS = ["#d62828", "#ffd166", "#4cc9f0", "#ffd166"];

export function HolidayGarland() {
  return (
    <svg className="holiday-garland" viewBox="0 0 230 14" preserveAspectRatio="none" aria-hidden="true">
      <path d={GARLAND_PATH} stroke="#2f6b3a" strokeWidth="3.2" fill="none" strokeLinecap="round" />
      <path d={GARLAND_PATH} stroke="#4e9a5b" strokeWidth="1" strokeDasharray="1 3" fill="none" />
      {ORNAMENT_COLORS.concat(ORNAMENT_COLORS).map((c, i) => (
        <circle key={i} cx={14.4 + i * 28.75} cy="9" r="2.2" fill={c} />
      ))}
    </svg>
  );
}

// ── Parols ──────────────────────────────────────────────

// Classic five-point star parol with ribbon tails.
function StarParol({ height, fill, trim, accent }) {
  return (
    <svg width={(height * 30) / 46} height={height} viewBox="0 0 30 46">
      <g transform="translate(15 13)">
        <circle r="12" fill="#ffd166" opacity="0.22" />
        <polygon
          points="0,-12 3.5,-3.8 11.4,-3.7 5.2,1.5 7.4,9.7 0,5 -7.4,9.7 -5.2,1.5 -11.4,-3.7 -3.5,-3.8"
          fill={fill}
          stroke={trim}
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <polygon
          points="0,-6 1.7,-1.9 5.6,-1.8 2.6,0.8 3.7,4.8 0,2.5 -3.7,4.8 -2.6,0.8 -5.6,-1.8 -1.7,-1.9"
          fill={trim}
        />
        <circle r="1.5" fill={accent} />
      </g>
      <path d="M11 23 C9 29 12 33 9 42" stroke={accent} strokeWidth="1.6" fill="none" strokeLinecap="round" />
      <path d="M15 24 C15 30 17 34 15 44" stroke={trim} strokeWidth="1.6" fill="none" strokeLinecap="round" />
      <path d="M19 23 C21 29 18 33 21 42" stroke={fill} strokeWidth="1.6" fill="none" strokeLinecap="round" />
    </svg>
  );
}

const PAMPANGA_COLORS = ["#e63946", "#ffd166", "#2a9d8f", "#4cc9f0"];
const PAMPANGA_STAR = Array.from({ length: 16 }, (_, k) => {
  const a = (k * Math.PI) / 8 - Math.PI / 2;
  const r = k % 2 ? 2.6 : 6.4;
  return `${(20 + r * Math.cos(a)).toFixed(2)},${(20 + r * Math.sin(a)).toFixed(2)}`;
}).join(" ");

// Kaleidoscope wheel inspired by the San Fernando Giant Lantern Festival; the
// petals light up in turn.
function PampangaParol({ height }) {
  return (
    <svg width={(height * 40) / 50} height={height} viewBox="0 0 40 50">
      <circle cx="20" cy="20" r="19" fill="#ffd166" opacity="0.2" />
      {Array.from({ length: 12 }, (_, i) => (
        <ellipse
          key={i}
          className="holiday-chase"
          style={{ animationDelay: `-${(i * 0.2).toFixed(1)}s` }}
          cx="20"
          cy="7.5"
          rx="3.1"
          ry="6.2"
          fill={PAMPANGA_COLORS[i % 4]}
          transform={`rotate(${i * 30} 20 20)`}
        />
      ))}
      <circle cx="20" cy="20" r="8.6" fill="#16325c" stroke="#ffd166" strokeWidth="1.2" />
      <polygon points={PAMPANGA_STAR} fill="#ffd166" />
      <circle cx="20" cy="20" r="1.6" fill="#e63946" />
      <path d="M16 38 L15 48 M20 39 L20 50 M24 38 L25 48" stroke="#ffd166" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

// Round parol of pearly capiz-shell petals with a gold rim and a tassel.
function CapizParol({ height }) {
  return (
    <svg width={(height * 36) / 50} height={height} viewBox="0 0 36 50">
      <circle cx="18" cy="18" r="17" fill="#fff3d1" opacity="0.18" />
      {Array.from({ length: 8 }, (_, i) => (
        <ellipse
          key={i}
          cx="18"
          cy="9.5"
          rx="4.6"
          ry="8"
          fill="#fbf6ea"
          fillOpacity="0.93"
          stroke="#d4a73a"
          strokeWidth="0.9"
          transform={`rotate(${i * 45} 18 18)`}
        />
      ))}
      <circle cx="18" cy="18" r="5" fill="#ffd166" stroke="#d4a73a" strokeWidth="0.9" />
      <circle cx="18" cy="18" r="2" fill="#c8203a" />
      <line x1="18" y1="35" x2="18" y2="41" stroke="#d4a73a" strokeWidth="1" />
      <path d="M18 41 C15 44 16 48 18 49 C20 48 21 44 18 41Z" fill="#c8203a" />
    </svg>
  );
}

// Left to right. When the header is too narrow for all five, the middle ones
// are kept.
const PAROLS = [
  { key: "capiz-l", cord: 8, render: (h) => <CapizParol height={h} /> },
  { key: "star-red", cord: 18, render: (h) => <StarParol height={h} fill="#d62828" trim="#ffd166" accent="#2a9d8f" /> },
  { key: "pampanga", cord: 5, render: (h) => <PampangaParol height={h} /> },
  { key: "star-green", cord: 15, render: (h) => <StarParol height={h} fill="#2a9d8f" trim="#ffd166" accent="#d62828" /> },
  { key: "capiz-r", cord: 10, render: (h) => <CapizParol height={h} /> },
];
const SWAY_SECONDS = [3.6, 4.2, 3.9, 4.5, 3.4];
const SLOT_WIDTH = 56;

// Parols hanging from the top of the header, in its empty middle.
export function HeaderLanterns({ height = 64 }) {
  const ref = useRef(null);
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof ResizeObserver === "undefined") return undefined;
    const ro = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const count = Math.max(0, Math.min(PAROLS.length, Math.floor(width / SLOT_WIDTH)));
  const start = Math.floor((PAROLS.length - count) / 2);
  const shown = PAROLS.slice(start, start + count);
  const maxHeight = height - 12;

  return (
    <div ref={ref} className="holiday-lanterns" aria-hidden="true">
      {shown.map((p, i) => (
        <div
          key={p.key}
          className="holiday-lantern"
          style={{
            animationDuration: `${SWAY_SECONDS[start + i]}s`,
            animationDelay: `-${((start + i) * 0.7).toFixed(1)}s`,
          }}
        >
          <span className="holiday-lantern-cord" style={{ height: p.cord }} />
          <span className="holiday-lantern-glow" />
          {p.render(maxHeight - p.cord * 0.6)}
        </div>
      ))}
    </div>
  );
}

// ── Sign-in pages (AuthLayout) ──────────────────────────

const AUTH_SNOW_PROPS = { ...SNOW_PROPS, snowflakeCount: 90, radius: [0.8, 3] };

// Long cords from the top of the page, on both sides of the card. Narrower
// screens show fewer (see .auth-holiday-parols in holiday.css).
const AUTH_PAROLS_LEFT = [
  { key: "l-star", cord: 70, size: 54, sway: 4.1, render: (h) => <StarParol height={h} fill="#d62828" trim="#ffd166" accent="#2a9d8f" /> },
  { key: "l-capiz", cord: 28, size: 44, sway: 3.6, render: (h) => <CapizParol height={h} /> },
  { key: "l-pampanga", cord: 110, size: 60, sway: 4.6, render: (h) => <PampangaParol height={h} /> },
];
const AUTH_PAROLS_RIGHT = [
  { key: "r-pampanga", cord: 40, size: 58, sway: 4.4, render: (h) => <PampangaParol height={h} /> },
  { key: "r-capiz", cord: 96, size: 44, sway: 3.8, render: (h) => <CapizParol height={h} /> },
  { key: "r-star", cord: 56, size: 54, sway: 4.0, render: (h) => <StarParol height={h} fill="#2a9d8f" trim="#ffd166" accent="#d62828" /> },
];

function AuthParolRow({ side, parols }) {
  return (
    <div className={`auth-holiday-parols auth-holiday-parols-${side}`}>
      {parols.map((p, i) => (
        <div
          key={p.key}
          className="holiday-lantern auth-holiday-parol"
          style={{ animationDuration: `${p.sway}s`, animationDelay: `-${(i * 0.9).toFixed(1)}s`, "--cord": `${p.cord}px` }}
        >
          <span className="holiday-lantern-cord auth-holiday-cord" />
          <span className="holiday-lantern-glow" />
          {p.render(p.size)}
        </div>
      ))}
    </div>
  );
}

// Snow over the page background and parols hanging below the agency header.
// Render it in season only, as the first child of .auth-page.
// `snowColor`: the sign-in page is light in light mode, where white snow vanishes.
export function AuthHolidayDecor({ snowColor }) {
  const reducedMotion = usePrefersReducedMotion();
  return (
    <div className="auth-holiday" aria-hidden="true">
      {!reducedMotion && (
        <div className="auth-holiday-snow">
          <Suspense fallback={null}>
            <Snowfall {...AUTH_SNOW_PROPS} {...(snowColor ? { color: snowColor } : {})} />
          </Suspense>
        </div>
      )}
      <AuthParolRow side="left" parols={AUTH_PAROLS_LEFT} />
      <AuthParolRow side="right" parols={AUTH_PAROLS_RIGHT} />
    </div>
  );
}

// Garland along the top edge of the sign-in card. The card needs the
// `holiday-card` class (position: relative).
export function HolidayCardGarland() {
  return (
    <svg className="holiday-card-garland" viewBox="0 0 480 14" preserveAspectRatio="none" aria-hidden="true">
      <path d={CARD_GARLAND_PATH} stroke="#2f6b3a" strokeWidth="3.4" fill="none" strokeLinecap="round" />
      <path d={CARD_GARLAND_PATH} stroke="#4e9a5b" strokeWidth="1" strokeDasharray="1 3" fill="none" />
      {Array.from({ length: 16 }, (_, i) => (
        <circle key={i} cx={15 + i * 30} cy="9" r="2.4" fill={ORNAMENT_COLORS[i % 4]} />
      ))}
    </svg>
  );
}

const CARD_GARLAND_PATH =
  "M0 4 Q 15 12 30 4 " + Array.from({ length: 15 }, (_, i) => `T ${60 + i * 30} 4`).join(" ");
