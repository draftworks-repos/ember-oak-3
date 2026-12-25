import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaWhatsapp } from 'react-icons/fa';
import { AssetImage } from './AssetImage';
import { buildMailtoUrl, buildWhatsAppUrl, SITE_CONFIG } from '../data/config';
import { isValidEmail } from '../utils/validation';

export function Footer() {
  const [email, setEmail] = useState('');
  const [feedback, setFeedback] = useState<{ type: 'error' | 'info'; text: string } | null>(null);

  const handleNewsletterSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!isValidEmail(trimmed)) {
      setFeedback({ type: 'error', text: 'Enter a valid email address to continue.' });
      return;
    }
    const mailto = buildMailtoUrl(
      `Newsletter updates request — ${SITE_CONFIG.brand}`,
      `Hello ${SITE_CONFIG.brand},\n\nPlease share new dishes, offers, and events with my email: ${trimmed}\n`
    );
    setFeedback({
      type: 'info',
      text: `Opening your email app to send this request to ${SITE_CONFIG.email}.`,
    });
    window.location.href = mailto;
    setEmail('');
  };

  const socialItems = [
    {
      label: `${SITE_CONFIG.brand} on WhatsApp`,
      href: buildWhatsAppUrl(`Hello ${SITE_CONFIG.brand}, I have a question!`),
      icon: FaWhatsapp,
    },
    {
      label: `${SITE_CONFIG.brand} on LinkedIn`,
      href: SITE_CONFIG.socials.linkedin,
      icon: FaLinkedinIn,
    },
    {
      label: `${SITE_CONFIG.brand} on Instagram`,
      href: SITE_CONFIG.socials.instagram,
      icon: FaInstagram,
    },
    {
      label: `${SITE_CONFIG.brand} on Facebook`,
      href: SITE_CONFIG.socials.facebook,
      icon: FaFacebookF,
    },
  ];

  return (
    <footer className="relative bg-[#F4F0EA] text-[#0D0B09] overflow-x-clip">
      {/* Top atmospheric interior image backdrop */}
      <div className="relative h-56 sm:h-72 lg:h-80 w-full overflow-hidden bg-[#0D0B09]">
        <AssetImage
          name="footer_interior"
          alt="Warm evening lighting inside Ember & Oak dining room"
          className="h-full w-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#0D0B09]/55 via-[#0D0B09]/30 to-[#0D0B09]/70"
        />
      </div>

      {/* Overlapping off-white footer card */}
      <div className="relative z-10 mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-12 -mt-20 sm:-mt-28">
        <div className="bg-[#F4F0EA] px-6 py-10 sm:px-10 sm:py-12 lg:px-14 lg:py-14 border border-[#0D0B09]/10 shadow-sm">
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
            {/* Brand summary + socials */}
            <div className="lg:col-span-3 flex flex-col justify-between gap-6">
              <p className="text-sm leading-relaxed text-[#0D0B09]/80 max-w-xs">
                {SITE_CONFIG.brand} is simply dedicated to serving bold, memorable
                meals crafted with passion.
              </p>
              <div className="flex items-center gap-3">
                {socialItems.map(({ label, href, icon: Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#0D0B09]/30 text-[#0D0B09] hover:bg-[#0D0B09] hover:text-[#F4F0EA] transition-colors"
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div className="lg:col-span-2">
              <h3 className="font-heading text-sm font-semibold text-[#0D0B09] mb-4">
                Quick Links
              </h3>
              <ul className="space-y-1.5 text-sm text-[#0D0B09]/80">
                {[
                  { label: 'Home', to: '/' },
                  { label: 'Menu', to: '/menu' },
                  { label: 'About Us', to: '/about' },
                  { label: 'Recipes', to: '/recipes' },
                  { label: 'Gallery', to: '/gallery' },
                  { label: 'Contact', to: '/contact' },
                ].map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="inline-flex min-h-[32px] items-center hover:text-[#0D0B09] hover:underline underline-offset-4 transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Support */}
            <div className="lg:col-span-3">
              <h3 className="font-heading text-sm font-semibold text-[#0D0B09] mb-4">
                Support
              </h3>
              <ul className="space-y-1.5 text-sm text-[#0D0B09]/80">
                {[
                  { label: 'Book a Table', to: '/book' },
                  { label: 'Privacy Policy', to: '/privacy' },
                  { label: 'Terms & Conditions', to: '/terms' },
                  { label: 'Refund & Delivery', to: '/refund-delivery' },
                ].map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="inline-flex min-h-[32px] items-center hover:text-[#0D0B09] hover:underline underline-offset-4 transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Newsletter (opens mailto honestly) */}
            <div className="lg:col-span-4">
              <h3 className="font-heading text-sm font-semibold text-[#0D0B09] mb-3">
                Stay Connected With {SITE_CONFIG.brand}
              </h3>
              <p className="text-sm text-[#0D0B09]/75 leading-relaxed mb-4">
                Request news on seasonal dishes, offers, and evenings via your email app.
              </p>
              <form onSubmit={handleNewsletterSubmit} noValidate>
                <div className="flex items-center rounded-full border border-[#0D0B09]/35 bg-transparent px-4 py-1 focus-within:border-[#0D0B09]">
                  <label htmlFor="footer-email" className="sr-only">
                    Your email address
                  </label>
                  <input
                    id="footer-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (feedback) setFeedback(null);
                    }}
                    placeholder="youremail@gmail.com"
                    className="min-w-0 flex-1 bg-transparent py-2.5 text-sm text-[#0D0B09] placeholder:text-[#0D0B09]/50 focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="ml-2 inline-flex min-h-[40px] shrink-0 items-center gap-1 border-b border-[#0D0B09] px-1 font-heading text-xs font-medium text-[#0D0B09] hover:opacity-75 transition-opacity whitespace-nowrap"
                  >
                    <span>Submit</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
                {feedback && (
                  <p
                    role="status"
                    className={`mt-2 text-xs leading-snug ${
                      feedback.type === 'error' ? 'text-red-700' : 'text-[#0D0B09]/75'
                    }`}
                  >
                    {feedback.text}
                  </p>
                )}
              </form>
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-3 border-t border-[#0D0B09]/12 pt-6 text-xs text-[#0D0B09]/75 sm:flex-row sm:items-center sm:justify-between">
            <p>
              © {SITE_CONFIG.copyrightYear}{' '}
              <strong className="font-semibold text-[#0D0B09]">{SITE_CONFIG.brand}.</strong>{' '}
              All Rights Reserved.
            </p>
            <a
              href={buildMailtoUrl(`Inquiry for ${SITE_CONFIG.brand}`)}
              className="inline-flex min-h-[32px] items-center hover:text-[#0D0B09] hover:underline underline-offset-4"
            >
              {SITE_CONFIG.email}
            </a>
          </div>
        </div>
      </div>

      {/* Giant cropped serif wordmark at bottom */}
      <div className="mt-6 sm:mt-8 w-full overflow-hidden select-none text-center">
        <p
          aria-hidden="true"
          className="font-wordmark text-[clamp(2.5rem,11.4vw,10.5rem)] font-normal leading-[0.8] tracking-[0.02em] text-[#0D0B09] whitespace-nowrap -mb-[0.08em]"
        >
          {SITE_CONFIG.brandUpper}
        </p>
      </div>
      <div className="h-4 sm:h-3 bg-[#F4F0EA]" aria-hidden="true" />
    </footer>
  );
}
