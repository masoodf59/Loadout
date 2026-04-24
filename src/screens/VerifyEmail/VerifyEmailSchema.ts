import { z } from "zod";

const VerifySchema = z.object({
  email: z.string().email("Please enter a valid email address"),
});

export default VerifySchema;