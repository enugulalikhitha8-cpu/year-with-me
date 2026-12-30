import { Navbar } from '../common/Navbar.jsx';
import { Footer } from '../common/Footer.jsx';
import { StarSparkle, WaxSeal } from '../common/Decorations.jsx';

export function AuthLayout({ title, subtitle, children, footerSlot }) {
  return (
    <div className="min-h-[100dvh] flex flex-col relative overflow-x-clip">
      <img
        src="/images/floral-corner.jpg"
        alt=""
        aria-hidden="true"
        className="illustration-blend absolute top-0 left-0 w-52 sm:w-72 opacity-60 -z-0"
      />

      <Navbar />

      <main className="flex-1 flex items-center justify-center px-4 sm:px-6 py-10 sm:py-14 relative z-10">
        <div className="w-full max-w-4xl grid md:grid-cols-12 scrapbook-card overflow-hidden bg-[#FFFCFA]/95 shadow-[0_24px_60px_-24px_rgba(101,29,50,0.2)]">
          {/* Decorative Left Keepsake Side */}
          <aside
            className="hidden md:flex md:col-span-5 flex-col items-center justify-center p-8 text-center bg-gradient-to-b from-[#FBE5EA]/55 via-[#FFF8F5] to-[#F4C9D4]/30 border-r border-[#F4C9D4]/70 relative"
            aria-hidden="true"
          >
            <StarSparkle className="w-4 h-4 absolute top-8 right-8 animate-twinkle" color="#B77A8C" />
            <StarSparkle className="w-3.5 h-3.5 absolute bottom-12 left-8 animate-twinkle" color="#842D49" />
            <img
              src="/images/keepsake-envelope.jpg"
              alt=""
              className="illustration-blend w-56 h-auto mb-4"
            />
            <p className="font-script text-3xl text-[#651D32] leading-tight mb-2">
              Dear Future Me,
            </p>
            <p className="font-serif italic text-[1.05rem] text-[#842D49] leading-relaxed max-w-[230px]">
              &ldquo;May these pages hold every small victory, quiet lesson, and tender
              memory of your year.&rdquo;
            </p>
          </aside>

          {/* Form Column */}
          <section className="md:col-span-7 p-7 sm:p-10 relative">
            <div className="flex items-center justify-between gap-3 mb-2">
              <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-[#B77A8C]">
                <StarSparkle className="w-3.5 h-3.5" color="#B77A8C" />
                <span>Private Sanctuary</span>
              </div>
              <WaxSeal className="w-10 h-10 shrink-0" label="♡" />
            </div>

            <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#651D32] mb-1.5">
              {title}
            </h1>
            <p className="text-sm sm:text-base text-[#842D49] mb-7 font-serif italic">
              {subtitle}
            </p>

            {children}

            {footerSlot && (
              <div className="mt-7 pt-5 border-t border-[#F4C9D4]/75 text-center text-sm text-[#39232B]/80">
                {footerSlot}
              </div>
            )}
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
