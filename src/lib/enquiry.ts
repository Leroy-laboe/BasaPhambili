/** Enquiry form definition, shared by the form (client) and its validation (server). */

export const intents = ["partner", "artisan", "find", "contact"] as const;
export type Intent = (typeof intents)[number];

export type Field = {
  name: string;
  label: string;
  type: "text" | "email" | "tel" | "select" | "textarea";
  required?: boolean;
  options?: string[];
  autoComplete?: string;
  hint?: string;
  /** Take the full width of the form. */
  wide?: boolean;
};

const trades = [
  "Welding and fabrication",
  "Plumbing",
  "Carpentry",
  "Electrical work",
  "Building and construction",
  "Another trade",
];

const name: Field = { name: "name", label: "Full name", type: "text", required: true, autoComplete: "name" };
const email: Field = { name: "email", label: "Email", type: "email", required: true, autoComplete: "email" };
const phone: Field = {
  name: "phone",
  label: "Phone or WhatsApp",
  type: "tel",
  required: true,
  autoComplete: "tel",
};

export const enquiryForms: Record<
  Intent,
  { cta: string; title: string; intro: string; submit: string; fields: Field[] }
> = {
  partner: {
    cta: "Partner with BasaPhambili",
    title: "Partner with us",
    intro: "For investors, employers, contractors and vocational institutions.",
    submit: "Send partnership enquiry",
    fields: [
      name,
      { name: "organisation", label: "Organisation", type: "text", required: true, autoComplete: "organization" },
      email,
      {
        name: "partner_type",
        label: "You are",
        type: "select",
        required: true,
        options: ["An investor", "An employer", "A contractor", "A vocational institution", "Another kind of partner"],
      },
      { name: "message", label: "What would you like to do together?", type: "textarea", required: true, wide: true },
    ],
  },
  artisan: {
    cta: "Become an artisan",
    title: "Register your interest as an artisan",
    intro:
      "Tell us what you do. Registering does not make you verified: that comes after your evidence has been assessed.",
    submit: "Register my interest",
    fields: [
      name,
      phone,
      { name: "trade", label: "Your trade", type: "select", required: true, options: trades },
      { name: "location", label: "Town or area", type: "text", required: true, autoComplete: "address-level2" },
      {
        name: "message",
        label: "Describe work you have done",
        type: "textarea",
        wide: true,
        hint: "Optional. We will tell you how to send a video.",
      },
    ],
  },
  find: {
    cta: "Find an artisan",
    title: "Tell us who you need",
    intro: "Describe the job and we will come back to you.",
    submit: "Send request",
    fields: [
      name,
      phone,
      { name: "trade", label: "Trade needed", type: "select", required: true, options: trades },
      { name: "location", label: "Where is the job?", type: "text", required: true },
      { name: "message", label: "What needs doing?", type: "textarea", required: true, wide: true },
    ],
  },
  contact: {
    cta: "Contact us",
    title: "Contact us",
    intro: "Questions, press or anything else.",
    submit: "Send message",
    fields: [name, email, { name: "message", label: "Your message", type: "textarea", required: true, wide: true }],
  },
};

export type EnquiryState = {
  status: "idle" | "saved" | "demo" | "invalid" | "failed";
  /** Changes on every submission so the form can restore what was typed. */
  attempt: number;
  errors: Record<string, string>;
  values: Record<string, string>;
};

export const initialEnquiryState: EnquiryState = { status: "idle", attempt: 0, errors: {}, values: {} };

const MAX_LENGTH = { text: 160, textarea: 3000 };

export function isIntent(value: unknown): value is Intent {
  return typeof value === "string" && (intents as readonly string[]).includes(value);
}

export function validateEnquiry(intent: Intent, form: FormData) {
  const values: Record<string, string> = {};
  const errors: Record<string, string> = {};

  for (const field of enquiryForms[intent].fields) {
    const raw = form.get(field.name);
    const value = typeof raw === "string" ? raw.trim() : "";
    values[field.name] = value;

    const max = field.type === "textarea" ? MAX_LENGTH.textarea : MAX_LENGTH.text;
    if (!value) {
      if (field.required) errors[field.name] = "Please fill this in.";
    } else if (value.length > max) {
      errors[field.name] = `Please keep this under ${max} characters.`;
    } else if (field.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      errors[field.name] = "Enter an email address such as name@example.com.";
    } else if (field.type === "tel" && !/^\+?[\d\s()-]{7,20}$/.test(value)) {
      errors[field.name] = "Enter a phone number such as +263 77 123 4567.";
    } else if (field.type === "select" && !field.options?.includes(value)) {
      errors[field.name] = "Choose one of the options.";
    }
  }

  if (form.get("consent") !== "on") errors.consent = "We need your permission to reply.";

  return { values, errors, ok: Object.keys(errors).length === 0 };
}
