
"use server";

import { headers } from "next/headers";

import { auth } from "@/lib/auth";
import { acceptInvitation } from "@/services/workspace/acceptInvitation";

export type AcceptInvitationState = {
  success: boolean;
  message: string;
  workspaceId?: string;
};

export async function acceptInvitationAction(
  prevState: AcceptInvitationState,
  formData: FormData
): Promise<AcceptInvitationState> {

  // 1. Get current session
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session?.user) {
    return {
      success: false,
      message: "Please sign in to accept this invitation.",
    };
  }

  // 2. Check email verification
  if (!session.user.emailVerified) {
    return {
      success: false,
      message: "Please verify your email before accepting this invitation.",
    };
  }

  // 3. Extract invitation token
  const token = String(formData.get("token") ?? "").trim();

  if (!token) {
    return {
      success: false,
      message: "Invitation token is missing.",
    };
  }

  // 4. Call acceptance service
  return await acceptInvitation({
    token,
    userId: session.user.id,
    userEmail: session.user.email,
  });
}
