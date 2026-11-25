import { describe, expect, it } from "vitest";
import { enquirySchema } from "./enquiry";

const ok = { name: "Asha", phone: "8111822316", email: "a@b.in", enquiry_type: "Cashew Enquiry", message: "Hi" };

describe("enquiry form rules", () => {
  it("accepts a complete enquiry", () => expect(enquirySchema.safeParse(ok).success).toBe(true));
  it("rejects an unknown enquiry type", () => expect(enquirySchema.safeParse({ ...ok, enquiry_type: "Discount" }).success).toBe(false));
  it("rejects an invalid email", () => expect(enquirySchema.safeParse({ ...ok, email: "nope" }).success).toBe(false));
  it("rejects a too-short phone", () => expect(enquirySchema.safeParse({ ...ok, phone: "123" }).success).toBe(false));
  it("accepts the Wholesale / Bulk type", () => expect(enquirySchema.safeParse({ ...ok, enquiry_type: "Wholesale / Bulk" }).success).toBe(true));
  it("rejects the old Retail Product Enquiry type", () => expect(enquirySchema.safeParse({ ...ok, enquiry_type: "Retail Product Enquiry" }).success).toBe(false));
});
