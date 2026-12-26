
import "server-only";

import prisma from "@/lib/prisma";
import { getWorkspaceAccess } from "@/lib/getWorkspaceAccess";

export async function getWorkspaceDashboard(workspaceId: string) {
  // 1. Verify workspace access
  const access = await getWorkspaceAccess(workspaceId);

  if (!access) {
    return null;
  }

  const userId = access.userId;

  // 2. Fetch dashboard data
  const [
    totalProjects,
    activeProjects,
    totalTasks,
    completedTasks,
    recentProjects,
    myTasks,
  ] = await Promise.all([
    // Total projects
    prisma.project.count({
      where: {
        workspaceId,
      },
    }),

    // Active projects
    prisma.project.count({
      where: {
        workspaceId,
        status: "ACTIVE",
      },
    }),

    // Total tasks
    prisma.task.count({
      where: {
        project: {
          workspaceId,
        },
      },
    }),

    // Completed tasks
    prisma.task.count({
      where: {
        status: "DONE",
        project: {
          workspaceId,
        },
      },
    }),

    // Recent projects
    prisma.project.findMany({
      where: {
        workspaceId,
      },
      orderBy: {
        updatedAt: "desc",
      },
      take: 5,
      select: {
        id: true,
        name: true,
        description: true,
        status: true,
        priority: true,
        updatedAt: true,
        _count: {
          select: {
            tasks: true,
          },
        },
      },
    }),

    // Tasks assigned to current user
    prisma.task.findMany({
      where: {
        assigneeId: userId,
        project: {
          workspaceId,
        },
      },
      orderBy: {
        updatedAt: "desc",
      },
      take: 5,
      select: {
        id: true,
        title: true,
        description: true,
        status: true,
        priority: true,
        dueDate: true,
        updatedAt: true,
        project: {
          select: {
            id: true,
            name: true,
          },
        },
      },
    }),
  ]);

  // 3. Return dashboard data
  return {
    access,

    stats: {
      totalProjects,
      activeProjects,
      totalTasks,
      completedTasks,
    },

    recentProjects,
    myTasks,
  };
}
