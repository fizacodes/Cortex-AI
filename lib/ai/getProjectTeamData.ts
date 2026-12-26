
import "server-only";

import prisma from "@/lib/prisma";
import { getCurrentUser } from "@/lib/getCurrentUser";
import { getWorkspaceAccess } from "@/lib/getWorkspaceAccess";

type GetProjectTeamDataParams = {
  workspaceId: string;
  projectId: string;
};

export async function getProjectTeamData({
  workspaceId,
  projectId,
}: GetProjectTeamDataParams) {
  // 1. Verify workspace access
  const access = await getWorkspaceAccess(workspaceId);

  if (!access) {
    return {
      success: false as const,
      message: "Workspace access denied.",
    };
  }

  // 2. Only admins can generate AI recommendations
  if (access.role !== "ADMIN") {
    return {
      success: false as const,
      message: "Only workspace admins can generate AI assignments.",
    };
  }

  // 3. Get authenticated user
  const currentUser = await getCurrentUser();

  if (!currentUser) {
    return {
      success: false as const,
      message: "Authentication required.",
    };
  }

  // 4. Fetch selected project
  const project = await prisma.project.findFirst({
    where: {
      id: projectId,
      workspaceId,
    },
    select: {
      id: true,
      name: true,
      description: true,
      requirements: true,
      status: true,
      priority: true,
      startDate: true,
      dueDate: true,
    },
  });

  if (!project) {
    return {
      success: false as const,
      message: "Project not found.",
    };
  }

  // 5. Fetch workspace members, skills and active workload
  const workspaceMembers = await prisma.workspaceMember.findMany({
    where: {
      workspaceId,
    },
    select: {
      role: true,

      user: {
        select: {
          id: true,
          name: true,
          bio: true,
          jobTitle: true,
          yearsOfExperience: true,

          skills: {
            select: {
              level: true,

              skill: {
                select: {
                  id: true,
                  name: true,
                },
              },
            },
          },

          // All unfinished tasks across this workspace
          assignedTasks: {
            where: {
              status: {
                in: ["TODO", "IN_PROGRESS"],
              },

              project: {
                workspaceId,
              },
            },

            select: {
              id: true,
              title: true,
              status: true,
              priority: true,
              estimatedHours: true,

              project: {
                select: {
                  name: true,
                },
              },
            },
          },
        },
      },
    },
  });

  // 6. Prepare clean data for AI
  const members = workspaceMembers.map((member) => {
    const user = member.user;
    const activeTasks = user.assignedTasks;

    const todoTasks = activeTasks.filter(
      (task) => task.status === "TODO"
    );

    const inProgressTasks = activeTasks.filter(
      (task) => task.status === "IN_PROGRESS"
    );

    const totalEstimatedHours = activeTasks.reduce(
      (total, task) => total + (task.estimatedHours ?? 0),
      0
    );

    return {
      id: user.id,
      name: user.name,
      jobTitle: user.jobTitle,
      bio: user.bio,
      yearsOfExperience: user.yearsOfExperience,
      role: member.role,

      skills: user.skills.map((item) => ({
        id: item.skill.id,
        name: item.skill.name,
        level: item.level,
      })),

      workload: {
        totalActiveTasks: activeTasks.length,
        todoTasks: todoTasks.length,
        inProgressTasks: inProgressTasks.length,
        totalEstimatedHours,

        tasks: activeTasks.map((task) => ({
          id: task.id,
          title: task.title,
          status: task.status,
          priority: task.priority,
          estimatedHours: task.estimatedHours,
          projectName: task.project.name,
        })),
      },
    };
  });

  // 7. Return structured project and team information
  return {
    success: true as const,

    data: {
      project,
      members,
      teamSummary: {
        totalMembers: members.length,

        totalActiveTasks: members.reduce(
          (total, member) =>
            total + member.workload.totalActiveTasks,
          0
        ),

        totalEstimatedHours: members.reduce(
          (total, member) =>
            total + member.workload.totalEstimatedHours,
          0
        ),
      },
    },
  };
}
