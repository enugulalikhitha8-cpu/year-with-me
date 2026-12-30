// Twelve bespoke delicate botanical & seasonal watercolor-line SVG illustrations
// crafted strictly in the A Year With Me burgundy & blush palette.

export function MonthIllustration({ month, className = 'w-20 h-20' }) {
  const m = Number(month);

  return (
    <svg
      viewBox="0 0 96 96"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {/* Soft blush watercolor halo behind each motif */}
      <circle cx="48" cy="48" r="34" fill="#FBE5EA" fillOpacity="0.88" />
      <circle cx="52" cy="44" r="24" fill="#F4C9D4" fillOpacity="0.32" />

      {/* January — Winter Camellia & Snowflake */}
      {m === 1 && (
        <g strokeLinecap="round" strokeLinejoin="round">
          <g stroke="#B77A8C" strokeWidth="1.2" opacity="0.85">
            <line x1="25" y1="22" x2="25" y2="34" />
            <line x1="19" y1="28" x2="31" y2="28" />
            <line x1="21" y1="24" x2="29" y2="32" />
            <line x1="29" y1="24" x2="21" y2="32" />
          </g>
          <path d="M70 24l1.5 3.5 3.5 1.5-3.5 1.5-1.5 3.5-1.5-3.5-3.5-1.5 3.5-1.5z" fill="#B77A8C" opacity="0.7" />
          {/* Leaves */}
          <path d="M40 58c-9 2-15 8-14 14 7 0 13-5 14-14z" fill="#F4C9D4" stroke="#842D49" strokeWidth="1.3" />
          <path d="M56 58c9 2 15 8 14 14-7 0-13-5-14-14z" fill="#F4C9D4" stroke="#842D49" strokeWidth="1.3" />
          {/* Camellia petals */}
          <circle cx="48" cy="44" r="14" fill="#FFF8F5" stroke="#842D49" strokeWidth="1.4" />
          <circle cx="48" cy="44" r="9.5" fill="#FBE5EA" stroke="#842D49" strokeWidth="1.2" />
          <circle cx="48" cy="44" r="5" fill="#842D49" stroke="#651D32" strokeWidth="1.2" />
          <circle cx="48" cy="44" r="1.8" fill="#FFF8F5" />
          {/* Stem */}
          <path d="M48 58v16" stroke="#651D32" strokeWidth="1.4" />
        </g>
      )}

      {/* February — Wax-Sealed Love Letter & Ribbon */}
      {m === 2 && (
        <g strokeLinecap="round" strokeLinejoin="round">
          <rect x="20" y="34" width="56" height="36" rx="6" fill="#FFF8F5" stroke="#842D49" strokeWidth="1.5" />
          <path d="M22 36l26 20 26-20" fill="#FBE5EA" stroke="#842D49" strokeWidth="1.4" />
          <path d="M22 68l18-15M74 68L56 53" stroke="#B77A8C" strokeWidth="1.1" />
          <circle cx="48" cy="54" r="8.5" fill="#651D32" stroke="#F4C9D4" strokeWidth="1.2" />
          <path d="M48 58s-4.2-2.6-4.2-5.2c0-1.6 1.2-2.7 2.5-2.7.8 0 1.3.5 1.7 1 .4-.5.9-1 1.7-1 1.3 0 2.5 1.1 2.5 2.7 0 2.6-4.2 5.2-4.2 5.2z" fill="#FBE5EA" />
          <path d="M36 24s-3.5-2.2-3.5-4.4c0-1.3 1-2.2 2.1-2.2.7 0 1.1.4 1.4.8.3-.4.7-.8 1.4-.8 1.1 0 2.1.9 2.1 2.2 0 2.2-3.5 4.4-3.5 4.4z" fill="#842D49" opacity="0.7" />
          <path d="M67 22l1.2 2.8 2.8 1.2-2.8 1.2-1.2 2.8-1.2-2.8-2.8-1.2 2.8-1.2z" fill="#B77A8C" />
        </g>
      )}

      {/* March — Blooming Sakura Branch */}
      {m === 3 && (
        <g strokeLinecap="round" strokeLinejoin="round">
          <path d="M18 68C32 54 48 44 78 28" stroke="#651D32" strokeWidth="1.8" />
          <path d="M42 49c-4-9-2-16 4-20" stroke="#651D32" strokeWidth="1.4" />
          {/* Blossom 1 */}
          <g transform="translate(46 28)">
            <circle cx="0" cy="-6" r="4.8" fill="#F4C9D4" stroke="#842D49" strokeWidth="1.1" />
            <circle cx="6" cy="-1.5" r="4.8" fill="#FFF8F5" stroke="#842D49" strokeWidth="1.1" />
            <circle cx="3.8" cy="5.2" r="4.8" fill="#FBE5EA" stroke="#842D49" strokeWidth="1.1" />
            <circle cx="-3.8" cy="5.2" r="4.8" fill="#FFF8F5" stroke="#842D49" strokeWidth="1.1" />
            <circle cx="-6" cy="-1.5" r="4.8" fill="#F4C9D4" stroke="#842D49" strokeWidth="1.1" />
            <circle cx="0" cy="0" r="2.8" fill="#842D49" />
          </g>
          {/* Blossom 2 */}
          <g transform="translate(66 39) scale(0.75)">
            <circle cx="0" cy="-6" r="4.8" fill="#FFF8F5" stroke="#842D49" strokeWidth="1.2" />
            <circle cx="6" cy="-1.5" r="4.8" fill="#F4C9D4" stroke="#842D49" strokeWidth="1.2" />
            <circle cx="3.8" cy="5.2" r="4.8" fill="#FFF8F5" stroke="#842D49" strokeWidth="1.2" />
            <circle cx="-3.8" cy="5.2" r="4.8" fill="#F4C9D4" stroke="#842D49" strokeWidth="1.2" />
            <circle cx="-6" cy="-1.5" r="4.8" fill="#FBE5EA" stroke="#842D49" strokeWidth="1.2" />
            <circle cx="0" cy="0" r="2.6" fill="#651D32" />
          </g>
          {/* Falling petals */}
          <ellipse cx="32" cy="40" rx="3.5" ry="2" transform="rotate(-30 32 40)" fill="#F4C9D4" />
          <ellipse cx="56" cy="64" rx="3.5" ry="2" transform="rotate(24 56 64)" fill="#F4C9D4" />
        </g>
      )}

      {/* April — Tulip & Soft Raindrop */}
      {m === 4 && (
        <g strokeLinecap="round" strokeLinejoin="round">
          {/* Raindrops */}
          <path d="M27 25c0 3-2.5 5.5-2.5 7.5a2.5 2.5 0 005 0c0-2-2.5-4.5-2.5-7.5z" fill="#F4C9D4" stroke="#B77A8C" strokeWidth="1" />
          <path d="M70 28c0 2.5-2 4.5-2 6a2 2 0 004 0c0-1.5-2-3.5-2-6z" fill="#F4C9D4" stroke="#B77A8C" strokeWidth="1" />
          {/* Stem & leaves */}
          <path d="M48 52v22" stroke="#651D32" strokeWidth="1.7" />
          <path d="M48 68c-12-2-18-10-16-20 8 4 14 10 16 20z" fill="#F4C9D4" stroke="#842D49" strokeWidth="1.3" />
          <path d="M48 64c12-2 18-10 16-20-8 4-14 10-16 20z" fill="#FBE5EA" stroke="#842D49" strokeWidth="1.3" />
          {/* Tulip cup */}
          <path d="M36 32c0 12 4 20 12 20s12-8 12-20l-6 5-6-10-6 10-6-5z" fill="#842D49" stroke="#651D32" strokeWidth="1.4" />
          <path d="M42 37l6-10 6 10c-2 8-4 14-6 15-2-1-4-7-6-15z" fill="#F4C9D4" fillOpacity="0.6" stroke="#651D32" strokeWidth="1.1" />
        </g>
      )}

      {/* May — Full Peony Bouquet */}
      {m === 5 && (
        <g strokeLinecap="round" strokeLinejoin="round">
          <path d="M38 56c-10 1-16 7-15 14 8 0 14-5 15-14z" fill="#F4C9D4" stroke="#842D49" strokeWidth="1.2" />
          <path d="M58 56c10 1 16 7 15 14-8 0-14-5-15-14z" fill="#F4C9D4" stroke="#842D49" strokeWidth="1.2" />
          <path d="M48 58v16" stroke="#651D32" strokeWidth="1.5" />
          {/* Outer ruffled peony petals */}
          <path d="M48 24c6-3 13 1 14 8 7 1 10 9 6 15 3 6-2 13-9 13-4 5-12 5-16 0-7 0-12-7-9-13-4-6-1-14 6-15 1-7 8-11 8-8z" fill="#FFF8F5" stroke="#842D49" strokeWidth="1.4" />
          <path d="M48 30c6-1 11 4 10 10 4 4 1 11-5 12-4 3-9 3-13 0-6-1-9-8-5-12-1-6 4-11 13-10z" fill="#F4C9D4" stroke="#842D49" strokeWidth="1.2" />
          <circle cx="48" cy="43" r="6" fill="#842D49" stroke="#651D32" strokeWidth="1.2" />
          <circle cx="46" cy="41.5" r="1.4" fill="#FFF8F5" />
          <circle cx="50" cy="42" r="1.2" fill="#FFF8F5" />
          <circle cx="48" cy="45" r="1.2" fill="#FFF8F5" />
        </g>
      )}

      {/* June — Sunburst & Daisy */}
      {m === 6 && (
        <g strokeLinecap="round" strokeLinejoin="round">
          <g stroke="#B77A8C" strokeWidth="1.4">
            <line x1="48" y1="18" x2="48" y2="25" />
            <line x1="48" y1="71" x2="48" y2="78" />
            <line x1="18" y1="48" x2="25" y2="48" />
            <line x1="71" y1="48" x2="78" y2="48" />
            <line x1="27" y1="27" x2="32" y2="32" />
            <line x1="64" y1="64" x2="69" y2="69" />
            <line x1="69" y1="27" x2="64" y2="32" />
            <line x1="32" y1="64" x2="27" y2="69" />
          </g>
          {/* Daisy petals */}
          {Array.from({ length: 8 }).map((_, i) => (
            <ellipse
              key={i}
              cx="48"
              cy="33"
              rx="4.8"
              ry="10.5"
              fill={i % 2 === 0 ? '#FFF8F5' : '#FBE5EA'}
              stroke="#842D49"
              strokeWidth="1.2"
              transform={`rotate(${i * 45} 48 48)`}
            />
          ))}
          <circle cx="48" cy="48" r="8" fill="#842D49" stroke="#651D32" strokeWidth="1.3" />
          <circle cx="48" cy="48" r="4" fill="#F4C9D4" />
        </g>
      )}

      {/* July — Seashell & Pearl Stars */}
      {m === 7 && (
        <g strokeLinecap="round" strokeLinejoin="round">
          <path
            d="M22 50c0-15 11.5-26 26-26s26 11 26 26c0 9-8 16-17 19l-2 5H41l-2-5c-9-3-17-10-17-19z"
            fill="#FFF8F5"
            stroke="#842D49"
            strokeWidth="1.5"
          />
          <path d="M48 69V25M48 69L35 28M48 69l13-41M48 69L25 40M48 69l23-29" stroke="#B77A8C" strokeWidth="1.2" />
          <path d="M38 69h20l-2 5H40l-2-5z" fill="#F4C9D4" stroke="#842D49" strokeWidth="1.3" />
          <circle cx="48" cy="60" r="5" fill="#FBE5EA" stroke="#651D32" strokeWidth="1.2" />
          <path d="M72 22l1.2 2.8 2.8 1.2-2.8 1.2-1.2 2.8-1.2-2.8-2.8-1.2 2.8-1.2z" fill="#842D49" opacity="0.7" />
        </g>
      )}

      {/* August — Crescent Moon & Lavender */}
      {m === 8 && (
        <g strokeLinecap="round" strokeLinejoin="round">
          <path
            d="M57 22a24 24 0 1020 35 19 19 0 11-20-35z"
            fill="#842D49"
            stroke="#651D32"
            strokeWidth="1.5"
          />
          <path d="M62 28l1.6 3.8 3.8 1.6-3.8 1.6-1.6 3.8-1.6-3.8-3.8-1.6 3.8-1.6z" fill="#F4C9D4" stroke="#842D49" strokeWidth="0.9" />
          <path d="M73 43l1 2.2 2.2 1-2.2 1-1 2.2-1-2.2-2.2-1 2.2-1z" fill="#B77A8C" />
          <circle cx="54" cy="43" r="1.8" fill="#B77A8C" />
          {/* Little lavender sprig */}
          <path d="M26 70c8-6 14-12 20-20" stroke="#651D32" strokeWidth="1.3" />
          <ellipse cx="42" cy="54" rx="2.5" ry="4" transform="rotate(-35 42 54)" fill="#F4C9D4" stroke="#842D49" strokeWidth="0.9" />
          <ellipse cx="36" cy="60" rx="2.5" ry="4" transform="rotate(-35 36 60)" fill="#FBE5EA" stroke="#842D49" strokeWidth="0.9" />
        </g>
      )}

      {/* September — Warm Teacup & Steam Heart */}
      {m === 9 && (
        <g strokeLinecap="round" strokeLinejoin="round">
          {/* Heart steam */}
          <path d="M48 34c-4-4-7-7-3-10 2-1.5 3 0 3 1.2 0-1.2 1-2.7 3-1.2 4 3 1 6-3 10z" fill="#F4C9D4" stroke="#842D49" strokeWidth="1" />
          {/* Handle */}
          <path d="M64 46c7 0 9 5 8 10-1 4-5 6-10 5" stroke="#842D49" strokeWidth="1.6" fill="none" />
          {/* Cup body */}
          <path d="M27 42h38v10c0 11-8.5 18-19 18S27 63 27 52V42z" fill="#FFF8F5" stroke="#842D49" strokeWidth="1.5" />
          <ellipse cx="46" cy="42" rx="19" ry="4" fill="#FBE5EA" stroke="#842D49" strokeWidth="1.3" />
          {/* Floral band */}
          <path d="M29 53c6 3 28 3 34 0" stroke="#B77A8C" strokeWidth="1.2" strokeDasharray="2 3" />
          {/* Saucer */}
          <ellipse cx="46" cy="72" rx="24" ry="4.5" fill="#F4C9D4" stroke="#651D32" strokeWidth="1.3" />
        </g>
      )}

      {/* October — Velvet Rose & Candle Glow */}
      {m === 10 && (
        <g strokeLinecap="round" strokeLinejoin="round">
          {/* Leaves */}
          <path d="M42 56c-10 2-16 7-15 14 7 0 14-5 15-14z" fill="#F4C9D4" stroke="#842D49" strokeWidth="1.3" />
          <path d="M54 56c10 2 16 7 15 14-7 0-14-5-15-14z" fill="#FBE5EA" stroke="#842D49" strokeWidth="1.3" />
          <path d="M48 55v20" stroke="#651D32" strokeWidth="1.6" />
          {/* Layered rosebud */}
          <path d="M35 38c0 10 5 18 13 18s13-8 13-18c0-9-5-15-13-15s-13 6-13 15z" fill="#651D32" stroke="#651D32" strokeWidth="1.3" />
          <path d="M39 38c0 7 4 13 9 13s9-6 9-13c0-6-4-10-9-10s-9 4-9 10z" fill="#842D49" stroke="#F4C9D4" strokeWidth="1" />
          <path d="M44 37c0-3 2-5 4-5s4 2 4 5c0 4-2 6-4 6s-4-2-4-6z" fill="#F4C9D4" stroke="#651D32" strokeWidth="0.9" />
          <path d="M46 37c1-1.5 3-1.5 4 0" stroke="#651D32" strokeWidth="1.1" />
          <path d="M24 27l1.2 2.8 2.8 1.2-2.8 1.2-1.2 2.8-1.2-2.8-2.8-1.2 2.8-1.2z" fill="#B77A8C" />
        </g>
      )}

      {/* November — Tied Wheat & Gratitude Ribbon */}
      {m === 11 && (
        <g strokeLinecap="round" strokeLinejoin="round">
          <path d="M36 72c6-18 10-34 12-50" stroke="#651D32" strokeWidth="1.4" />
          <path d="M60 72c-6-18-10-34-12-50" stroke="#651D32" strokeWidth="1.4" />
          <path d="M48 74V22" stroke="#651D32" strokeWidth="1.5" />
          {/* Wheat grains */}
          {[30, 38, 46].map((y, i) => (
            <g key={i}>
              <ellipse cx={48 - 4.5} cy={y} rx="4" ry="2.2" transform={`rotate(-35 43.5 ${y})`} fill="#F4C9D4" stroke="#842D49" strokeWidth="1" />
              <ellipse cx={48 + 4.5} cy={y} rx="4" ry="2.2" transform={`rotate(35 52.5 ${y})`} fill="#FBE5EA" stroke="#842D49" strokeWidth="1" />
            </g>
          ))}
          {/* Bow at waist */}
          <path d="M48 56c-7-6-13-4-12 2 1 5 7 3 12-2z" fill="#842D49" stroke="#651D32" strokeWidth="1.1" />
          <path d="M48 56c7-6 13-4 12 2-1 5-7 3-12-2z" fill="#842D49" stroke="#651D32" strokeWidth="1.1" />
          <circle cx="48" cy="56" r="3" fill="#FFF8F5" stroke="#651D32" strokeWidth="1.2" />
        </g>
      )}

      {/* December — Star & Holly Wreath */}
      {m === 12 && (
        <g strokeLinecap="round" strokeLinejoin="round">
          <circle cx="48" cy="50" r="21" stroke="#842D49" strokeWidth="1.5" strokeDasharray="5 3" fill="none" />
          {/* Holly leaves bottom */}
          <path d="M48 69c-8-1-14 3-16 8 7 1 13-2 16-8z" fill="#F4C9D4" stroke="#651D32" strokeWidth="1.2" />
          <path d="M48 69c8-1 14 3 16 8-7 1-13-2-16-8z" fill="#F4C9D4" stroke="#651D32" strokeWidth="1.2" />
          {/* Berries */}
          <circle cx="48" cy="68" r="3" fill="#651D32" />
          <circle cx="44" cy="71" r="2.6" fill="#842D49" />
          <circle cx="52" cy="71" r="2.6" fill="#842D49" />
          {/* Guiding star inside */}
          <path
            d="M48 34c1 8 6.5 13.5 14.5 14.5C54.5 49.5 49 55 48 63c-1-8-6.5-13.5-14.5-14.5C41.5 47.5 47 42 48 34z"
            fill="#842D49"
            stroke="#651D32"
            strokeWidth="1.3"
          />
          <circle cx="48" cy="48.5" r="2.6" fill="#FFF8F5" />
          <circle cx="48" cy="24" r="2.2" fill="#B77A8C" />
        </g>
      )}
    </svg>
  );
}
