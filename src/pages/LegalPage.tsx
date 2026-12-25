import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { LEGAL_CONTENT } from '../data/catalog';

interface LegalPageProps {
  docKey: 'privacy' | 'terms' | 'refund-delivery';
}

export function LegalPage({ docKey }: LegalPageProps) {
  const doc = LEGAL_CONTENT[docKey];

  return (
    <div className="bg-[#0D0B09] text-[#F4F0EA] min-h-screen pt-28 sm:pt-32 pb-20">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <Link
          to="/"
          className="inline-flex min-h-[44px] items-center gap-2 font-heading text-xs uppercase tracking-[0.08em] text-[#A9A098] hover:text-[#EBDCC0] transition-colors"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Home</span>
        </Link>

        <header className="mt-6 border-b border-[#F4F0EA]/15 pb-8">
          <h1 className="font-heading text-[clamp(2rem,4vw,3rem)] font-light text-[#F4F0EA]">
            {doc.title}
          </h1>
          <p className="mt-2 font-script text-[1.6rem] text-[#EBDCC0]">
            {doc.scriptSubline}
          </p>
          <p className="mt-4 text-xs text-[#A9A098]">{doc.updated}</p>
        </header>

        <p className="mt-8 text-sm sm:text-base leading-[1.75] text-[#F4F0EA]/90">
          {doc.intro}
        </p>

        <div className="mt-10 space-y-10">
          {doc.sections.map((sec, idx) => (
            <section key={sec.heading} className="border-t border-[#F4F0EA]/10 pt-6">
              <h2 className="font-heading text-lg font-medium text-[#F4F0EA]">
                {String(idx + 1).padStart(2, '0')}. {sec.heading}
              </h2>
              <div className="mt-3 space-y-3 text-sm sm:text-[0.9375rem] leading-[1.75] text-[#A9A098]">
                {sec.body.map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </div>
            </section>
          ))}
        </div>

        <nav
          aria-label="Other policy pages"
          className="mt-14 border-t border-[#F4F0EA]/15 pt-8 flex flex-wrap gap-6 text-xs font-heading uppercase tracking-[0.06em]"
        >
          <Link
            to="/privacy"
            className={
              docKey === 'privacy'
                ? 'text-[#EBDCC0] underline underline-offset-4'
                : 'text-[#A9A098] hover:text-[#F4F0EA]'
            }
          >
            Privacy Policy
          </Link>
          <Link
            to="/terms"
            className={
              docKey === 'terms'
                ? 'text-[#EBDCC0] underline underline-offset-4'
                : 'text-[#A9A098] hover:text-[#F4F0EA]'
            }
          >
            Terms &amp; Conditions
          </Link>
          <Link
            to="/refund-delivery"
            className={
              docKey === 'refund-delivery'
                ? 'text-[#EBDCC0] underline underline-offset-4'
                : 'text-[#A9A098] hover:text-[#F4F0EA]'
            }
          >
            Refund &amp; Delivery
          </Link>
        </nav>
      </div>
    </div>
  );
}
