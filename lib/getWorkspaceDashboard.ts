
import "server-only";

import prisma from "@/lib/prisma";
import { getWorkspaceAccess } from "@/lib/getWorkspaceAccess";

export async function getWorkspaceDashboard(workspaceId: string) {
  const access = await getWorkspaceAccess(workspaceId);

  if (!access) {
    return null;
  }

  const userId = access.userId;

  // Current week: Monday to Sunday
  const today = new Date();

  const startOfWeek = new Date(
    today.getFullYear(),
    today.getMonth(),
    today.getDate()
  );

  startOfWeek.setDate(
    startOfWeek.getDate() - ((startOfWeek.getDay() + 6) % 7)
  );

  const endOfWeek = new Date(startOfWeek);
  endOfWeek.setDate(endOfWeek.getDate() + 7);

  const [
    totalProjects,
    activeProjects,
    totalTasks,
    taskStatusGroups,
    recentProjects,
    myTasks,
    completedThisWeek,
  ] = await Promise.all([
    // Total projects
    prisma.project.count({
      where: { workspaceId },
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
        project: { workspaceId },
      },
    }),

    // Task status distribution
    prisma.task.groupBy({
      by: ["status"],
      where: {
        project: { workspaceId },
      },
      _count: {
        _all: true,
      },
    }),

    // Recent projects
    prisma.project.findMany({
      where: { workspaceId },
      orderBy: { updatedAt: "desc" },
      take: 5,
      select: {
        id: true,
        name: true,
        description: true,
        status: true,
        priority: true,
        updatedAt: true,
        _count: {
          select: { tasks: true },
        },
      },
    }),

    // Tasks assigned to current user
    prisma.task.findMany({
      where: {
        assigneeId: userId,
        project: { workspaceId },
      },
      orderBy: { updatedAt: "desc" },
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

    // Tasks completed during the current week
    prisma.task.findMany({
      where: {
        status: "DONE",
        completedAt: {
          gte: startOfWeek,
          lt: endOfWeek,
        },
        project: { workspaceId },
      },
      select: {
        completedAt: true,
      },
    }),
  ]);

  // Convert status groups into chart-friendly data
  const statusCounts = {
    todo: 0,
    inProgress: 0,
    done: 0,
  };

  for (const group of taskStatusGroups) {
    if (group.status === "TODO") {
      statusCounts.todo = group._count._all;
    }

    if (group.status === "IN_PROGRESS") {
      statusCounts.inProgress = group._count._all;
    }

    if (group.status === "DONE") {
      statusCounts.done = group._count._all;
    }
  }

  // Build Monday-Sunday activity data
  const weeklyActivity = Array.from({ length: 7 }, (_, index) => {
    const date = new Date(startOfWeek);
    date.setDate(date.getDate() + index);

    const day = date.toLocaleDateString("en-US", {
      weekday: "short",
    });

    const completed = completedThisWeek.filter((task) => {
      if (!task.completedAt) return false;

      return (
        task.completedAt.getFullYear() === date.getFullYear() &&
        task.completedAt.getMonth() === date.getMonth() &&
        task.completedAt.getDate() === date.getDate()
      );
    }).length;

    return { day, completed };
  });

  return {
    access,

    stats: {
      totalProjects,
      activeProjects,
      totalTasks,
      completedTasks: statusCounts.done,
    },

    taskStatus: statusCounts,
    weeklyActivity,

    recentProjects,
    myTasks,
  };
}
