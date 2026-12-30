import { FloralDivider } from './Decorations.jsx';

export function Footer() {
  return (
    <footer className="mt-auto pt-10 pb-10 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto text-center">
        <FloralDivider compact className="mb-5" />
        <p className="font-script text-2xl text-[#651D32] leading-none mb-2">
          A Year With Me
        </p>
        <p className="font-serif italic text-base text-[#B77A8C]">
          A little space to dream, grow, and remember. ♡
        </p>
        <p className="mt-3 text-xs text-[#B77A8C]/85 tracking-wide">
          Private &amp; encrypted keepsake journal &middot; Made with tenderness
        </p>
      </div>
    </footer>
  );
}
