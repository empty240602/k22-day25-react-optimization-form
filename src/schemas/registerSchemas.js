import { z } from "zod";

export const registerSchema = z
  .object({
    email: z.string().email("Email is not valid"),
    password: z.string().min(8, "the password must to least 8 words"),
    confirmPassword: z.string().min(1, "Re-enter your password"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    messages: "Password do not match",
    path: ["confirmPassword"],
  });
