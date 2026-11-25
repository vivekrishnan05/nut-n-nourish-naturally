import { z } from "zod";
import { enquiryTypes } from "@/content/site";

export const enquirySchema = z.object({
  name: z.string().trim().min(1, "Please enter your name").max(100, "Name must be under 100 characters"),
  phone: z.string().trim().regex(/^\+?[0-9\s-]{7,20}$/, "Please enter a valid phone number"),
  email: z.string().trim().email("Please enter a valid email").max(255),
  enquiry_type: z.enum(enquiryTypes, { message: "Please choose an enquiry type" }),
  message: z.string().trim().min(1, "Please write a short message").max(2000, "Message must be under 2000 characters"),
});
export type Enquiry = z.infer<typeof enquirySchema>;
