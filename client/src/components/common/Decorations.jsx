export function FloralDivider({ className = '', compact = false }) {
  return (
    <div
      className={`flex items-center justify-center gap-3 select-none ${className}`}
      aria-hidden="true"
    >
      <span
        className={`h-px ${
          compact ? 'w-12 sm:w-16' : 'w-16 sm:w-28'
        } bg-gradient-to-r from-transparent via-[#B77A8C]/60 to-[#842D49]/65`}
      />
      <svg
        viewBox="0 0 64 24"
        className={compact ? 'w-12 h-5' : 'w-16 h-6'}
        fill="none"
      >
        {/* Left leaf */}
        <path
          d="M24 12C19 7 13 7 10 12c3 5 9 5 14 0z"
          fill="#F4C9D4"
          fillOpacity="0.65"
          stroke="#842D49"
          strokeWidth="1"
        />
        {/* Right leaf */}
        <path
          d="M40 12c5-5 11-5 14 0-3 5-9 5-14 0z"
          fill="#F4C9D4"
          fillOpacity="0.65"
          stroke="#842D49"
          strokeWidth="1"
        />
        {/* Center rosette / heart */}
        <circle cx="32" cy="12" r="5" fill="#FBE5EA" stroke="#651D32" strokeWidth="1.2" />
        <path
          d="M32 14.7s-2.7-1.7-2.7-3.4c0-1 .8-1.7 1.6-1.7.5 0 .9.3 1.1.7.2-.4.6-.7 1.1-.7.8 0 1.6.7 1.6 1.7 0 1.7-2.7 3.4-2.7 3.4z"
          fill="#651D32"
        />
        {/* Tiny sparkles */}
        <path d="M5 12l1-2 1 2 2 1-2 1-1 2-1-2-2-1 2-1z" fill="#B77A8C" />
        <path d="M59 12l1-2 1 2 2 1-2 1-1 2-1-2-2-1 2-1z" fill="#B77A8C" />
      </svg>
      <span
        className={`h-px ${
          compact ? 'w-12 sm:w-16' : 'w-16 sm:w-28'
        } bg-gradient-to-l from-transparent via-[#B77A8C]/60 to-[#842D49]/65`}
      />
    </div>
  );
}

export function RibbonBow({ className = 'w-12 h-7' }) {
  return (
    <svg viewBox="0 0 80 44" fill="none" className={className} aria-hidden="true">
      {/* Trailing tails */}
      <path
        d="M37 22C31 30 25 36 16 40l4-6-6-2c8-3 15-8 21-13"
        fill="#F4C9D4"
        fillOpacity="0.85"
        stroke="#842D49"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path
        d="M43 22c6 8 12 14 21 18l-4-6 6-2c-8-3-15-8-21-13"
        fill="#F4C9D4"
        fillOpacity="0.85"
        stroke="#842D49"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      {/* Left loop */}
      <path
        d="M36 19C26 9 12 9 11 19c-1 8 11 9 25 2"
        fill="#FBE5EA"
        stroke="#651D32"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      {/* Right loop */}
      <path
        d="M44 19c10-10 24-10 25 0 1 8-11 9-25 2"
        fill="#FBE5EA"
        stroke="#651D32"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      {/* Center knot */}
      <rect
        x="35"
        y="15"
        width="10"
        height="10"
        rx="4"
        fill="#842D49"
        stroke="#651D32"
        strokeWidth="1.2"
      />
    </svg>
  );
}

export function StarSparkle({ className = 'w-5 h-5', color = '#B77A8C' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M12 2c.6 5.2 4.8 9.4 10 10-5.2.6-9.4 4.8-10 10-.6-5.2-4.8-9.4-10-10 5.2-.6 9.4-4.8 10-10z"
        fill={color}
      />
    </svg>
  );
}

export function TinyHeart({ className = 'w-4 h-4', color = '#842D49' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M12 20.5s-8.5-5.3-8.5-11.2C3.5 5.9 6.1 3.7 8.9 3.7c1.6 0 2.6.8 3.1 1.7.5-.9 1.5-1.7 3.1-1.7 2.8 0 5.4 2.2 5.4 5.6 0 5.9-8.5 11.2-8.5 11.2z"
        fill={color}
      />
    </svg>
  );
}

export function WaxSeal({ className = 'w-12 h-12', label = '♡' }) {
  return (
    <div
      className={`inline-flex items-center justify-center rounded-full select-none shadow-md ${className}`}
      style={{
        background: 'radial-gradient(circle at 35% 30%, #9E3B59 0%, #842D49 48%, #651D32 100%)',
        border: '2px solid rgba(251, 229, 234, 0.35)',
        boxShadow: 'inset 0 2px 6px rgba(255, 248, 245, 0.25), 0 6px 16px -6px rgba(101, 29, 50, 0.45)',
      }}
      aria-hidden="true"
    >
      <span
        className="flex items-center justify-center rounded-full border border-[#FBE5EA]/35 w-[74%] h-[74%] text-[#FFF8F5] font-serif text-lg leading-none"
      >
        {label}
      </span>
    </div>
  );
}

export function DiaryLoader({ message = 'Opening your diary…' }) {
  return (
    <div
      className="min-h-[60dvh] flex flex-col items-center justify-center gap-4 px-6 text-center"
      role="status"
      aria-live="polite"
    >
      <div className="relative flex items-center justify-center w-16 h-16">
        <div className="absolute inset-0 rounded-full border-2 border-[#F4C9D4] border-t-[#651D32] animate-spin" />
        <TinyHeart className="w-6 h-6 animate-pulse" color="#842D49" />
      </div>
      <p className="font-serif italic text-xl text-[#842D49]">{message}</p>
    </div>
  );
}
