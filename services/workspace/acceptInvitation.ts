
import "server-only";

import { createHash } from "crypto";

import prisma from "@/lib/prisma";

type AcceptInvitationInput = {
  token: string;
  userId: string;
  userEmail: string;
};

type AcceptInvitationResult = {
  success: boolean;
  message: string;
  workspaceId?: string;
};

export async function acceptInvitation(
  data: AcceptInvitationInput
): Promise<AcceptInvitationResult> {
  try {
    // 1. Hash the invitation token
    const tokenHash = createHash("sha256")
      .update(data.token)
      .digest("hex");

    const now = new Date();

    // 2. Perform acceptance in a transaction
    const result = await prisma.$transaction(async (tx) => {
      // Find a valid pending invitation
      const invitation = await tx.invitation.findUnique({
        where: {
          tokenHash,
        },
      });

      if (!invitation) {
        return {
          success: false,
          message: "Invalid invitation.",
        };
      }

      if (invitation.status !== "PENDING") {
        return {
          success: false,
          message: "This invitation is no longer available.",
        };
      }

      if (invitation.expiresAt <= now) {
        await tx.invitation.updateMany({
          where: {
            id: invitation.id,
            status: "PENDING",
          },
          data: {
            status: "EXPIRED",
          },
        });

        return {
          success: false,
          message: "This invitation has expired.",
        };
      }

      // Verify invited email
      if (
        invitation.email.toLowerCase() !==
        data.userEmail.trim().toLowerCase()
      ) {
        return {
          success: false,
          message: "Your account email does not match this invitation.",
        };
      }

      // Check existing membership
      const existingMembership =
        await tx.workspaceMember.findUnique({
          where: {
            workspaceId_userId: {
              workspaceId: invitation.workspaceId,
              userId: data.userId,
            },
          },
        });

      if (existingMembership) {
        return {
          success: false,
          message: "You are already a member of this workspace.",
        };
      }

      // Atomically claim the pending invitation
      const claimedInvitation = await tx.invitation.updateMany({
        where: {
          id: invitation.id,
          status: "PENDING",
          expiresAt: {
            gt: now,
          },
        },
        data: {
          status: "ACCEPTED",
          acceptedAt: now,
        },
      });

      if (claimedInvitation.count !== 1) {
        return {
          success: false,
          message: "This invitation is no longer available.",
        };
      }

      // Create workspace membership
      await tx.workspaceMember.create({
        data: {
          workspaceId: invitation.workspaceId,
          userId: data.userId,
          role: "MEMBER",
        },
      });

      return {
        success: true,
        message: "Invitation accepted successfully.",
        workspaceId: invitation.workspaceId,
      };
    });

    return result;

  } catch (error) {
    console.error("Accept invitation service error:", error);

    return {
      success: false,
      message: "Unable to accept this invitation. Please try again.",
    };
  }
}
