import { z } from "zod";

export const PASSWORD_REGEX = /^(?=.*[a-z])(?=.*[A-Z]).{6,}$/;
export const PASSWORD_RULE_MESSAGE =
  "Password must be at least 6 characters with at least one uppercase and one lowercase letter.";

export const loginSchema = z.object({
  email: z.string().trim().email("Enter a valid email address."),
  password: z.string().min(1, "Password is required."),
});

export const registerSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters.").max(100),
  email: z.string().trim().email("Enter a valid email address."),
  password: z.string().regex(PASSWORD_REGEX, PASSWORD_RULE_MESSAGE),
  role: z.enum(["user", "operator"]),
  avatarUrl: z
    .string()
    .trim()
    .url("Enter a valid image URL.")
    .or(z.literal(""))
    .optional(),
  phone: z.string().trim().optional(),
  specialization: z.string().trim().optional(),
  departmentName: z.string().trim().optional(),
  clinicAffiliation: z.string().trim().optional(),
  registrationNumber: z.string().trim().optional(),
  locationCity: z.string().trim().optional(),
  baseConsultationFee: z.coerce.number().min(0).optional(),
});

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Name is required."),
  email: z.string().trim().email("Valid email is required."),
  subject: z.string().trim().min(3, "Subject is required."),
  message: z.string().trim().min(10, "Please provide at least 10 characters."),
});
