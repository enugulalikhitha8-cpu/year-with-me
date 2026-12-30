import { useCallback, useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Download, Feather, Sparkles } from 'lucide-react';
import { useAuth } from '../../context/AuthContext.jsx';
import { api } from '../../api/client.js';
import { Navbar } from '../common/Navbar.jsx';
import { Footer } from '../common/Footer.jsx';
import { Toast } from '../common/Toast.jsx';
import {
  DiaryLoader,
  FloralDivider,
  RibbonBow,
  StarSparkle,
} from '../common/Decorations.jsx';
import { MonthCard } from './MonthCard.jsx';

export function YearDashboard() {
  const { user } = useAuth();
  const today = new Date();
  const currentYear = today.getFullYear();
  const currentMonth = today.getMonth() + 1;

  const [year, setYear] = useState(currentYear);
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [toast, setToast] = useState(null);

  const loadYear = useCallback(async (targetYear) => {
    setLoading(true);
    setError('');
    try {
      const result = await api.getYearSummary(targetYear);
      setData(result);
    } catch (err) {
      setError(err.message || 'Could not load your yearly journal right now.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadYear(year);
  }, [year, loadYear]);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    window.setTimeout(() => {
      setToast((prev) => (prev?.message === message ? null : prev));
    }, 3400);
  };

  const handleExport = () => {
    window.open(`/api/year/${year}/export`, '_blank', 'noopener,noreferrer');
    showToast(`Preparing your ${year} keepsake journal download.`);
  };

  const totals = data?.totals || {
    totalGoals: 0,
    completedGoals: 0,
    completionPercentage: 0,
    totalEntries: 0,
    activeMonths: 0,
  };

  return (
    <div className="min-h-[100dvh] flex flex-col relative overflow-x-clip">
      <img
        src="/images/floral-corner.jpg"
        alt=""
        aria-hidden="true"
        className="illustration-blend absolute top-0 left-0 w-48 sm:w-64 lg:w-80 opacity-50 -z-0"
      />
      <img
        src="/images/floral-corner.jpg"
        alt=""
        aria-hidden="true"
        className="illustration-blend absolute top-0 right-0 w-40 sm:w-56 lg:w-72 opacity-40 -scale-x-100 -z-0 hidden sm:block"
      />

      <Navbar />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 pb-12 relative z-10">
        {/* Personalized Greeting Header */}
        <header className="text-center max-w-2xl mx-auto mb-10 animate-fade-up">
          <RibbonBow className="w-14 h-8 mx-auto mb-3" />

          <h1 className="font-serif text-[clamp(2.4rem,5.5vw,3.6rem)] font-semibold leading-tight text-[#651D32] mb-2">
            Hello, <span className="font-script font-normal text-[1.16em] text-[#842D49]">{user?.name}</span>{' '}
            <span aria-hidden="true" className="text-[#842D49]">♡</span>
          </h1>

          <p className="font-serif italic text-xl sm:text-2xl text-[#842D49] mb-6">
            Let&rsquo;s make this year a beautiful one.
          </p>

          {/* Year Switcher & Export Keepsake */}
          <div className="flex flex-wrap items-center justify-center gap-3">
            <div
              className="inline-flex items-center gap-2 px-2 py-1.5 rounded-full bg-[#FFFCFA]/95 border border-[#F4C9D4] shadow-sm"
              role="group"
              aria-label="Select journal year"
            >
              <button
                type="button"
                onClick={() => setYear((y) => Math.max(2000, y - 1))}
                aria-label="Previous year"
                className="w-9 h-9 rounded-full flex items-center justify-center text-[#651D32] hover:bg-[#FBE5EA] transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="font-serif text-2xl font-semibold text-[#651D32] px-3 tabular-nums">
                {year}
              </span>
              <button
                type="button"
                onClick={() => setYear((y) => Math.min(2100, y + 1))}
                aria-label="Next year"
                className="w-9 h-9 rounded-full flex items-center justify-center text-[#651D32] hover:bg-[#FBE5EA] transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <button
              type="button"
              onClick={handleExport}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-sm font-medium text-[#842D49] bg-[#FFFCFA]/90 border border-[#F4C9D4] hover:bg-[#FBE5EA] hover:border-[#B77A8C] transition-all cursor-pointer min-h-[44px]"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              <span>Export {year} keepsake</span>
            </button>
          </div>
        </header>

        {/* Soft Keepsake Ribbon Summary */}
        <section
          aria-label="Year overview"
          className="scrapbook-card px-6 py-5 mb-10 bg-gradient-to-r from-[#FFFCFA]/95 via-[#FBE5EA]/55 to-[#FFFCFA]/95 animate-fade-up"
        >
          <div className="flex flex-col sm:flex-row items-center justify-around gap-5 sm:gap-4 text-center">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#FBE5EA] border border-[#F4C9D4] flex items-center justify-center shrink-0">
                <Sparkles className="w-4 h-4 text-[#651D32]" aria-hidden="true" />
              </div>
              <div className="text-left">
                <p className="font-serif text-2xl font-semibold text-[#651D32] leading-none">
                  {totals.completedGoals}{' '}
                  <span className="text-base font-normal text-[#B77A8C]">
                    of {totals.totalGoals}
                  </span>
                </p>
                <p className="text-xs text-[#842D49] mt-0.5">Goals blossomed</p>
              </div>
            </div>

            <span className="hidden sm:block h-8 w-px bg-[#F4C9D4]" aria-hidden="true" />

            <div className="flex items-center gap-3">
              <div
                className="w-11 h-11 rounded-full flex items-center justify-center text-xs font-semibold text-[#651D32] shrink-0"
                style={{
                  background: `conic-gradient(#651D32 ${totals.completionPercentage * 3.6}deg, #FBE5EA 0deg)`,
                }}
              >
                <span className="w-8 h-8 rounded-full bg-[#FFFCFA] flex items-center justify-center font-serif text-sm">
                  {totals.completionPercentage}%
                </span>
              </div>
              <div className="text-left">
                <p className="font-serif text-xl font-semibold text-[#651D32] leading-none">
                  Yearly Harmony
                </p>
                <p className="text-xs text-[#842D49] mt-0.5">Overall completion</p>
              </div>
            </div>

            <span className="hidden sm:block h-8 w-px bg-[#F4C9D4]" aria-hidden="true" />

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#FBE5EA] border border-[#F4C9D4] flex items-center justify-center shrink-0">
                <Feather className="w-4 h-4 text-[#651D32]" aria-hidden="true" />
              </div>
              <div className="text-left">
                <p className="font-serif text-2xl font-semibold text-[#651D32] leading-none">
                  {totals.totalEntries}
                </p>
                <p className="text-xs text-[#842D49] mt-0.5">
                  Diary {totals.totalEntries === 1 ? 'entry' : 'entries'} saved
                </p>
              </div>
            </div>
          </div>
        </section>

        <FloralDivider compact className="mb-8" />

        {/* Twelve Months Grid */}
        {loading ? (
          <DiaryLoader message={`Gathering your ${year} chapters…`} />
        ) : error ? (
          <div className="scrapbook-card p-8 text-center max-w-md mx-auto">
            <p className="font-serif text-2xl text-[#651D32] mb-2">Oops, a little snag</p>
            <p className="text-sm text-[#842D49] mb-5">{error}</p>
            <button type="button" onClick={() => loadYear(year)} className="btn-burgundy">
              Try again
            </button>
          </div>
        ) : (
          <section aria-label={`${year} monthly chapters`}>
            <div className="flex items-center justify-center gap-2 mb-6 text-xs font-medium uppercase tracking-[0.18em] text-[#B77A8C]">
              <StarSparkle className="w-3.5 h-3.5" color="#B77A8C" />
              <span>Choose a month to open its pages</span>
              <StarSparkle className="w-3.5 h-3.5" color="#B77A8C" />
            </div>

            <div className="months-grid">
              {data.months.map((summary) => (
                <MonthCard
                  key={summary.month}
                  year={year}
                  summary={summary}
                  isCurrentMonth={year === currentYear && summary.month === currentMonth}
                />
              ))}
            </div>
          </section>
        )}
      </main>

      <Footer />
      <Toast toast={toast} onDismiss={() => setToast(null)} />
    </div>
  );
}
