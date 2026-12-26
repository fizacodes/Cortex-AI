
import "server-only";

import prisma from "@/lib/prisma";
import { getWorkspaceAccess } from "@/lib/getWorkspaceAccess";

type DeleteTaskParams = {
  taskId: string;
  workspaceId: string;
};

export async function deleteTask({
  taskId,
  workspaceId,
}: DeleteTaskParams) {
  try {
    // 1. Check workspace access
    const access = await getWorkspaceAccess(workspaceId);

    if (!access) {
      return {
        success: false,
        message: "You are not authorized to access this workspace.",
      };
    }

    // 2. Only admins can delete tasks
    if (access.role !== "ADMIN") {
      return {
        success: false,
        message: "Only workspace admins can delete tasks.",
      };
    }

    // 3. Delete only if the task belongs to this workspace
    const result = await prisma.task.deleteMany({
      where: {
        id: taskId,
        project: {
          workspaceId,
        },
      },
    });

    if (result.count === 0) {
      return {
        success: false,
        message: "Task not found.",
      };
    }

    return {
      success: true,
      message: "Task deleted successfully.",
    };
  } catch (error) {
    console.error("Delete task error:", error);

    return {
      success: false,
      message: "Something went wrong while deleting the task.",
    };
  }
}
