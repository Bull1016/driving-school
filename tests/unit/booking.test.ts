import { describe, expect, it } from "vitest";
import { bookingSchema } from "@/lib/booking";
import en from "../../messages/en.json";

const valid = {
  firstName: "Camille",
  lastName: "Martin",
  email: "camille@example.com",
  phone: "+33 6 12 34 56 78",
  course: "Permis B",
  message: "Bonjour,\nje voudrais des cours le samedi.",
};

const errorsFor = (input: Record<string, string>) => {
  const result = bookingSchema.safeParse(input);
  if (result.success) return {};
  return Object.fromEntries(
    result.error.issues.map((i) => [i.path[0], i.message]),
  );
};

describe("bookingSchema", () => {
  it("accepts a complete booking and trims values", () => {
    const result = bookingSchema.parse({ ...valid, firstName: "  Camille " });
    expect(result.firstName).toBe("Camille");
  });

  it("only requires first name, last name and e-mail", () => {
    expect(errorsFor({ ...valid, phone: "", course: "", message: "" })).toEqual(
      {},
    );
    expect(
      errorsFor({ ...valid, firstName: "", lastName: " ", email: "" }),
    ).toEqual({
      firstName: "form_error_required",
      lastName: "form_error_required",
      email: "form_error_required",
    });
  });

  it("rejects an invalid e-mail and phone number", () => {
    expect(
      errorsFor({ ...valid, email: "not-an-email", phone: "call me" }),
    ).toEqual({
      email: "form_error_email",
      phone: "form_error_phone",
    });
  });

  it("rejects line breaks in single-line fields (header injection)", () => {
    expect(
      errorsFor({ ...valid, lastName: "Martin\r\nBcc: spam@example.com" }),
    ).toEqual({
      lastName: "form_error_invalid",
    });
  });

  it("rejects values that are too long", () => {
    expect(errorsFor({ ...valid, message: "x".repeat(2001) })).toEqual({
      message: "form_error_too_long",
    });
  });

  it("only produces error codes that exist as messages", () => {
    const codes = Object.values(
      errorsFor({
        firstName: "",
        lastName: "a\nb",
        email: "x",
        phone: "?",
        course: "",
        message: "x".repeat(3000),
      }),
    );
    for (const code of codes) expect(en).toHaveProperty(code);
  });
});
