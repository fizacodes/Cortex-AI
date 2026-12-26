import "server-only";

import prisma from "@/lib/prisma";
import { getWorkspaceAccess } from "@/lib/getWorkspaceAccess";

import type { TaskStatus } from "@/app/generated/prisma/client";

type UpdateMyTaskStatusInput = {
  workspaceId: string;
  taskId: string;
  status: TaskStatus;
};

export async function updateMyTaskStatus({
  workspaceId,
  taskId,
  status,
}: UpdateMyTaskStatusInput) {
  try {
    const access = await getWorkspaceAccess(workspaceId);

    if (!access) {
      return {
        success: false,
        message: "You do not have access to this workspace.",
      };
    }

    const result = await prisma.task.updateMany({
      where: {
        id: taskId,
        assigneeId: access.userId,
        project: {
          workspaceId: access.workspaceId,
        },
      },
      data: {
        status,
      },
    });

    if (result.count === 0) {
      return {
        success: false,
        message: "Task not found or you are not assigned to it.",
      };
    }

    return {
      success: true,
      message: "Task status updated successfully.",
    };
  } catch (error) {
    console.error("Update my task status error:", error);

    return {
      success: false,
      message: "Something went wrong while updating the task.",
    };
  }
}