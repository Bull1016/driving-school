import "server-only";
import { Resend } from "resend";
import type { Booking } from "./booking";
import { site } from "@/content/site";

export class MailerNotConfiguredError extends Error {}

/**
 * Sends a booking request to the school. Configuration (see .env.example):
 * RESEND_API_KEY, CONTACT_FROM (verified Resend sender), CONTACT_TO.
 * With MAIL_TRANSPORT=log the e-mail is printed instead (dev and tests).
 */
export async function sendBookingEmail(booking: Booking) {
  const subject = `Nouvelle demande de réservation — ${booking.firstName} ${booking.lastName}`;
  const text = [
    `Prénom : ${booking.firstName}`,
    `Nom : ${booking.lastName}`,
    `E-mail : ${booking.email}`,
    `Téléphone : ${booking.phone || "—"}`,
    `Cours : ${booking.course || "—"}`,
    "",
    booking.message || "(pas de message)",
    "",
    `— Formulaire de réservation du site ${site.name}`,
  ].join("\n");

  if (process.env.MAIL_TRANSPORT === "log") {
    console.info(`[mailer] ${subject}\n${text}`);
    return;
  }

  const { RESEND_API_KEY, CONTACT_FROM, CONTACT_TO } = process.env;
  if (!RESEND_API_KEY || !CONTACT_FROM || !CONTACT_TO) {
    throw new MailerNotConfiguredError(
      "RESEND_API_KEY, CONTACT_FROM and CONTACT_TO must be set (or MAIL_TRANSPORT=log).",
    );
  }

  const { error } = await new Resend(RESEND_API_KEY).emails.send({
    from: CONTACT_FROM,
    to: CONTACT_TO.split(",").map((address) => address.trim()),
    replyTo: booking.email,
    subject,
    text,
  });
  if (error) throw new Error(`Resend: ${error.name}: ${error.message}`);
}
