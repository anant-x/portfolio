import { describe, expect, it } from "vitest";

import { contactSchema } from "./contact";

const validInput = {
  name: "Anant Visitor",
  email: "visitor@example.com",
  subject: "Internship conversation",
  message:
    "I would like to discuss a thoughtful product engineering opportunity.",
  website: "",
  formStartedAt: Date.now() - 5_000,
  origin: "https://example.com/contact",
};

describe("contactSchema", () => {
  it("normalizes and accepts a valid submission", () => {
    const result = contactSchema.parse({
      ...validInput,
      name: "  Anant   Visitor  ",
    });
    expect(result.name).toBe("Anant Visitor");
    expect(result.email).toBe("visitor@example.com");
  });

  it("rejects invalid fields and an overlong message", () => {
    const result = contactSchema.safeParse({
      ...validInput,
      email: "not-an-email",
      message: "x".repeat(3_001),
    });
    expect(result.success).toBe(false);
    if (!result.success) {
      const errors = result.error.flatten().fieldErrors;
      expect(errors.email?.[0]).toMatch(/valid email/i);
      expect(errors.message?.[0]).toMatch(/3,000/i);
    }
  });

  it("rejects a populated honeypot", () => {
    const result = contactSchema.safeParse({
      ...validInput,
      website: "https://spam.example",
    });
    expect(result.success).toBe(false);
  });
});
