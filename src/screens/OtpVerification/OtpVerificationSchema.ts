import { z } from "zod";

const OtpVerificationSchema = z
  .object({
    otp: z
      .string()
      .length(4, "OTP must be 6 digits")
      .regex(/^\d+$/, "OTP must contain only numbers"),

    confirmOtp: z
      .string()
      .length(4, "Confirm OTP must be 6 digits")
      .regex(/^\d+$/, "Confirm OTP must contain only numbers"),
  })
  .refine((data) => data.otp === data.confirmOtp, {
    message: "OTP and Confirm OTP must match",
    path: ["confirmOtp"], // error confirmOtp field pe show hoga
  });

export default OtpVerificationSchema;
