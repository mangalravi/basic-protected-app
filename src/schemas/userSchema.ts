import { z } from "zod";

export const userSchema = z.object({
  id: z.number().optional(),
  name: z.string().min(1, "Name is required"),

  email: z.string().email("Invalid email"),

  age: z
    .string()
    .min(1, "Age is required")
    .refine((value) => Number(value) >= 18, "Must be at least 18")
    .transform((value) => Number(value)),

  role: z.enum(["admin", "user", "editor"]),
});

export type UserFormInput = z.input<typeof userSchema>;

export type UserFormData = z.output<typeof userSchema>;
