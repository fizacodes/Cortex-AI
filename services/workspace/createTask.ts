
import "server-only";

import prisma from "@/lib/prisma";
import type { CreateTaskInput } from "@/lib/validations/task";

type CreateTaskServiceInput = {
  workspaceId: string;
  projectId: string;
  userId: string;
  data: CreateTaskInput;
};

export async function createTask({
  workspaceId,
  projectId,
  userId,
  data,
}: CreateTaskServiceInput) {
  // 1. Verify project belongs to workspace
  const project = await prisma.project.findFirst({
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
      success: false,
      message: "Project not found in this workspace.",
    };
  }

  // 2. Verify assignee belongs to workspace
  if (data.assigneeId) {
    const membership = await prisma.workspaceMember.findUnique({
      where: {
        workspaceId_userId: {
          workspaceId,
          userId: data.assigneeId,
        },
      },
      select: {
        id: true,
      },
    });

    if (!membership) {
      return {
        success: false,
        message: "Selected user is not a member of this workspace.",
      };
    }
  }

  // 3. Create task
  await prisma.task.create({
    data: {
      title: data.title,
      description: data.description || null,
      type: data.type,
      priority: data.priority,
      status: "TODO",

      dueDate: data.dueDate
        ? new Date(`${data.dueDate}T00:00:00.000Z`)
        : null,

      estimatedHours: data.estimatedHours ?? null,

      projectId: project.id,
      createdById: userId,
      assigneeId: data.assigneeId ?? null,
    },
  });

  return {
    success: true,
    message: "Task created successfully!",
  };
}
