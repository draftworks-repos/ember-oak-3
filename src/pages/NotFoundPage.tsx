import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

export function NotFoundPage() {
  return (
    <div className="bg-[#0D0B09] text-[#F4F0EA] min-h-[75vh] flex items-center justify-center px-5 pt-28 pb-20">
      <div className="max-w-lg text-center border border-[#F4F0EA]/12 bg-[#171411] px-8 py-14 sm:px-12">
        <p className="font-heading text-xs uppercase tracking-[0.16em] text-[#EBDCC0] tabular-nums">
          404
        </p>
        <h1 className="mt-3 font-heading text-3xl sm:text-4xl font-light text-[#F4F0EA]">
          Page Not Found
        </h1>
        <p className="mt-2 font-script text-[1.6rem] text-[#EBDCC0]">
          Let&apos;s bring you back to the table.
        </p>
        <p className="mt-4 text-sm text-[#A9A098] leading-relaxed">
          The page you requested does not exist or may have moved.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link
            to="/"
            className="inline-flex min-h-[46px] items-center justify-center bg-[#EBDCC0] px-6 font-heading text-xs font-semibold uppercase tracking-[0.06em] text-[#0D0B09] hover:bg-[#F4F0EA] transition-colors"
          >
            Back to Home
          </Link>
          <Link to="/menu" className="editorial-link text-xs">
            <span>Explore Menu</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
