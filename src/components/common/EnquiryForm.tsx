"use client";

import { useId, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CheckCircle2, Send } from "lucide-react";
import { buildEnquiryMailto, emptyEnquiry, validateEnquiry, type EnquiryErrors, type EnquiryValues } from "@/lib/enquiry";
import { getMenuProducts } from "@/data/products";
import { company } from "@/data/site-content";
import { cn } from "@/lib/cn";
import { track } from "@/lib/track";

const productOptions = getMenuProducts().map((p) => p.name);

/**
 * Accessible enquiry form: native labels, inline errors linked via
 * aria-describedby, error summary focus on submit, validation on blur.
 */
interface EnquiryFormProps {
  /** Pre-selects the product (used on product pages) */
  defaultProduct?: string;
  /** "feedback" hides the product field and changes labels/subject */
  variant?: "enquiry" | "feedback";
}

export function EnquiryForm({ defaultProduct = "", variant = "enquiry" }: EnquiryFormProps) {
  const feedback = variant === "feedback";
  const word = feedback ? "feedback" : "enquiry";
  const initial: EnquiryValues = { ...emptyEnquiry, product: defaultProduct };
  const uid = useId();
  const [values, setValues] = useState<EnquiryValues>(initial);
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof EnquiryValues, boolean>>>({});
  const [sent, setSent] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  const update = (key: keyof EnquiryValues, value: string) => {
    const next = { ...values, [key]: value };
    setValues(next);
    if (touched[key]) setErrors(validateEnquiry(next));
  };

  const blur = (key: keyof EnquiryValues) => {
    setTouched((t) => ({ ...t, [key]: true }));
    setErrors(validateEnquiry(values));
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const found = validateEnquiry(values);
    setErrors(found);
    setTouched({ name: true, email: true, phone: true, message: true });
    const firstKey = Object.keys(found)[0];
    if (firstKey) {
      formRef.current?.querySelector<HTMLElement>(`[name="${firstKey}"]`)?.focus();
      return;
    }
    if (!feedback) track("generate_lead", { method: "enquiry_form", product: values.product || undefined });
    window.location.href = buildEnquiryMailto(company.email, values, variant);
    setSent(true);
  };

  const errorFor = (key: keyof EnquiryValues) => (touched[key] ? errors[key] : undefined);

  const field = (key: keyof EnquiryValues) => {
    const id = `${uid}-${key}`;
    const err = errorFor(key);
    return {
      id,
      name: key,
      value: values[key],
      onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
        update(key, e.target.value),
      onBlur: () => blur(key),
      "aria-invalid": err ? true : undefined,
      "aria-describedby": err ? `${id}-error` : undefined,
      className: cn(
        "peer w-full rounded-2xl border bg-white px-5 py-4 text-base text-indigo-950 outline-none transition-[border-color,box-shadow] duration-300 placeholder:text-steel-400",
        "focus:border-brand-cyan focus:shadow-[0_0_0_4px_rgb(0_154_211/0.15)]",
        err ? "border-red-600" : "border-steel-200",
      ),
    };
  };

  return (
    <AnimatePresence mode="wait" initial={false}>
      {sent ? (
        <motion.div
          key="sent"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-3xl bg-white p-10 text-center"
          role="status"
        >
          <CheckCircle2 aria-hidden="true" className="mx-auto size-14 text-brand-cyan" />
          <h3 className="mt-6 font-display text-2xl font-bold text-indigo-900">Your email app should now open</h3>
          <p className="mx-auto mt-3 max-w-md text-steel-600">
            We&apos;ve pre-filled an email to <strong>{company.email}</strong> with your {word}. Please press send in
            your email app to reach us.
          </p>
          <button
            type="button"
            onClick={() => {
              setSent(false);
              setValues(initial);
              setTouched({});
              setErrors({});
            }}
            className="mt-8 min-h-11 font-display text-sm font-bold text-indigo-700 underline underline-offset-4 hover:text-cyan-700"
          >
            Send another {word}
          </button>
        </motion.div>
      ) : (
        <motion.form
          key="form"
          ref={formRef}
          noValidate
          onSubmit={onSubmit}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, y: -10 }}
          className="grid gap-5 rounded-3xl bg-white p-6 shadow-[0_40px_80px_-40px_rgb(17_14_43/0.4)] sm:grid-cols-2 sm:p-10"
          aria-describedby={`${uid}-note`}
        >
          <Field label="Your name" required {...field("name")} err={errorFor("name")} autoComplete="name" />
          <Field label="Email address" required type="email" {...field("email")} err={errorFor("email")} autoComplete="email" />
          <Field label="Phone" type="tel" {...field("phone")} err={errorFor("phone")} autoComplete="tel" />
          <Field label="Company" {...field("company")} err={errorFor("company")} autoComplete="organization" />

          {!feedback && (
            <div className="sm:col-span-2">
              <label htmlFor={field("product").id} className="mb-2 block text-sm font-bold text-indigo-900">
                Product of interest
              </label>
              <select {...field("product")}>
                <option value="">Select a product (optional)</option>
                {productOptions.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
            </div>
          )}

          <div className="sm:col-span-2">
            <Field label={feedback ? "Your feedback" : "Your requirement"} required multiline {...field("message")} err={errorFor("message")} />
          </div>

          <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
            <p id={`${uid}-note`} className="text-xs leading-relaxed text-steel-600">
              Fields marked <span aria-hidden="true">*</span>
              <span className="sr-only">required</span> are required. Submitting opens your email app with this {word}{" "}
              addressed to {company.email}.
            </p>
            <button
              type="submit"
              className="group relative isolate inline-flex min-h-12 shrink-0 items-center justify-center gap-3 overflow-hidden rounded-full bg-indigo-700 px-8 font-display text-sm font-bold text-white transition-colors before:absolute before:inset-0 before:-z-10 before:origin-left before:scale-x-0 before:bg-cyan-700 before:transition-transform before:duration-500 hover:before:scale-x-100"
            >
              {feedback ? "Send Feedback" : "Send Enquiry"}
              <Send aria-hidden="true" className="size-4 transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1" />
            </button>
          </div>
        </motion.form>
      )}
    </AnimatePresence>
  );
}

interface FieldProps {
  id: string;
  name: string;
  label: string;
  value: string;
  required?: boolean;
  type?: string;
  multiline?: boolean;
  autoComplete?: string;
  err?: string;
  className: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  onBlur: () => void;
  "aria-invalid"?: boolean;
  "aria-describedby"?: string;
}

function Field({ label, required, multiline, err, type = "text", ...input }: FieldProps) {
  return (
    <div>
      <label htmlFor={input.id} className="mb-2 block text-sm font-bold text-indigo-900">
        {label}
        {required && (
          <span aria-hidden="true" className="ml-0.5 text-red-700">
            *
          </span>
        )}
      </label>
      {multiline ? (
        <textarea {...input} rows={5} required={required} aria-required={required || undefined} />
      ) : (
        <input {...input} type={type} required={required} aria-required={required || undefined} />
      )}
      <AnimatePresence>
        {err && (
          <motion.p
            id={`${input.id}-error`}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-2 text-sm font-medium text-red-700"
          >
            {err}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}
