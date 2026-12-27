import { describe, expect, it } from "vitest";
import { contactSchema } from "@/lib/contact.schema";

const base = {
  name: "Jane Doe",
  email: "jane@company.com",
  company: "",
  services: ["Web design"],
  message: "We need a new website for our studio.",
  trap: "",
};

describe("contact form rules", () => {
  it("accepts a complete enquiry", () => {
    expect(contactSchema.safeParse(base).success).toBe(true);
  });
  it("rejects an invalid email", () => {
    expect(contactSchema.safeParse({ ...base, email: "jane-at-company" }).success).toBe(false);
  });
  it("rejects a message that is too short to act on", () => {
    expect(contactSchema.safeParse({ ...base, message: "Hi" }).success).toBe(false);
  });
});
