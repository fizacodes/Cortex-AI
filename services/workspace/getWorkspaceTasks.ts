
import prisma from "@/lib/prisma";
import { getWorkspaceAccess } from "@/lib/getWorkspaceAccess";

export async function getWorkspaceTasks(workspaceId: string) {
  // Check workspace access
  const access = await getWorkspaceAccess(workspaceId);

  if (!access) {
    return null;
  }

  // Fetch tasks based on workspace role
  const tasks = await prisma.task.findMany({
    where: {
      project: {
        workspaceId,
      },

      // Members only see their assigned tasks.
      // Admins see all workspace tasks.
      ...(access.role === "MEMBER"
        ? {
            assigneeId: access.userId,
          }
        : {}),
    },

    include: {
      project: {
        select: {
          id: true,
          name: true,
        },
      },

      assignee: {
        select: {
          id: true,
          name: true,
          email: true,
          imageUrl: true,
        },
      },

      createdBy: {
        select: {
          id: true,
          name: true,
          email: true,
        },
      },
    },

    orderBy: [
      {
        createdAt: "desc",
      },
    ],
  });

  return tasks;
}
