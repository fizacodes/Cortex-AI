
import "server-only";

import prisma from "@/lib/prisma";
import { getWorkspaceAccess } from "@/lib/getWorkspaceAccess";

export async function getWorkspaceAiProjects(
  workspaceId: string
) {
  const access = await getWorkspaceAccess(workspaceId);

  if (!access || access.role !== "ADMIN") {
    return null;
  }

  const projects = await prisma.project.findMany({
    where: {
      workspaceId,
    },
    select: {
      id: true,
      name: true,
      description: true,
      requirements: true,
      status: true,
      priority: true,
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
