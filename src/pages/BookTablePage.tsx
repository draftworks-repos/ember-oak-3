import { useState, type FormEvent } from 'react';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { PageBanner } from '../components/PageBanner';
import { Reveal } from '../components/Reveal';
import { buildWhatsAppUrl, SITE_CONFIG } from '../data/config';
import {
  formatBookingWhatsAppMessage,
  validateBookingForm,
  type BookingFormValues,
  type FieldErrors,
} from '../utils/validation';

const INITIAL_BOOKING: BookingFormValues = {
  name: '',
  phone: '',
  date: '',
  time: '19:00',
  guests: '2',
  note: '',
};

export function BookTablePage() {
  const [values, setValues] = useState<BookingFormValues>(INITIAL_BOOKING);
  const [errors, setErrors] = useState<FieldErrors<BookingFormValues>>({});
  const [whatsappLink, setWhatsappLink] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nextErrors = validateBookingForm(values);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setWhatsappLink(null);
      return;
    }

    const message = formatBookingWhatsAppMessage(SITE_CONFIG.brand, values);
    const url = buildWhatsAppUrl(message);
    setWhatsappLink(url);

    // Open WhatsApp with prefilled booking message without relying on popup alerts
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
  };

  return (
    <div className="bg-[#0D0B09] text-[#F4F0EA] min-h-screen">
      <PageBanner
        asset="experience_interior"
        alt="Warmly lit dining tables set for reservations at Ember & Oak"
        title="Book a Table"
        scriptSubline="Save Your Evening With Us."
        description="Complete your reservation details below. We will open WhatsApp with your booking ready to send for quick confirmation."
      />

      <section className="mx-auto max-w-[1160px] px-5 sm:px-8 lg:px-12 py-14 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <Reveal className="lg:col-span-7">
            <div className="border border-[#F4F0EA]/12 bg-[#171411] p-6 sm:p-10">
              <h2 className="font-heading text-2xl font-light text-[#F4F0EA]">
                Reservation Details
              </h2>
              <p className="mt-1.5 text-sm text-[#A9A098]">
                Required fields are marked with an asterisk (*).
              </p>

              <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="book-name"
                      className="block font-heading text-xs uppercase tracking-[0.06em] text-[#EBDCC0] mb-2"
                    >
                      Full Name *
                    </label>
                    <input
                      id="book-name"
                      type="text"
                      value={values.name}
                      onChange={(e) => {
                        setValues((prev) => ({ ...prev, name: e.target.value }));
                        if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                      }}
                      placeholder="Your full name"
                      aria-invalid={Boolean(errors.name)}
                      className="min-h-[46px] w-full border border-[#F4F0EA]/20 bg-[#0D0B09] px-4 text-sm text-[#F4F0EA] placeholder:text-[#A9A098]/70 focus:border-[#EBDCC0] focus:outline-none"
                    />
                    {errors.name && (
                      <p className="mt-1.5 text-xs text-red-400">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="book-phone"
                      className="block font-heading text-xs uppercase tracking-[0.06em] text-[#EBDCC0] mb-2"
                    >
                      Phone Number *
                    </label>
                    <input
                      id="book-phone"
                      type="tel"
                      value={values.phone}
                      onChange={(e) => {
                        setValues((prev) => ({ ...prev, phone: e.target.value }));
                        if (errors.phone) {
                          setErrors((prev) => ({ ...prev, phone: undefined }));
                        }
                      }}
                      placeholder="+91 9876543210"
                      aria-invalid={Boolean(errors.phone)}
                      className="min-h-[46px] w-full border border-[#F4F0EA]/20 bg-[#0D0B09] px-4 text-sm text-[#F4F0EA] placeholder:text-[#A9A098]/70 focus:border-[#EBDCC0] focus:outline-none"
                    />
                    {errors.phone && (
                      <p className="mt-1.5 text-xs text-red-400">{errors.phone}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                  <div>
                    <label
                      htmlFor="book-date"
                      className="block font-heading text-xs uppercase tracking-[0.06em] text-[#EBDCC0] mb-2"
                    >
                      Date *
                    </label>
                    <input
                      id="book-date"
                      type="date"
                      value={values.date}
                      onChange={(e) => {
                        setValues((prev) => ({ ...prev, date: e.target.value }));
                        if (errors.date) setErrors((prev) => ({ ...prev, date: undefined }));
                      }}
                      aria-invalid={Boolean(errors.date)}
                      className="min-h-[46px] w-full border border-[#F4F0EA]/20 bg-[#0D0B09] px-3 text-sm text-[#F4F0EA] focus:border-[#EBDCC0] focus:outline-none [color-scheme:dark]"
                    />
                    {errors.date && (
                      <p className="mt-1.5 text-xs text-red-400">{errors.date}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="book-time"
                      className="block font-heading text-xs uppercase tracking-[0.06em] text-[#EBDCC0] mb-2"
                    >
                      Time *
                    </label>
                    <input
                      id="book-time"
                      type="time"
                      value={values.time}
                      onChange={(e) => {
                        setValues((prev) => ({ ...prev, time: e.target.value }));
                        if (errors.time) setErrors((prev) => ({ ...prev, time: undefined }));
                      }}
                      aria-invalid={Boolean(errors.time)}
                      className="min-h-[46px] w-full border border-[#F4F0EA]/20 bg-[#0D0B09] px-3 text-sm text-[#F4F0EA] focus:border-[#EBDCC0] focus:outline-none [color-scheme:dark]"
                    />
                    {errors.time && (
                      <p className="mt-1.5 text-xs text-red-400">{errors.time}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="book-guests"
                      className="block font-heading text-xs uppercase tracking-[0.06em] text-[#EBDCC0] mb-2"
                    >
                      Guests *
                    </label>
                    <select
                      id="book-guests"
                      value={values.guests}
                      onChange={(e) => {
                        setValues((prev) => ({ ...prev, guests: e.target.value }));
                        if (errors.guests) {
                          setErrors((prev) => ({ ...prev, guests: undefined }));
                        }
                      }}
                      aria-invalid={Boolean(errors.guests)}
                      className="min-h-[46px] w-full border border-[#F4F0EA]/20 bg-[#0D0B09] px-3 text-sm text-[#F4F0EA] focus:border-[#EBDCC0] focus:outline-none"
                    >
                      {Array.from({ length: 12 }, (_, idx) => String(idx + 1)).map(
                        (num) => (
                          <option key={num} value={num}>
                            {num} {num === '1' ? 'Guest' : 'Guests'}
                          </option>
                        )
                      )}
                      <option value="15">15 Guests (Group)</option>
                      <option value="20">20 Guests (Private)</option>
                    </select>
                    {errors.guests && (
                      <p className="mt-1.5 text-xs text-red-400">{errors.guests}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="book-note"
                    className="block font-heading text-xs uppercase tracking-[0.06em] text-[#EBDCC0] mb-2"
                  >
                    Special Note (optional)
                  </label>
                  <textarea
                    id="book-note"
                    rows={4}
                    value={values.note}
                    onChange={(e) =>
                      setValues((prev) => ({ ...prev, note: e.target.value }))
                    }
                    placeholder="Allergies, celebration, high chair, preferred seating..."
                    className="w-full border border-[#F4F0EA]/20 bg-[#0D0B09] px-4 py-3 text-sm text-[#F4F0EA] placeholder:text-[#A9A098]/70 focus:border-[#EBDCC0] focus:outline-none resize-y"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex min-h-[50px] w-full sm:w-auto items-center justify-center gap-2.5 bg-[#EBDCC0] px-8 font-heading text-xs font-semibold uppercase tracking-[0.08em] text-[#0D0B09] hover:bg-[#F4F0EA] transition-colors"
                >
                  <FaWhatsapp className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Send Booking on WhatsApp</span>
                </button>

                {whatsappLink && (
                  <div
                    role="status"
                    className="mt-4 border border-[#EBDCC0]/35 bg-[#0D0B09] p-5 space-y-3"
                  >
                    <div className="flex items-start gap-3">
                      <CheckCircle2
                        className="mt-0.5 h-5 w-5 text-[#EBDCC0] shrink-0"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="font-heading text-sm font-medium text-[#F4F0EA]">
                          Booking message prepared for WhatsApp
                        </p>
                        <p className="mt-1 text-xs text-[#A9A098] leading-relaxed">
                          If WhatsApp did not open automatically, use the link below to
                          send your reservation request for {values.guests} on{' '}
                          {values.date} at {values.time}.
                        </p>
                      </div>
                    </div>
                    <a
                      href={whatsappLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="editorial-link text-xs"
                    >
                      <span>Open WhatsApp Booking</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                )}
              </form>
            </div>
          </Reveal>

          <Reveal delayMs={100} className="lg:col-span-5 space-y-8">
            <div className="border-t border-[#F4F0EA]/12 pt-6">
              <h3 className="font-heading text-lg font-light text-[#F4F0EA]">
                Dining Hours
              </h3>
              <dl className="mt-4 space-y-3 text-sm tabular-nums">
                {SITE_CONFIG.hours.map((row) => (
                  <div
                    key={row.label}
                    className="flex items-center justify-between border-b border-[#F4F0EA]/8 pb-2"
                  >
                    <dt className="font-heading text-[#F4F0EA]">{row.label}</dt>
                    <dd className="text-[#A9A098]">{row.time}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="border-t border-[#F4F0EA]/12 pt-6 space-y-3 text-sm text-[#A9A098] leading-relaxed">
              <h3 className="font-heading text-lg font-light text-[#F4F0EA]">
                Good to Know
              </h3>
              <p>
                Reservations are confirmed directly by our host on WhatsApp once we check
                floor availability.
              </p>
              <p>
                Confirmed tables are held for 15 minutes past the reserved time. For
                same-day tables within two hours, feel free to call us directly.
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
