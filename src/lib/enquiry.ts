/**
 * Enquiry form validation + mailto composition. Pure functions (unit tested).
 *
 * NOTE: No form-submission endpoint exists yet. Until the client confirms one,
 * a valid enquiry opens the visitor's email app addressed to the company email,
 * pre-filled with the form contents.
 */

export interface EnquiryValues {
  name: string;
  email: string;
  phone: string;
  company: string;
  product: string;
  message: string;
}

export type EnquiryErrors = Partial<Record<keyof EnquiryValues, string>>;

export const emptyEnquiry: EnquiryValues = {
  name: "",
  email: "",
  phone: "",
  company: "",
  product: "",
  message: "",
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
// Digits with optional +, spaces, dashes, brackets; 7–15 digits total
const PHONE_RE = /^\+?[\d\s\-()]{7,20}$/;

export function validateEnquiry(values: EnquiryValues): EnquiryErrors {
  const errors: EnquiryErrors = {};
  const name = values.name.trim();
  const email = values.email.trim();
  const phone = values.phone.trim();
  const message = values.message.trim();

  if (!name) errors.name = "Please enter your name.";
  else if (name.length < 2) errors.name = "Name must be at least 2 characters.";

  if (!email) errors.email = "Please enter your email address.";
  else if (!EMAIL_RE.test(email)) errors.email = "Please enter a valid email address, e.g. name@company.com.";

  if (phone) {
    const digits = phone.replace(/\D/g, "").length;
    if (!PHONE_RE.test(phone) || digits < 7 || digits > 15) errors.phone = "Please enter a valid phone number.";
  }

  if (!message) errors.message = "Please enter your message.";
  else if (message.length < 10) errors.message = "Message must be at least 10 characters.";
  else if (message.length > 2000) errors.message = "Message must be 2000 characters or fewer.";

  return errors;
}

export function buildEnquiryMailto(to: string, v: EnquiryValues, kind: "enquiry" | "feedback" = "enquiry"): string {
  const subject =
    kind === "feedback"
      ? `Website feedback – ${v.name.trim()}`
      : `Website enquiry${v.product ? ` – ${v.product}` : ""} – ${v.name.trim()}`;
  const lines: (string | null)[] = [
    `Name: ${v.name.trim()}`,
    `Email: ${v.email.trim()}`,
    v.phone.trim() ? `Phone: ${v.phone.trim()}` : null,
    v.company.trim() ? `Company: ${v.company.trim()}` : null,
    v.product ? `Product of interest: ${v.product}` : null,
    "",
    v.message.trim(),
  ];
  const body = lines.filter((line): line is string => line !== null).join("\n");
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
