"use client";

import { AnimatePresence, motion } from "motion/react";
import { Mail, Send } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { useId, useState, useSyncExternalStore, type FormEvent } from "react";
import type { ContactFormData, ContactInfoData } from "@/types/template.type";
import { cn, mailtoLink, whatsappLink } from "@/lib/utils";

interface ContactFormProps {
  form: ContactFormData;
  contact: Pick<ContactInfoData, "whatsappNumber" | "email" | "form">;
  defaultInterest?: string;
}

type Values = { name: string; email: string; phone: string; interest: string; date: string; message: string; consent: boolean };
type Errors = Partial<Record<keyof Values, string>>;
type Method = "whatsapp" | "email";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Reads `?item=` from the URL (set by "Enquire Now" on jewellery pages) without a hydration mismatch. */
function useEnquiryItem(): string {
  return useSyncExternalStore(
    () => () => {},
    () => new URLSearchParams(window.location.search).get("item") ?? "",
    () => ""
  );
}

function validate(values: Values, errors: ContactFormData["errors"]): Errors {
  const result: Errors = {};
  if (values.name.trim().length < 2) result.name = errors.name;
  if (!EMAIL_RE.test(values.email.trim())) result.email = errors.email;
  const digits = values.phone.replace(/\D/g, "");
  if (digits.length < 10 || digits.length > 15) result.phone = errors.phone;
  if (!values.interest) result.interest = errors.interest;
  if (values.message.trim().length < 10) result.message = errors.message;
  if (!values.consent) result.consent = errors.consent;
  return result;
}

/**
 * Static-site enquiry form. After validation it hands the message to WhatsApp or the visitor's
 * email app — it never claims the enquiry was delivered, because no server confirms it.
 */
