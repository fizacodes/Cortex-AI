
import "server-only";

import { randomBytes, createHash } from "crypto";

import prisma from "@/lib/prisma";
import { getWorkspaceAccess } from "@/lib/getWorkspaceAccess";

const INVITATION_EXPIRY_DAYS = 7;

type SendInvitationResult = {
  success: boolean;
  message: string;
  token?: string;
  invitationId?: string;
  workspaceName?: string;
};;

export async function sendInvitation(
  workspaceId: string,
  email: string
): Promise<SendInvitationResult> {
  // 1. Verify workspace access
  const access = await getWorkspaceAccess(workspaceId);

  if (!access) {
    return {
      success: false,
      message: "You don't have access to this workspace.",
    };
  }

  // 2. Only ADMIN can invite members
  if (access.role !== "ADMIN") {
    return {
      success: false,
      message: "Only workspace admins can send invitations.",
    };
  }

  // 3. Normalize email
  const normalizedEmail = email.trim().toLowerCase();

  // 4. Check existing membership
  const existingMember = await prisma.workspaceMember.findFirst({
    where: {
      workspaceId: access.workspace.id,
      user: {
        email: normalizedEmail,
      },
    },
  });

  if (existingMember) {
    return {
      success: false,
      message: "This user is already a workspace member.",
    };
  }

  // 5. Check existing pending invitation
  const existingInvitation = await prisma.invitation.findFirst({
    where: {
      workspaceId: access.workspace.id,
      email: normalizedEmail,
      status: "PENDING",
      expiresAt: {
        gt: new Date(),
      },
    },
  });

  if (existingInvitation) {
    return {
      success: false,
      message: "An invitation has already been sent to this email.",
    };
  }

  // 6. Generate secure random token
  const rawToken = randomBytes(32).toString("hex");

  // 7. Hash token using SHA-256
  const hashedToken = createHash("sha256")
    .update(rawToken)
    .digest("hex");

  // 8. Calculate expiry (7 days)
  const expiresAt = new Date();
  expiresAt.setDate(
    expiresAt.getDate() + INVITATION_EXPIRY_DAYS
  );

  // 9. Create invitation
const invitation = await prisma.invitation.create({
  data: {
    workspaceId: access.workspace.id,
    invitedById: access.userId,
    email: normalizedEmail,
    tokenHash: hashedToken,
    role: "MEMBER",
    status: "PENDING",
    expiresAt,
  },
});

return {
  success: true,
  message: "Invitation created successfully.",
  token: rawToken,
  invitationId: invitation.id,
  workspaceName: access.workspace.name,
};
}
