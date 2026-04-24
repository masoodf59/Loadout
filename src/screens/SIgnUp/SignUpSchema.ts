import * as z from "zod";

const SignUpSchema = z
  .object({
    username: z
      .string()
      .min(3, "Username must be at least 3 characters long")
      .max(20, "Username must be 20 characters or less"),

    email: z.string().email("Please enter a valid email address"),

    password: z
      .string()
      .min(6, "Password must be at least 6 characters long")
      .max(32, "Password must be 32 characters or less")
      .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
      .regex(/[a-z]/, "Password must contain at least one lowercase letter")
      .regex(/[0-9]/, "Password must contain at least one number")
      .regex(
        /[!@#$%^&*(),.?":{}|<>]/,
        "Password must contain at least one special character"
      )
      .regex(/^\S*$/, "Password must not contain spaces"),

    confirmPassword: z.string(),

    shippingTerm: z.array(z.string()),

    terms: z.array(z.string()).optional(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  })
  .refine((data) => data.shippingTerm.length === 4, {
    message: "You must accept all required terms",
    path: ["shippingTerm"],
  });

export default SignUpSchema;
