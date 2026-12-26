
import "server-only";

import prisma from "@/lib/prisma";
import { getWorkspaceAccess } from "@/lib/getWorkspaceAccess";

export async function getWorkspaceMembers(workspaceId: string) {
  // Check workspace access
  const access = await getWorkspaceAccess(workspaceId);

  if (!access) {
    return null;
  }

  // Fetch workspace members
  const members = await prisma.workspaceMember.findMany({
    where: {
      workspaceId,
    },
    select: {
      user: {
        select: {
          id: true,
          name: true,
          email: true,
          imageUrl: true,
          jobTitle: true,
        },
      },
      role: true,
    },
    orderBy: {
      joinedAt: "asc",
    },
  });

  return members.map((member) => ({
    ...member.user,
    role: member.role,
  }));
}
