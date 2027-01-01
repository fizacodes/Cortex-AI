
import "server-only";

import prisma from "@/lib/prisma";
import { getWorkspaceAccess } from "@/lib/getWorkspaceAccess";

export async function getWorkspaceProjects(workspaceId: string) {
  // 1. Check workspace access
  const access = await getWorkspaceAccess(workspaceId);

  if (!access) {
    return null;
  }

  // 2. Fetch projects with creator information and task counts
  const projects = await prisma.project.findMany({
    where: {
      workspaceId,
    },
    include: {
      createdBy: {
        select: {
          id: true,
          name: true,
          imageUrl: true,
        },
      },
      _count: {
        select: {
          tasks: true,
        },
      },
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  return projects;
}
