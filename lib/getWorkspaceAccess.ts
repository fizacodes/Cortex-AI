
import "server-only";

import prisma from "@/lib/prisma";
import { getCurrentUser } from "@/lib/getCurrentUser";

export async function getWorkspaceAccess(workspaceId: string) {
  // 1. Get authenticated user
  const user = await getCurrentUser();

  if (!user) {
    return null;
  }

  const userId = user.userId;

  // 2. Find workspace and user's membership
  const workspace = await prisma.workspace.findUnique({
    where: {
      id: workspaceId,
    },
    select: {
      id: true,
      name: true,
      description: true,
      imageUrl: true,
      ownerId: true,

      members: {
        where: {
          userId,
        },
        select: {
          role: true,
        },
      },
    },
  });

  if (!workspace) {
    return null;
  }

  // 3. Check ownership and membership
  const isOwner = workspace.ownerId === userId;
  const membership = workspace.members[0];

  if (!isOwner && !membership) {
    return null;
  }

  // 4. Determine effective role
  const role = isOwner ? "ADMIN" : membership.role;

  // 5. Return workspace access information
  return {
    userId,
    workspaceId: workspace.id,

    workspace: {
      id: workspace.id,
      name: workspace.name,
      description: workspace.description,
      imageUrl: workspace.imageUrl,
    },

    role,
    isOwner,
    isProfileComplete: user.isProfileComplete,
  };
}
