import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { submitBooking } from "@/app/actions/contact";

const form = (fields: Record<string, string>) => {
  const data = new FormData();
  for (const [name, value] of Object.entries(fields)) data.set(name, value);
  return data;
};

const valid = {
  firstName: "Camille",
  lastName: "Martin",
  email: "camille@example.com",
  phone: "",
  course: "",
  message: "Bonjour",
};

describe("submitBooking", () => {
  let info: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    vi.stubEnv("MAIL_TRANSPORT", "log");
    info = vi.spyOn(console, "info").mockImplementation(() => {});
    vi.spyOn(console, "error").mockImplementation(() => {});
  });

  afterEach(() => {
    vi.unstubAllEnvs();
    vi.restoreAllMocks();
  });

  it("sends a valid booking", async () => {
    const state = await submitBooking({ status: "idle" }, form(valid));
    expect(state).toEqual({ status: "success" });
    expect(info).toHaveBeenCalledOnce();
    expect(String(info.mock.calls[0][0])).toContain("Camille Martin");
  });

  it("returns field errors and the submitted values", async () => {
    const state = await submitBooking(
      { status: "idle" },
      form({ ...valid, email: "nope" }),
    );
    expect(state).toMatchObject({
      status: "error",
      fieldErrors: { email: "form_error_email" },
      values: { firstName: "Camille", email: "nope" },
    });
    expect(info).not.toHaveBeenCalled();
  });

  it("pretends to succeed for bots without sending anything", async () => {
    const state = await submitBooking(
      { status: "idle" },
      form({ ...valid, website: "https://spam.example" }),
    );
    expect(state).toEqual({ status: "success" });
    expect(info).not.toHaveBeenCalled();
  });

  it("reports the form as unavailable when Resend is not configured", async () => {
    vi.stubEnv("MAIL_TRANSPORT", "");
    vi.stubEnv("RESEND_API_KEY", "");
    const state = await submitBooking({ status: "idle" }, form(valid));
    expect(state).toMatchObject({
      status: "error",
      error: "form_error_unavailable",
    });
  });
});
