import { z } from "zod";

export const sendInvitationSchema = z.object({
  email: z
    .string()
    .trim()
    .toLowerCase()
    .min(1, "Email is required")
    .email("Please enter a valid email address")
    .max(254, "Email address is too long"),
});

export type SendInvitationInput = z.infer<
  typeof sendInvitationSchema
>;