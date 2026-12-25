import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { PageBanner } from '../components/PageBanner';
import { Reveal } from '../components/Reveal';
import {
  buildMailtoUrl,
  buildTelUrl,
  buildWhatsAppUrl,
  hasRealMapLink,
  SITE_CONFIG,
} from '../data/config';
import {
  validateContactForm,
  type ContactFormValues,
  type FieldErrors,
} from '../utils/validation';

const INITIAL_VALUES: ContactFormValues = {
  name: '',
  email: '',
  phone: '',
  message: '',
};

export function ContactPage() {
  const [values, setValues] = useState<ContactFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FieldErrors<ContactFormValues>>({});
  const [submittedMailto, setSubmittedMailto] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nextErrors = validateContactForm(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setSubmittedMailto(null);
      return;
    }

    const bodyLines = [
      `Name: ${values.name.trim()}`,
      `Email: ${values.email.trim()}`,
      values.phone.trim() ? `Phone: ${values.phone.trim()}` : '',
      '',
      values.message.trim(),
    ].filter(Boolean);

    const mailto = buildMailtoUrl(
      `Contact inquiry from ${values.name.trim()} — ${SITE_CONFIG.brand}`,
      bodyLines.join('\n')
    );
    setSubmittedMailto(mailto);
    window.location.href = mailto;
  };

  const mapReady = hasRealMapLink();

  return (
    <div className="bg-[#0D0B09] text-[#F4F0EA] min-h-screen">
      <PageBanner
        asset="banner_contact"
        alt="Warm tables ready for guests at Ember & Oak"
        title="Contact Us"
        scriptSubline="We Would Love to Welcome You."
        description="Questions about seating, takeaway orders, private dinners, or dietary requests? Reach our team directly."
      />

      <section className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12 py-14 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Contact Details */}
          <Reveal className="lg:col-span-5 space-y-10">
            <div>
              <h2 className="font-heading text-2xl font-light text-[#F4F0EA]">
                Visit or Reach Out
              </h2>
              <div className="mt-6 divide-y divide-[#F4F0EA]/12 border-t border-b border-[#F4F0EA]/12">
                <div className="py-5 flex items-start gap-4">
                  <MapPin className="mt-0.5 h-5 w-5 text-[#EBDCC0] shrink-0" aria-hidden="true" />
                  <div>
                    <h3 className="font-heading text-xs uppercase tracking-[0.08em] text-[#A9A098]">
                      Address
                    </h3>
                    <p className="mt-1 text-sm text-[#F4F0EA] leading-relaxed">
                      {SITE_CONFIG.address}
                    </p>
                    {mapReady ? (
                      <a
                        href={SITE_CONFIG.mapLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2 editorial-link text-xs"
                      >
                        <span>Open in Google Maps</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ) : (
                      <p className="mt-1.5 text-xs text-[#A9A098]">
                        Map link placeholder — update <code className="text-[#EBDCC0]">mapLink</code> in config.ts
                      </p>
                    )}
                  </div>
                </div>

                <div className="py-5 flex items-start gap-4">
                  <Phone className="mt-0.5 h-5 w-5 text-[#EBDCC0] shrink-0" aria-hidden="true" />
                  <div>
                    <h3 className="font-heading text-xs uppercase tracking-[0.08em] text-[#A9A098]">
                      Phone
                    </h3>
                    <a
                      href={buildTelUrl()}
                      className="mt-1 inline-flex min-h-[36px] items-center text-sm text-[#F4F0EA] hover:text-[#EBDCC0] hover:underline underline-offset-4 transition-colors tabular-nums"
                    >
                      {SITE_CONFIG.phone}
                    </a>
                  </div>
                </div>

                <div className="py-5 flex items-start gap-4">
                  <FaWhatsapp className="mt-0.5 h-5 w-5 text-[#EBDCC0] shrink-0" aria-hidden="true" />
                  <div>
                    <h3 className="font-heading text-xs uppercase tracking-[0.08em] text-[#A9A098]">
                      WhatsApp
                    </h3>
                    <a
                      href={buildWhatsAppUrl(`Hello ${SITE_CONFIG.brand}, I have a question.`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-flex min-h-[36px] items-center gap-1.5 text-sm text-[#F4F0EA] hover:text-[#EBDCC0] hover:underline underline-offset-4 transition-colors"
                    >
                      <span>Message us on WhatsApp</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>

                <div className="py-5 flex items-start gap-4">
                  <Mail className="mt-0.5 h-5 w-5 text-[#EBDCC0] shrink-0" aria-hidden="true" />
                  <div>
                    <h3 className="font-heading text-xs uppercase tracking-[0.08em] text-[#A9A098]">
                      Email
                    </h3>
                    <a
                      href={buildMailtoUrl(`Inquiry for ${SITE_CONFIG.brand}`)}
                      className="mt-1 inline-flex min-h-[36px] items-center text-sm text-[#F4F0EA] hover:text-[#EBDCC0] hover:underline underline-offset-4 transition-colors"
                    >
                      {SITE_CONFIG.email}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h2 className="font-heading text-xl font-light text-[#F4F0EA]">
                Opening Hours
              </h2>
              <dl className="mt-4 space-y-2.5 text-sm tabular-nums">
                {SITE_CONFIG.hours.map((row) => (
                  <div
                    key={row.label}
                    className="flex items-center justify-between border-b border-[#F4F0EA]/10 pb-2"
                  >
                    <dt className="font-heading text-[#F4F0EA]">{row.label}</dt>
                    <dd className="text-[#A9A098]">{row.time}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>

          {/* Contact Form */}
          <Reveal delayMs={100} className="lg:col-span-7">
            <div className="border border-[#F4F0EA]/12 bg-[#171411] p-6 sm:p-10">
              <h2 className="font-heading text-2xl font-light text-[#F4F0EA]">
                Send a Message
              </h2>
              <p className="mt-1.5 text-sm text-[#A9A098]">
                Fill in the brief form below and we will open a prefilled email to{' '}
                {SITE_CONFIG.email}.
              </p>

              <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block font-heading text-xs uppercase tracking-[0.06em] text-[#EBDCC0] mb-2"
                    >
                      Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={values.name}
                      onChange={(e) => {
                        setValues((prev) => ({ ...prev, name: e.target.value }));
                        if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                      }}
                      placeholder="Your name"
                      aria-invalid={Boolean(errors.name)}
                      className="min-h-[46px] w-full border border-[#F4F0EA]/20 bg-[#0D0B09] px-4 text-sm text-[#F4F0EA] placeholder:text-[#A9A098]/70 focus:border-[#EBDCC0] focus:outline-none"
                    />
                    {errors.name && (
                      <p className="mt-1.5 text-xs text-red-400">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block font-heading text-xs uppercase tracking-[0.06em] text-[#EBDCC0] mb-2"
                    >
                      Phone (optional)
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={values.phone}
                      onChange={(e) =>
                        setValues((prev) => ({ ...prev, phone: e.target.value }))
                      }
                      placeholder="+91 98XXXXXXXX"
                      className="min-h-[46px] w-full border border-[#F4F0EA]/20 bg-[#0D0B09] px-4 text-sm text-[#F4F0EA] placeholder:text-[#A9A098]/70 focus:border-[#EBDCC0] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-heading text-xs uppercase tracking-[0.06em] text-[#EBDCC0] mb-2"
                  >
                    Email *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={values.email}
                    onChange={(e) => {
                      setValues((prev) => ({ ...prev, email: e.target.value }));
                      if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                    }}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                    className="min-h-[46px] w-full border border-[#F4F0EA]/20 bg-[#0D0B09] px-4 text-sm text-[#F4F0EA] placeholder:text-[#A9A098]/70 focus:border-[#EBDCC0] focus:outline-none"
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-red-400">{errors.email}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block font-heading text-xs uppercase tracking-[0.06em] text-[#EBDCC0] mb-2"
                  >
                    Message *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    value={values.message}
                    onChange={(e) => {
                      setValues((prev) => ({ ...prev, message: e.target.value }));
                      if (errors.message) {
                        setErrors((prev) => ({ ...prev, message: undefined }));
                      }
                    }}
                    placeholder="How can we help?"
                    aria-invalid={Boolean(errors.message)}
                    className="w-full border border-[#F4F0EA]/20 bg-[#0D0B09] px-4 py-3 text-sm text-[#F4F0EA] placeholder:text-[#A9A098]/70 focus:border-[#EBDCC0] focus:outline-none resize-y"
                  />
                  {errors.message && (
                    <p className="mt-1.5 text-xs text-red-400">{errors.message}</p>
                  )}
                </div>

                <button
                  type="submit"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 bg-[#EBDCC0] px-8 font-heading text-xs font-semibold uppercase tracking-[0.08em] text-[#0D0B09] hover:bg-[#F4F0EA] transition-colors"
                >
                  <span>Prepare Email</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>

                {submittedMailto && (
                  <div
                    role="status"
                    className="border border-[#EBDCC0]/30 bg-[#0D0B09] p-4 text-sm text-[#F4F0EA]"
                  >
                    Your message is ready to send in your email app.{' '}
                    <a
                      href={submittedMailto}
                      className="text-[#EBDCC0] underline underline-offset-4 hover:text-[#F4F0EA]"
                    >
                      Open email app again
                    </a>
                    .
                  </div>
                )}
              </form>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
