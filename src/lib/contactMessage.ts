import { FUND_EMAIL } from "@/lib/fundContacts";

export type ContactMessagePayload = {
  name: string;
  phone: string;
  email: string;
  message: string;
  subject: string;
};

export type ContactMessageResult = { ok: true } | { ok: false; message?: string };

/** Sends a contact-page message to office@nif.kg via FormSubmit AJAX. */
export async function submitContactMessage(
  payload: ContactMessagePayload,
): Promise<ContactMessageResult> {
  const name = payload.name.trim();
  const phone = payload.phone.trim();
  const email = payload.email.trim();
  const message = payload.message.trim();

  if (!name || !email || !message) {
    return { ok: false, message: "missing_fields" };
  }

  try {
    const response = await fetch(`https://formsubmit.co/ajax/${FUND_EMAIL}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        _subject: payload.subject,
        _template: "table",
        _replyto: email,
        name,
        phone,
        email,
        message,
      }),
    });

    if (!response.ok) return { ok: false };

    const data = (await response.json().catch(() => null)) as { success?: string | boolean } | null;
    if (data && data.success === false) return { ok: false };

    return { ok: true };
  } catch {
    return { ok: false };
  }
}
