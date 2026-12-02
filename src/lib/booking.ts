import { z } from "zod";
import type { MessageKey } from "@/content/site";

// Booking form contract, shared by the Server Action and BookingForm.

export const bookingFields = [
  "firstName",
  "lastName",
  "email",
  "phone",
  "course",
  "message",
] as const;

export type BookingField = (typeof bookingFields)[number];

/** Name of the hidden anti-bot field: humans leave it empty. */
export const HONEYPOT_FIELD = "website";

// Single-line fields end up in the e-mail subject/headers: no line breaks.
const singleLine = (max: number) =>
  z
    .string()
    .trim()
    .max(max, { error: "form_error_too_long" })
    .regex(/^[^\r\n]*$/, { error: "form_error_invalid" });

const required = (max: number) =>
  singleLine(max).min(1, { error: "form_error_required" });

export const bookingSchema = z.object({
  firstName: required(80),
  lastName: required(80),
  email: z
    .string()
    .trim()
    .min(1, { error: "form_error_required" })
    .max(200, { error: "form_error_too_long" })
    .pipe(z.email({ error: "form_error_email" })),
  phone: singleLine(30).regex(/^[0-9+().\s-]*$/, { error: "form_error_phone" }),
  course: singleLine(200),
  message: z.string().trim().max(2000, { error: "form_error_too_long" }),
});

export type Booking = z.infer<typeof bookingSchema>;

export type BookingState =
  | { status: "idle" }
  | { status: "success" }
  | {
      status: "error";
      /** Form-level error, when no field is to blame. */
      error?: MessageKey;
      fieldErrors: Partial<Record<BookingField, MessageKey>>;
      /** Submitted values, to refill the form after React resets it. */
      values: Partial<Record<BookingField, string>>;
    };
