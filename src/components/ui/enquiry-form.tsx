"use client";

import { CircleCheck, LoaderCircle, TriangleAlert } from "lucide-react";
import { useActionState, useEffect, useRef } from "react";
import { submitEnquiry } from "@/app/actions";
import { cn } from "@/lib/cn";
import { enquiryForms, initialEnquiryState, type Field, type Intent } from "@/lib/enquiry";

const inputClass =
  "mt-1.5 block w-full rounded-2xl border-[1.5px] border-ink/50 bg-white px-4 py-3 text-ink transition-colors hover:border-ink/80 focus:border-navy aria-invalid:border-[#b3261e]";

function FormField({ field, value, error }: { field: Field; value?: string; error?: string }) {
  const id = `enquiry-${field.name}`;
  const describedBy = [field.hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(" ") || undefined;
  const shared = {
    id,
    name: field.name,
    required: field.required,
    autoComplete: field.autoComplete,
    defaultValue: value ?? "",
    "aria-invalid": error ? true : undefined,
    "aria-describedby": describedBy,
    className: cn(inputClass, field.type !== "textarea" && "h-[3.375rem]"),
  };

  return (
    <div className={cn(field.wide && "sm:col-span-2")}>
      <label htmlFor={id} className="font-bold">
        {field.label}
      </label>
      {field.type === "textarea" ? (
        <textarea {...shared} rows={4} maxLength={3000} />
      ) : field.type === "select" ? (
        <select {...shared}>
          <option value="" disabled>
            Choose one
          </option>
          {field.options?.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
      ) : (
        <input {...shared} type={field.type} maxLength={160} />
      )}
      {field.hint && (
        <p id={`${id}-hint`} className="mt-1 text-sm">
          {field.hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="mt-1 text-sm font-bold text-[#b3261e]">
          {error}
        </p>
      )}
    </div>
  );
}

/** Mount with key={intent} so switching form starts clean. */
export function EnquiryForm({ intent, headingLevel: Heading = "h3" }: { intent: Intent; headingLevel?: "h2" | "h3" }) {
  const form = enquiryForms[intent];
  const [state, action, pending] = useActionState(submitEnquiry, initialEnquiryState);
  const outcome = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.status === "invalid") {
      formRef.current?.querySelector<HTMLElement>("[aria-invalid=true]")?.focus();
    } else if (state.status !== "idle") {
      outcome.current?.focus();
    }
  }, [state]);

  if (state.status === "saved" || state.status === "demo") {
    const saved = state.status === "saved";
    return (
      <div ref={outcome} tabIndex={-1} className="flex min-h-80 flex-col justify-center outline-none">
        {saved ? (
          <CircleCheck size={52} className="text-verified" aria-hidden="true" />
        ) : (
          <TriangleAlert size={52} className="text-gold-dark" aria-hidden="true" />
        )}
        <Heading className="display mt-5 text-4xl">
          {saved ? "Thank you. We have it." : "This form is in demo mode."}
        </Heading>
        <p className="mt-4 max-w-[30rem] text-lg">
          {saved
            ? "Your message has been saved and the team will reply using the details you gave."
            : "Your details passed every check, but they were not saved or sent, because the website is not connected to its database yet. Please try again once the site is live."}
        </p>
      </div>
    );
  }

  return (
    <form ref={formRef} action={action} className="relative">
      <Heading className="display text-[clamp(1.8rem,2.5vw,2.6rem)]">{form.title}</Heading>
      <p className="mt-3 max-w-[34rem] text-lg leading-snug">{form.intro}</p>

      {state.status === "failed" && (
        <div
          ref={outcome}
          tabIndex={-1}
          role="alert"
          className="mt-6 flex gap-3 rounded-2xl border-[1.5px] border-[#b3261e] bg-white p-4"
        >
          <TriangleAlert className="shrink-0 text-[#b3261e]" aria-hidden="true" />
          <p>We could not save your message. Your answers are still here, so please try sending it again.</p>
        </div>
      )}

      <input type="hidden" name="intent" value={intent} />
      {/* Honeypot for bots */}
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      {/* Remounted per attempt so typed values survive React's form reset. */}
      <div key={state.attempt} className="mt-7 grid gap-x-5 gap-y-5 sm:grid-cols-2">
        {form.fields.map((field) => (
          <FormField key={field.name} field={field} value={state.values[field.name]} error={state.errors[field.name]} />
        ))}
        <div className="sm:col-span-2">
          <label className="flex items-start gap-3">
            <input
              type="checkbox"
              name="consent"
              required
              defaultChecked={state.attempt > 0 && !state.errors.consent}
              aria-invalid={state.errors.consent ? true : undefined}
              className="mt-1 size-5 shrink-0 accent-navy"
            />
            <span>BasaPhambili may use these details to reply to me.</span>
          </label>
          {state.errors.consent && <p className="mt-1 text-sm font-bold text-[#b3261e]">{state.errors.consent}</p>}
        </div>
      </div>

      <button type="submit" disabled={pending} className="btn btn-navy mt-7 w-full text-lg sm:w-auto">
        {pending && <LoaderCircle size={20} className="animate-spin" aria-hidden="true" />}
        {pending ? "Sending…" : form.submit}
      </button>
    </form>
  );
}