export default function ContactForm({ form, contact, defaultInterest = "" }: ContactFormProps) {
  const uid = useId();
  const item = useEnquiryItem();
  const [values, setValues] = useState<Values>({ name: "", email: "", phone: "", interest: defaultInterest, date: "", message: "", consent: false });
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);
  const [handoff, setHandoff] = useState<Method | null>(null);
  const primary: Method = contact.form.submitMethod;
  const secondary: Method = primary === "whatsapp" ? "email" : "whatsapp";

  const update = <K extends keyof Values>(key: K, value: Values[K]) => {
    const next = { ...values, [key]: value };
    setValues(next);
    setHandoff(null);
    if (submitted) setErrors(validate(next, form.errors));
  };

  const compose = () =>
    [
      "New jewellery enquiry — Aurélle Jewels website",
      item && `Piece: ${item}`,
      `Name: ${values.name.trim()}`,
      `Email: ${values.email.trim()}`,
      `Phone: ${values.phone.trim()}`,
      `Interest: ${values.interest}`,
      values.date && `Preferred appointment: ${values.date}`,
    ]
      .filter(Boolean)
      .join("\n") + `\n\n${values.message.trim()}`;

  const send = (method: Method) => (event?: FormEvent) => {
    event?.preventDefault();
    setSubmitted(true);
    const result = validate(values, form.errors);
    setErrors(result);
    if (Object.keys(result).length) {
      const first = Object.keys(result)[0];
      document.getElementById(`${uid}-${first}`)?.focus();
      return;
    }
    const body = compose();
    if (method === "whatsapp") {
      window.open(whatsappLink(contact.whatsappNumber, body), "_blank", "noopener,noreferrer");
    } else {
      window.location.href = mailtoLink(contact.email, contact.form.emailSubject, body);
    }
    setHandoff(method);
  };

  const field = (key: keyof Values) => ({
    id: `${uid}-${key}`,
    "aria-invalid": errors[key] ? true : undefined,
    "aria-describedby": errors[key] ? `${uid}-${key}-error` : undefined,
  });

  const errorText = (name: keyof Values) =>
    errors[name] ? (
      <p id={`${uid}-${name}-error`} className="mt-1.5 text-xs text-danger">
        {errors[name]}
      </p>
    ) : null;

  const today = new Date().toISOString().slice(0, 10);

  return (
    <form noValidate onSubmit={send(primary)} className="card-frame rounded-xl p-6 sm:p-9" aria-labelledby={`${uid}-title`}>
      <h3 id={`${uid}-title`} className="font-display text-3xl text-ivory">
        {form.title}
      </h3>
      {item && (
        <p className="mt-2 text-sm text-gold-light">
          Enquiring about: <span className="font-medium">{item}</span>
        </p>
      )}

      <div className="mt-7 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor={`${uid}-name`} className="mb-1.5 block text-xs uppercase tracking-[0.18em] text-muted">{form.fields.name.label} *</label>
          <input {...field("name")} type="text" autoComplete="name" className="field" placeholder={form.fields.name.placeholder} value={values.name} onChange={(e) => update("name", e.target.value)} />
          {errorText("name")}
        </div>
        <div>
          <label htmlFor={`${uid}-email`} className="mb-1.5 block text-xs uppercase tracking-[0.18em] text-muted">{form.fields.email.label} *</label>
          <input {...field("email")} type="email" autoComplete="email" className="field" placeholder={form.fields.email.placeholder} value={values.email} onChange={(e) => update("email", e.target.value)} />
          {errorText("email")}
        </div>
        <div>
          <label htmlFor={`${uid}-phone`} className="mb-1.5 block text-xs uppercase tracking-[0.18em] text-muted">{form.fields.phone.label} *</label>
          <input {...field("phone")} type="tel" autoComplete="tel" inputMode="tel" className="field" placeholder={form.fields.phone.placeholder} value={values.phone} onChange={(e) => update("phone", e.target.value)} />
          {errorText("phone")}
        </div>
        <div>
          <label htmlFor={`${uid}-interest`} className="mb-1.5 block text-xs uppercase tracking-[0.18em] text-muted">{form.fields.interest.label} *</label>
          <select {...field("interest")} className="field appearance-none bg-[length:12px] bg-[right_1rem_center] bg-no-repeat pr-10" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 8' fill='none' stroke='%23D4AF37'%3E%3Cpath d='M1 1l5 5 5-5'/%3E%3C/svg%3E\")" }} value={values.interest} onChange={(e) => update("interest", e.target.value)}>
            <option value="" disabled>{form.fields.interest.placeholder}</option>
            {form.interests.map((i) => (
              <option key={i} value={i} className="bg-ink">{i}</option>
            ))}
          </select>
          {errorText("interest")}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor={`${uid}-date`} className="mb-1.5 block text-xs uppercase tracking-[0.18em] text-muted">{form.fields.date.label}</label>
          <input {...field("date")} type="date" min={today} className="field" value={values.date} onChange={(e) => update("date", e.target.value)} />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor={`${uid}-message`} className="mb-1.5 block text-xs uppercase tracking-[0.18em] text-muted">{form.fields.message.label} *</label>
          <textarea {...field("message")} rows={4} className="field resize-y" placeholder={form.fields.message.placeholder} value={values.message} onChange={(e) => update("message", e.target.value)} />
          {errorText("message")}
        </div>
      </div>

      <div className="mt-5">
        <label className="flex cursor-pointer items-start gap-3 text-sm text-muted">
          <input {...field("consent")} type="checkbox" className="mt-1 h-4 w-4 accent-[#D4AF37]" checked={values.consent} onChange={(e) => update("consent", e.target.checked)} />
          {form.consentText}
        </label>
        {errorText("consent")}
      </div>

      <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
        <button type="submit" className="btn-solid">
          {primary === "whatsapp" ? <FaWhatsapp className="h-4 w-4" aria-hidden="true" /> : <Send className="h-4 w-4" aria-hidden="true" />}
          {form.submitText[primary]}
        </button>
        <button type="button" onClick={send(secondary)} className="inline-flex min-h-11 items-center justify-center gap-2 px-3 text-xs uppercase tracking-[0.18em] text-gold transition-colors hover:text-gold-light">
          {secondary === "email" ? <Mail className="h-4 w-4" aria-hidden="true" /> : <FaWhatsapp className="h-4 w-4" aria-hidden="true" />}
          {form.submitText[secondary]}
        </button>
      </div>

      <div aria-live="polite">
        <AnimatePresence>
          {handoff && (
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className={cn("mt-5 rounded-md border border-gold-antique/50 bg-ink/60 p-4 text-sm text-gold-light")}
            >
              {form.handoffText[handoff]}
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </form>
  );
}
