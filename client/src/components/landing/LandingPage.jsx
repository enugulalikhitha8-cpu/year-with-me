import { Link } from 'react-router-dom';
import { Sparkles, Feather, Heart, Lock, ArrowRight } from 'lucide-react';
import { useAuth } from '../../context/AuthContext.jsx';
import { Navbar } from '../common/Navbar.jsx';
import { Footer } from '../common/Footer.jsx';
import { FloralDivider, RibbonBow, StarSparkle, TinyHeart, WaxSeal } from '../common/Decorations.jsx';
import { MonthIllustration } from '../common/MonthIllustrations.jsx';
import { MONTHS } from '../../data/months.js';

export function LandingPage() {
  const { isAuthenticated, user } = useAuth();

  return (
    <div className="min-h-[100dvh] flex flex-col relative overflow-x-clip">
      {/* Subtle botanical corner sprays */}
      <img
        src="/images/floral-corner.jpg"
        alt=""
        aria-hidden="true"
        className="illustration-blend absolute top-0 left-0 w-56 sm:w-80 lg:w-96 opacity-70 -z-0"
      />
      <img
        src="/images/floral-corner.jpg"
        alt=""
        aria-hidden="true"
        className="illustration-blend absolute top-24 right-0 w-44 sm:w-64 lg:w-72 opacity-45 -scale-x-100 -z-0 hidden sm:block"
      />

      <Navbar variant="landing" />

      <main className="flex-1 relative z-10">
        {/* Hero Section */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16 lg:pt-20 pb-16 lg:pb-24">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            {/* Editorial Copy Column */}
            <div className="lg:col-span-6 text-center lg:text-left animate-fade-up">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FBE5EA]/90 border border-[#F4C9D4] text-[#842D49] text-xs font-medium tracking-[0.14em] uppercase mb-6 shadow-sm">
                <StarSparkle className="w-3.5 h-3.5" color="#842D49" />
                <span>Your Private Yearly Diary</span>
                <StarSparkle className="w-3.5 h-3.5" color="#842D49" />
              </div>

              <h1 className="font-script text-[clamp(3.6rem,8.5vw,5.8rem)] leading-[1.06] text-[#651D32] drop-shadow-[0_2px_10px_rgba(244,201,212,0.55)] mb-3">
                A Year With Me
              </h1>

              <p className="font-serif italic text-[clamp(1.45rem,3vw,2.05rem)] leading-snug text-[#842D49] mb-6">
                &ldquo;A little space to dream, grow, and remember.&rdquo;
              </p>

              <p className="text-base sm:text-[1.06rem] leading-relaxed text-[#39232B]/88 max-w-xl mx-auto lg:mx-0 mb-8">
                Gather your softest goals, honest feelings, cherished memories, and quiet
                milestones across all twelve months. Designed like a treasured pink
                scrapbook and personal journal—yours alone, kept safe for the entire year.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                {isAuthenticated ? (
                  <Link to="/dashboard" className="btn-burgundy w-full sm:w-auto px-8">
                    <span>Open {user?.name?.split(' ')[0]}&rsquo;s Diary</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                ) : (
                  <>
                    <Link to="/register" className="btn-burgundy w-full sm:w-auto px-8">
                      <TinyHeart className="w-4 h-4" color="#FBE5EA" />
                      <span>Create Your Account</span>
                    </Link>
                    <Link to="/login" className="btn-blush w-full sm:w-auto px-8">
                      <span>Login</span>
                    </Link>
                  </>
                )}
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-2 text-sm text-[#842D49]">
                <span className="inline-flex items-center gap-1.5">
                  <Lock className="w-3.5 h-3.5 text-[#B77A8C]" aria-hidden="true" />
                  Private &amp; encrypted account
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Heart className="w-3.5 h-3.5 text-[#B77A8C]" aria-hidden="true" />
                  All 12 monthly chapters
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-[#B77A8C]" aria-hidden="true" />
                  Save goals &amp; reflections
                </span>
              </div>
            </div>

            {/* Hero Watercolor Illustration Column */}
            <div className="lg:col-span-6 relative flex justify-center items-center animate-fade-up">
              {/* Decorative floating sparkles */}
              <StarSparkle
                className="w-6 h-6 absolute top-4 left-6 sm:left-12 animate-twinkle"
                color="#B77A8C"
              />
              <StarSparkle
                className="w-4 h-4 absolute bottom-10 right-6 sm:right-14 animate-twinkle"
                color="#842D49"
              />

              <div className="relative w-full max-w-[540px]">
                <div
                  className="absolute inset-8 rounded-full blur-3xl bg-[#F4C9D4]/45 -z-10"
                  aria-hidden="true"
                />
                <img
                  src="/images/diary-hero.jpg"
                  alt="An open vintage linen diary tied with a burgundy silk ribbon, surrounded by blush peonies, deep burgundy roses, a fountain pen, and tiny stars"
                  className="illustration-blend w-full h-auto animate-float-slow"
                />

                {/* Poetic floating keepsake stamp */}
                <div
                  className="hidden sm:flex items-center gap-3 absolute -bottom-2 left-6 bg-[#FFFCFA]/92 backdrop-blur-sm border border-[#F4C9D4] rounded-2xl px-4 py-2.5 shadow-[0_12px_28px_-14px_rgba(101,29,50,0.28)]"
                  aria-hidden="true"
                >
                  <WaxSeal className="w-9 h-9" label="♡" />
                  <div>
                    <p className="font-serif italic text-sm text-[#651D32] leading-tight">
                      Chapter I – XII
                    </p>
                    <p className="text-[11px] text-[#B77A8C] tracking-wide">
                      One gentle page at a time
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <FloralDivider className="max-w-xl mx-auto px-6" />

        {/* Cozy Purpose / Scrapbook Features Section */}
        <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <RibbonBow className="w-14 h-8 mx-auto mb-3" />
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#651D32] mb-3">
              Made for quiet mornings &amp; late-night thoughts
            </h2>
            <p className="text-[#39232B]/80 text-base leading-relaxed">
              No cluttered checklists or loud notifications—just warm paper, tender
              prompts, and space to trace the story of who you are becoming this year.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 sm:gap-7">
            <article className="scrapbook-card scrapbook-card-hover stitched-border p-7 text-center">
              <div className="w-12 h-12 rounded-full bg-[#FBE5EA] border border-[#F4C9D4] flex items-center justify-center mx-auto mb-5">
                <Sparkles className="w-5 h-5 text-[#651D32]" aria-hidden="true" />
              </div>
              <h3 className="font-serif text-2xl font-semibold text-[#651D32] mb-2">
                Gentle Monthly Goals
              </h3>
              <p className="text-sm leading-relaxed text-[#39232B]/82">
                Set heartfelt intentions for every month and watch your completion
                percentage bloom softly as you honor your promises to yourself.
              </p>
            </article>

            <article className="scrapbook-card scrapbook-card-hover stitched-border p-7 text-center">
              <div className="w-12 h-12 rounded-full bg-[#FBE5EA] border border-[#F4C9D4] flex items-center justify-center mx-auto mb-5">
                <Feather className="w-5 h-5 text-[#651D32]" aria-hidden="true" />
              </div>
              <h3 className="font-serif text-2xl font-semibold text-[#651D32] mb-2">
                Personal Diary Pages
              </h3>
              <p className="text-sm leading-relaxed text-[#39232B]/82">
                Write freely on warm lined diary paper. Record your moods, little
                joys, gratitude notes, and achievements worth remembering forever.
              </p>
            </article>

            <article className="scrapbook-card scrapbook-card-hover stitched-border p-7 text-center">
              <div className="w-12 h-12 rounded-full bg-[#FBE5EA] border border-[#F4C9D4] flex items-center justify-center mx-auto mb-5">
                <Lock className="w-5 h-5 text-[#651D32]" aria-hidden="true" />
              </div>
              <h3 className="font-serif text-2xl font-semibold text-[#651D32] mb-2">
                Private &amp; Truly Yours
              </h3>
              <p className="text-sm leading-relaxed text-[#39232B]/82">
                Every account is protected with hashed passwords and secure HTTP-only
                sessions, so your yearly journal stays safe, intimate, and accessible
                whenever you return.
              </p>
            </article>
          </div>
        </section>

        {/* Twelve Months Keepsake Preview Strip */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="scrapbook-card p-7 sm:p-10 text-center bg-gradient-to-b from-[#FFFCFA]/95 to-[#FBE5EA]/45">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#B77A8C] mb-2">
              Twelve Seasonal Chapters
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#651D32] mb-8">
              Every month holds its own bloom
            </h2>

            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-y-6 gap-x-3 mb-9">
              {MONTHS.map((m) => (
                <div key={m.number} className="flex flex-col items-center gap-1.5 group">
                  <MonthIllustration
                    month={m.number}
                    className="w-14 h-14 sm:w-16 sm:h-16 transition-transform duration-300 group-hover:scale-110"
                  />
                  <span className="font-serif text-base text-[#651D32] font-medium">
                    {m.short}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to={isAuthenticated ? '/dashboard' : '/register'} className="btn-burgundy px-8">
                <TinyHeart className="w-4 h-4" color="#FBE5EA" />
                <span>{isAuthenticated ? 'Go to My Dashboard' : 'Begin Your Year'}</span>
              </Link>
              {!isAuthenticated && (
                <Link to="/login" className="btn-blush px-7">
                  <span>I already have a diary</span>
                </Link>
              )}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
