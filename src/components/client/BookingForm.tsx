"use client";

import { type HTMLInputTypeAttribute, useActionState } from "react";
import { useTranslations } from "next-intl";
import { submitBooking } from "@/app/actions/contact";
import type { MessageKey } from "@/content/site";
import {
  type BookingField,
  type BookingState,
  HONEYPOT_FIELD,
} from "@/lib/booking";

const initialState: BookingState = { status: "idle" };

const fields: {
  name: BookingField;
  placeholderKey: MessageKey;
  type?: HTMLInputTypeAttribute;
  autoComplete?: string;
  required?: boolean;
  wide?: boolean;
}[] = [
  {
    name: "firstName",
    placeholderKey: "first_name",
    autoComplete: "given-name",
    required: true,
  },
  {
    name: "lastName",
    placeholderKey: "last_name",
    autoComplete: "family-name",
    required: true,
  },
  {
    name: "email",
    placeholderKey: "email",
    type: "email",
    autoComplete: "email",
    required: true,
  },
  { name: "phone", placeholderKey: "phone", type: "tel", autoComplete: "tel" },
  { name: "course", placeholderKey: "course_youre_interested_in", wide: true },
];

/** Booking form of the info-form section, posting to the submitBooking Server Action. */
export function BookingForm() {
  const t = useTranslations();
  const [state, action, pending] = useActionState(submitBooking, initialState);

  const errors = state.status === "error" ? state.fieldErrors : {};
  // React resets the form after each submission; refill it after an error.
  const values = state.status === "error" ? state.values : {};
  const errorProps = (name: BookingField) => ({
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
  });
  const fieldError = (name: BookingField) =>
    errors[name] && (
      <div id={`${name}-error`} className="form-error">
        {t(errors[name])}
      </div>
    );

  return (
    <form action={action} noValidate>
      <div className="row">
        {fields.map(
          ({
            name,
            placeholderKey,
            type = "text",
            autoComplete,
            required,
            wide,
          }) => (
            <div
              key={name}
              className={`form-group ${wide ? "col-md-12" : "col-md-6"}`}
            >
              <input
                name={name}
                type={type}
                placeholder={t(placeholderKey)}
                aria-label={t(placeholderKey)}
                autoComplete={autoComplete}
                required={required}
                defaultValue={values[name]}
                {...errorProps(name)}
              />
              {fieldError(name)}
            </div>
          ),
        )}
        <div className="form-group col-md-12">
          <textarea
            name="message"
            placeholder={t("message")}
            aria-label={t("message")}
            defaultValue={values.message}
            {...errorProps("message")}
          ></textarea>
          {fieldError("message")}
        </div>

        {/* Honeypot: hidden from people and assistive technology. */}
        <div className="form-honeypot" aria-hidden="true">
          <label>
            {t("form_honeypot_label")}
            <input
              name={HONEYPOT_FIELD}
              type="text"
              tabIndex={-1}
              autoComplete="off"
            />
          </label>
        </div>

        <div className="form-group col-md-12">
          <button
            type="submit"
            className="theme-btn btn-style-one"
            disabled={pending}
          >
            <span>{t(pending ? "form_sending" : "get_enrolled")}</span>
          </button>
          <div role="status" aria-live="polite">
            {state.status === "success" && (
              <div className="form-message form-message-success">
                {t("form_success")}
              </div>
            )}
            {state.status === "error" && state.error && (
              <div className="form-message form-error">{t(state.error)}</div>
            )}
          </div>
        </div>
      </div>
    </form>
  );
}
