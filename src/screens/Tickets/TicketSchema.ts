import * as z from "zod";

const TicketSchema = z.object({
  role: z.string().min(1, "role is required"),

  username: z.string().min(1, "Username is required"),

  email: z.string().email("Please enter a valid email address"),

  category: z.string().min(1, "category is required"),

  subject: z.string().min(1, "Subject is required"),

  message: z.string().min(1, "Message is required"),

  priority: z.enum(["high", "normal", "low"]).optional(),

  file: z.any().optional(),
});

export default TicketSchema;
