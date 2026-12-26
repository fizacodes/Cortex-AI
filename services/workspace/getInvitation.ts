
import "server-only";

import { createHash } from "node:crypto";
import prisma from "@/lib/prisma";
import { WorkspaceRole } from "@/app/generated/prisma/enums";

type GetInvitationResult =
  | {
      success: true;
      invitation: {
        id: string;
        email: string;
        role: WorkspaceRole;
        workspaceId: string;
        workspaceName: string;
        inviterName: string;
        expiresAt: Date;
      };
    }
  | {
      success: false;
      message: string;
    };

export async function getInvitation(
  token: string
): Promise<GetInvitationResult> {
  try {
    // 1. Validate token
    if (!token) {
      return {
        success: false,
        message: "Invalid invitation link.",
      };
    }

    // 2. Hash token
    const tokenHash = createHash("sha256")
      .update(token)
      .digest("hex");

    // 3. Find invitation
    const invitation = await prisma.invitation.findUnique({
      where: {
        tokenHash,
      },
      select: {
        id: true,
        email: true,
        role: true,
        workspaceId: true,
        status: true,
        expiresAt: true,

        workspace: {
          select: {
            name: true,
          },
        },

        invitedBy: {
          select: {
            name: true,
          },
        },
      },
    });

    // 4. Check invitation existence
    if (!invitation) {
      return {
        success: false,
        message: "Invalid invitation link.",
      };
    }

    // 5. Check invitation status
    if (invitation.status !== "PENDING") {
      return {
        success: false,
        message: "This invitation is no longer available.",
      };
    }

    // 6. Check expiration
    if (invitation.expiresAt <= new Date()) {
      await prisma.invitation.updateMany({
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

    // 7. Return invitation details
    return {
      success: true,
      invitation: {
        id: invitation.id,
        email: invitation.email,
        role: invitation.role,
        workspaceId: invitation.workspaceId,
        workspaceName: invitation.workspace.name,
        inviterName: invitation.invitedBy.name,
        expiresAt: invitation.expiresAt,
      },
    };
  } catch (error) {
    console.error("Get invitation error:", error);

    return {
      success: false,
      message: "Unable to retrieve invitation.",
    };
  }
}
