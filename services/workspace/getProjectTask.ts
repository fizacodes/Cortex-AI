
import "server-only";

import prisma from "@/lib/prisma";

export async function getProjectTasks(
  workspaceId: string,
  projectId: string
) {
  const tasks = await prisma.task.findMany({
    where: {
      projectId,
      project: {
        is: {
          workspaceId,
        },
      },
    },

    include: {
      assignee: {
        select: {
          id: true,
          name: true,
          email: true,
          imageUrl: true,
          jobTitle: true,
        },
      },
    },

    orderBy: {
      createdAt: "desc",
    },
  });

  return tasks;
}
