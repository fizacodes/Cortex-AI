import "server-only";

import prisma from "@/lib/prisma";
import { getWorkspaceAccess } from "@/lib/getWorkspaceAccess";

type GetMyTasksInput = {
  workspaceId: string;
};

export async function getMyTasks({ workspaceId }: GetMyTasksInput) {
  try {
    const access = await getWorkspaceAccess(workspaceId);

    if (!access) {
      return null;
    }

    const tasks = await prisma.task.findMany({
      where: {
        assigneeId: access.userId,
        project: {
          workspaceId: access.workspaceId,
        },
      },
      select: {
        id: true,
        title: true,
        description: true,
        type: true,
        status: true,
        priority: true,
        dueDate: true,
        estimatedHours: true,
        project: {
          select: {
            id: true,
            name: true,
          },
        },
        createdBy: {
          select: {
            id: true,
            name: true,
            imageUrl: true,
          },
        },
      },
      orderBy: [
        { dueDate: { sort: "asc", nulls: "last" } },
        { createdAt: "desc" },
      ],
    });

    return tasks;
  } catch (error) {
    console.error("Get my tasks error:", error);
    return null;
  }
}