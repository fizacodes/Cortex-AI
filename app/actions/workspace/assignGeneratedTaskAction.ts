
"use server";

import { z } from "zod";

import prisma from "@/lib/prisma";
import { getCurrentUser } from "@/lib/getCurrentUser";
import { getWorkspaceAccess } from "@/lib/getWorkspaceAccess";

const assignTasksSchema = z.object({
  workspaceId: z.string().min(1),
  projectId: z.string().min(1),

  tasks: z.array(
    z.object({
      title: z.string().min(3).max(150),
      description: z.string().min(5).max(2000),

      type: z.enum([
        "TASK",
        "BUG",
        "FEATURE",
        "IMPROVEMENT",
        "OTHER",
      ]),

      priority: z.enum(["LOW", "MEDIUM", "HIGH"]),

      estimatedHours: z.number().positive().max(1000),

      assigneeId: z.string().min(1),
    })
  ).min(1).max(20),
});

type AssignTasksResult = {
  success: boolean;
  message: string;
  count?: number;
};

export async function assignGeneratedTasksAction(
  input: unknown
): Promise<AssignTasksResult> {
  try {
    // 1. Validate input
    const validation = assignTasksSchema.safeParse(input);

    if (!validation.success) {
      return {
        success: false,
        message: "Invalid task information. Please review your tasks.",
      };
    }

    const { workspaceId, projectId, tasks } = validation.data;

    // 2. Verify workspace access
    const access = await getWorkspaceAccess(workspaceId);

    if (!access) {
      return {
        success: false,
        message: "Workspace access denied.",
      };
    }

    if (access.role !== "ADMIN") {
      return {
        success: false,
        message: "Only workspace admins can assign AI-generated tasks.",
      };
    }

    // 3. Get authenticated user
    const currentUser = await getCurrentUser();

    if (!currentUser) {
      return {
        success: false,
        message: "Authentication required.",
      };
    }

    // 4. Collect unique assigned member IDs
    const assigneeIds = [
      ...new Set(tasks.map((task) => task.assigneeId)),
    ];

    // 5. Save all tasks atomically
    const result = await prisma.$transaction(async (tx) => {
      // Verify project still belongs to workspace
      const project = await tx.project.findFirst({
        where: {
          id: projectId,
          workspaceId,
        },
        select: {
          id: true,
        },
      });

      if (!project) {
        return {
          success: false as const,
          message: "Project not found in this workspace.",
        };
      }

      // Verify every assigned user is still a workspace member
      const memberships = await tx.workspaceMember.findMany({
        where: {
          workspaceId,
          userId: {
            in: assigneeIds,
          },
        },
        select: {
          userId: true,
        },
      });

      const validMemberIds = new Set(
        memberships.map((member) => member.userId)
      );

      const allMembersValid = assigneeIds.every(
        (id) => validMemberIds.has(id)
      );

      if (!allMembersValid) {
        return {
          success: false as const,
          message: "One or more assigned members are no longer in this workspace.",
        };
      }

      // Create all tasks
      const created = await tx.task.createMany({
        data: tasks.map((task, index) => ({
          title: task.title,
          description: task.description,
          type: task.type,
          priority: task.priority,
          estimatedHours: task.estimatedHours,

          status: "TODO",
          isAiGenerated: true,

          order: index,

          projectId,
          createdById: currentUser.userId,
          assigneeId: task.assigneeId,
        })),
      });

      return {
        success: true as const,
        count: created.count,
      };
    });

    if (!result.success) {
      return {
        success: false,
        message: result.message,
      };
    }

    return {
      success: true,
      message: `${result.count} tasks have been successfully assigned to your team.`,
      count: result.count,
    };
  } catch (error) {
    console.error("Assign Generated Tasks Error:", error);

    return {
      success: false,
      message: "Unable to assign tasks. Please try again.",
    };
  }
}
