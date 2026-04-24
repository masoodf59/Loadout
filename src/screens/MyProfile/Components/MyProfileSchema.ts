import z from "zod";

export const SecuritySchema = z
  .object({
    currentPassword: z
      .string()
      .min(6, "Current password must be at least 6 characters"),

    newPassword: z
      .string()
      .min(6, "New password must be at least 6 characters"),

    confirmPassword: z
      .string()
      .min(6, "Confirm password is required"),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"], 
  });


export const AccountSchema = z.object({
  user_name: z
    .string()
    .min(1, "User Name is required")
    .max(50, "User Name must be less than 50 characters"),

  number: z
    .string()
    .min(10, "Phone number must be at least 10 digits")
    .max(15, "Phone number must be less than 15 digits")
    .regex(/^[0-9+\- ]+$/, "Phone number can only contain numbers, +, - and spaces"),

  about: z
    .string()
    .min(10, "About section must be at least 10 characters")
    .max(500, "About section must be less than 500 characters"),
});

export type AccountSchemaType = z.infer<typeof AccountSchema>;

