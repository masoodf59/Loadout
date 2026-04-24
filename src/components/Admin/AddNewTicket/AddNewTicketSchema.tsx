import { z } from "zod";

export const AddNewTicketSchema = z.object({
  category_id: z.string().nonempty("Please select a category"),
  subject: z.string().min(3, "Subject must be at least 3 characters"),
  message: z.string().min(10, "Description must be at least 10 characters"),
  priority: z.enum(["high", "low", "normal"], {
    message: "Please select a priority",
  }),
  file: z
    .instanceof(File, { message: "Please select a valid file" })
    .optional(), // <-- make required by removing `.optional()`
});
