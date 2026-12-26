
"use server";

import { z } from "zod";

import prisma from "@/lib/prisma";
import { sendInvitation } from "@/services/workspace/sendInvitation";
import { sendInvitationEmail } from "@/services/workspace/sendInvitationEmail";

import type { WorkspaceActionState } from "@/types/response";

const invitationSchema = z.object({
  workspaceId: z.string().min(1, "Workspace is required."),
  email: z.string().trim().email("Enter a valid email address."),
});

export async function sendInvitationAction(
  _prevState: WorkspaceActionState,
  formData: FormData
): Promise<WorkspaceActionState> {
  // 1. Validate form data
  const validatedFields = invitationSchema.safeParse({
    workspaceId: formData.get("workspaceId"),
    email: formData.get("email"),
  });

  if (!validatedFields.success) {
    return {
      success: false,
      message: validatedFields.error.issues[0]?.message ?? "Invalid input.",
      errors: {},
    };
  }

  const { workspaceId, email } = validatedFields.data;

  // 2. Check application URL
  const appUrl = process.env.NEXT_PUBLIC_APP_URL;

  if (!appUrl) {
    return {
      success: false,
      message: "Application URL is not configured.",
      errors: {},
    };
  }

  try {
    // 3. Create invitation
    const result = await sendInvitation(workspaceId, email);

    if (!result.success) {
      return {
        success: false,
        message: result.message,
        errors: {},
      };
    }

    if (!result.token || !result.invitationId || !result.workspaceName) {
      return {
        success: false,
        message: "Unable to generate invitation details.",
        errors: {},
      };
    }

    // 4. Construct invitation URL
    const invitationUrl = new URL(
      `/workspace/invite/${encodeURIComponent(result.token)}`,
      appUrl
    ).toString();

    // 5. Send invitation email
    try {
      await sendInvitationEmail({
        email,
        workspaceName: result.workspaceName,
        invitationUrl,
      });
    } catch (error) {
      console.error("Invitation email error:", error);

      // Revoke invitation if email sending fails
      await prisma.invitation.update({
        where: {
          id: result.invitationId,
        },
        data: {
          status: "REVOKED",
        },
      });

      return {
        success: false,
        message: "Failed to send invitation email. Please try again.",
        errors: {},
      };
    }

    // 6. Return success
    return {
      success: true,
      message: `Invitation sent successfully to ${email}.`,
      errors: {},
    };
  } catch (error) {
    console.error("Send invitation error:", error);

    return {
      success: false,
      message: "Something went wrong while sending the invitation.",
      errors: {},
    };
  }
}
