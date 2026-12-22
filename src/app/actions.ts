"use server";

import { isIntent, validateEnquiry, type EnquiryState } from "@/lib/enquiry";
import { getSupabaseAdmin } from "@/lib/supabase/admin";

export async function submitEnquiry(previous: EnquiryState, form: FormData): Promise<EnquiryState> {
  const attempt = previous.attempt + 1;
  const intent = form.get("intent");
  if (!isIntent(intent)) return { status: "failed", attempt, errors: {}, values: {} };

  const { values, errors, ok } = validateEnquiry(intent, form);
  if (!ok) return { status: "invalid", attempt, errors, values };

  // Honeypot: people never see this field, so a value means a bot. Accept quietly and drop it.
  if (form.get("website")) return { status: "saved", attempt, errors: {}, values: {} };

  const supabase = getSupabaseAdmin();
  if (!supabase) return { status: "demo", attempt, errors: {}, values };

  const { name, email, phone, message, ...details } = values;
  try {
    const { error } = await supabase.from("enquiries").insert({
      intent,
      name,
      email: email || null,
      phone: phone || null,
      message: message || null,
      details,
    });
    if (error) throw error;
    return { status: "saved", attempt, errors: {}, values: {} };
  } catch (error) {
    console.error("Could not save enquiry", error);
    return { status: "failed", attempt, errors: {}, values };
  }
}
