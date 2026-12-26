
import "server-only";

import prisma from "@/lib/prisma";
import { getWorkspaceAccess } from "@/lib/getWorkspaceAccess";

export async function removeWorkspaceMember(
  workspaceId: string,
  memberId: string
) {
  // Check workspace access
  const access = await getWorkspaceAccess(workspaceId);

  if (!access) {
    return {
      success: false,
      message: "Workspace access denied.",
    };
  }

  // Only admin can remove members
  if (access.role !== "ADMIN") {
    return {
      success: false,
      message: "Only admins can remove workspace members.",
    };
  }

  // Prevent removing the workspace owner
  if (memberId === access.userId) {
    return {
      success: false,
      message: "You cannot remove yourself.",
    };
  }

  // Find target membership
  const membership = await prisma.workspaceMember.findUnique({
    where: {
      workspaceId_userId: {
        workspaceId,
        userId: memberId,
      },
    },
    select: {
      userId: true,
      role: true,
    },
  });

  if (!membership) {
    return {
      success: false,
      message: "Member not found in this workspace.",
    };
  }

  // Prevent removing another admin
  if (membership.role === "ADMIN") {
    return {
      success: false,
      message: "Admins cannot be removed.",
    };
  }

  // Remove workspace membership only
  await prisma.workspaceMember.delete({
    where: {
      workspaceId_userId: {
        workspaceId,
        userId: memberId,
      },
    },
  });

  return {
    success: true,
    message: "Member removed successfully.",
  };
}
