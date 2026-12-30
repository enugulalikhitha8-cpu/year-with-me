import { Link } from 'react-router-dom';
import { MonthIllustration } from '../common/MonthIllustrations.jsx';
import { getMonthMeta, getMoodMeta } from '../../data/months.js';

export function MonthCard({ year, summary, isCurrentMonth = false }) {
  const meta = getMonthMeta(summary.month);
  const completed = summary.completedGoals ?? 0;
  const total = summary.totalGoals ?? 0;
  const pct = summary.completionPercentage ?? 0;
  const moodMeta = getMoodMeta(summary.moodSummary);

  const chapterLabel = String(summary.month).padStart(2, '0');

  return (
    <Link
      to={`/month/${year}/${summary.month}`}
      className="month-card-link group"
      aria-label={`Open ${meta.name} ${year}: ${completed} of ${total} goals completed, ${pct} percent`}
    >
      <article
        className={`month-card h-full bg-gradient-to-b ${meta.accentTint} ${
          isCurrentMonth ? 'ring-1 ring-[#842D49]/35 border-[#B77A8C]/75' : ''
        }`}
      >
        {/* Tiny bookmark ribbon on current month or 100% bloomed month */}
        {(isCurrentMonth || (total > 0 && pct === 100)) && (
          <span
            className="ribbon-tab"
            title={isCurrentMonth ? 'Current month' : 'All goals bloomed'}
            aria-hidden="true"
          />
        )}

        {/* Top row: Chapter number & tiny seasonal tag */}
        <div className="flex items-center justify-between gap-2 pr-7">
          <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#B77A8C]">
            No. {chapterLabel} &middot; {meta.season}
          </span>
          {moodMeta && (
            <span
              className="text-xs px-2 py-0.5 rounded-full bg-[#FBE5EA]/90 border border-[#F4C9D4] text-[#842D49]"
              title={`Mood: ${moodMeta.label}`}
            >
              {moodMeta.symbol}
            </span>
          )}
        </div>

        {/* Decorative seasonal illustration */}
        <div className="flex justify-center pt-1 pb-0.5">
          <MonthIllustration
            month={summary.month}
            className="month-illustration w-20 h-20 sm:w-[88px] sm:h-[88px]"
          />
        </div>

        {/* Month Name & poetic whisper */}
        <div className="text-center flex flex-col items-center justify-start gap-1">
          <h2 className="font-serif text-[1.8rem] font-semibold leading-tight text-[#651D32] group-hover:text-[#842D49] transition-colors">
            {meta.name}
          </h2>
          <p className="font-serif italic text-sm text-[#B77A8C] leading-snug">
            {summary.themeWord ? `“${summary.themeWord}”` : meta.tagline}
          </p>
        </div>

        {/* Goals Completed & Percentage Progress */}
        <footer className="mt-2 pt-3 border-t border-[#F4C9D4]/75">
          <div className="flex items-baseline justify-between gap-2 mb-2">
            <span className="text-xs font-medium text-[#39232B]/85">
              {total === 0 ? (
                '0 goals completed'
              ) : (
                <>
                  <strong className="font-semibold text-[#651D32]">{completed}</strong>
                  <span className="text-[#B77A8C]"> / {total} goals completed</span>
                </>
              )}
            </span>
            <span className="font-serif text-lg font-semibold text-[#651D32] leading-none">
              {pct}%
            </span>
          </div>

          <div
            className="w-full h-2 rounded-full bg-[#FBE5EA] border border-[#F4C9D4]/80 overflow-hidden"
            role="progressbar"
            aria-valuenow={pct}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label={`${meta.name} goal completion`}
          >
            <div
              className="h-full rounded-full transition-all duration-500 ease-out"
              style={{
                width: `${pct}%`,
                background: 'linear-gradient(90deg, #F4C9D4 0%, #842D49 65%, #651D32 100%)',
              }}
            />
          </div>

          <div className="mt-2.5 flex items-center justify-between text-[11px] text-[#B77A8C]">
            <span>
              {summary.entryCount > 0
                ? `${summary.entryCount} diary ${summary.entryCount === 1 ? 'note' : 'notes'}`
                : 'Open chapter'}
            </span>
            <span className="text-[#842D49] opacity-80 group-hover:translate-x-0.5 transition-transform">
              Write &rarr;
            </span>
          </div>
        </footer>
      </article>
    </Link>
  );
}
