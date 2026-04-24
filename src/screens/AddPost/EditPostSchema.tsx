import { z } from "zod";

export const EditPostSchema = z.object({
  title: z.string().min(1, "Title of Product is required"),

  price: z
    .string()
    .min(1, "Price is required")
    .regex(/^\d+$/, "Price must be a number"),

  shipping_terms: z
    .array(z.string())
    .min(1, "Please select at least one shipping option"),

  zip_code: z
    .string()
    .min(1, "Zip code is required")
    .regex(/^\d{5}$/, "Zip code must be exactly 5 digits"),

  lat: z.number().min(-90).max(90),
  lng: z.number().min(-180).max(180),

  description: z.string().min(1, "Description is required"),

  //   images: z
  //     .array(z.instanceof(File))
  //     .optional()
  //     .refine(
  //       (files) => !files || files.length <= 10,
  //       "You can upload up to 10 images only"
  //     )
  //     .refine(
  //       (files) =>
  //         !files ||
  //         files.every((file) =>
  //           ["image/jpeg", "image/png", "image/webp"].includes(file.type)
  //         ),
  //       { message: "Only JPG, PNG, or WEBP images are allowed" }
  //     )
  //     .refine(
  //       (files) => !files || files.every((file) => file.size <= 10 * 1024 * 1024),
  //       { message: "Each image must be less than or equal to 10MB" }
  //     ),

  what_include: z.string().optional(),

  category_id: z.string().min(1, "Category is required"),

  term_Options: z.string().min(1, "Please select a term option"),

  agree: z.boolean().refine((v) => v === true, {
    message: "You must agree to the Terms of Service and Privacy Policy",
  }),

  confirm: z.boolean().refine((v) => v === true, {
    message:
      "You must agree that the sale of this item complies with all applicable local, state, and federal laws and regulations.",
  }),
});
