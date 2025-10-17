import z from "zod";
import { createValidationSchema } from "../../middleware/validation";

export const validateRegister = createValidationSchema({
  firstName: z.string().min(1),
  lastName: z.string().min(1),
  email: z.email().optional(),
  phone: z.string().optional(),
  password: z.string().min(6),
}).refine((data) => {
  if (!data.email && !data.phone) {
    return new z.ZodError([
      {
        code: "custom",
        message: "Email or phone is required",
        path: ["email", "phone"],
      },
    ]);
  }
  return true;
});

export const validateLogin = createValidationSchema({
  email: z.email().optional(),
  phone: z.string().optional(),
  password: z.string().min(6),
}).refine((data) => {
  if (!data.email && !data.phone) {
    return new z.ZodError([
      {
        code: "custom",
        message: "Email or phone is required",
        path: ["email", "phone"],
      },
    ]);
  }
  return true;
});
