export interface BookingFormValues {
  name: string;
  phone: string;
  date: string;
  time: string;
  guests: string;
  note: string;
}

export interface ContactFormValues {
  name: string;
  email: string;
  phone: string;
  message: string;
}

export type FieldErrors<T> = Partial<Record<keyof T, string>>;

export function validateBookingForm(values: BookingFormValues): FieldErrors<BookingFormValues> {
  const errors: FieldErrors<BookingFormValues> = {};

  if (!values.name.trim() || values.name.trim().length < 2) {
    errors.name = 'Please enter your full name.';
  }

  const digits = values.phone.replace(/[^\d]/g, '');
  if (digits.length < 10) {
    errors.phone = 'Please enter a valid phone number (at least 10 digits).';
  }

  if (!values.date) {
    errors.date = 'Please choose a dining date.';
  }

  if (!values.time) {
    errors.time = 'Please choose a preferred time.';
  }

  const guestCount = Number(values.guests);
  if (!values.guests || Number.isNaN(guestCount) || guestCount < 1 || guestCount > 20) {
    errors.guests = 'Please select between 1 and 20 guests.';
  }

  return errors;
}

export function formatBookingWhatsAppMessage(
  brand: string,
  values: BookingFormValues
): string {
  const lines = [
    `Hello ${brand}, I would like to book a table:`,
    `Name: ${values.name.trim()}`,
    `Phone: ${values.phone.trim()}`,
    `Date: ${values.date}`,
    `Time: ${values.time}`,
    `Guests: ${values.guests}`,
  ];
  if (values.note.trim()) {
    lines.push(`Note: ${values.note.trim()}`);
  }
  return lines.join('\n');
}

export function validateContactForm(values: ContactFormValues): FieldErrors<ContactFormValues> {
  const errors: FieldErrors<ContactFormValues> = {};

  if (!values.name.trim() || values.name.trim().length < 2) {
    errors.name = 'Please enter your name.';
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!values.message.trim() || values.message.trim().length < 10) {
    errors.message = 'Please share a brief message (at least 10 characters).';
  }

  return errors;
}

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}
