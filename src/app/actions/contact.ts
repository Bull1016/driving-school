"use server";

import type { MessageKey } from "@/content/site";
import {
  type BookingField,
  type BookingState,
  bookingFields,
  bookingSchema,
  HONEYPOT_FIELD,
} from "@/lib/booking";
import { MailerNotConfiguredError, sendBookingEmail } from "@/lib/mailer";

/** Server Action behind BookingForm (useActionState). */
export async function submitBooking(
  _previous: BookingState,
  formData: FormData,
): Promise<BookingState> {
  const values = Object.fromEntries(
    bookingFields.map((field) => [field, String(formData.get(field) ?? "")]),
  ) as Record<BookingField, string>;

  // Bots fill every field: pretend it worked and send nothing.
  if (String(formData.get(HONEYPOT_FIELD) ?? "") !== "") {
    return { status: "success" };
  }

  const parsed = bookingSchema.safeParse(values);
  if (!parsed.success) {
    const fieldErrors: Partial<Record<BookingField, MessageKey>> = {};
    for (const issue of parsed.error.issues) {
      const field = issue.path[0] as BookingField;
      fieldErrors[field] ??= issue.message as MessageKey;
    }
    return { status: "error", fieldErrors, values };
  }

  try {
    await sendBookingEmail(parsed.data);
  } catch (error) {
    console.error("[booking] e-mail not sent:", error);
    return {
      status: "error",
      error:
        error instanceof MailerNotConfiguredError
          ? "form_error_unavailable"
          : "form_error_send",
      fieldErrors: {},
      values,
    };
  }

  return { status: "success" };
}
