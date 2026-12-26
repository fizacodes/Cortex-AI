
"use server";

import { z } from "zod";
import { revalidatePath } from "next/cache";

import { deleteTask } from "@/services/workspace/deleteTask";

const deleteTaskSchema = z.object({
  taskId: z.string().min(1, "Task ID is required."),
  workspaceId: z.string().min(1, "Workspace ID is required."),
});

type DeleteTaskActionParams = {
  taskId: string;
  workspaceId: string;
};

export async function deleteTaskAction({
  taskId,
  workspaceId,
}: DeleteTaskActionParams) {
  // 1. Validate input
  const validation = deleteTaskSchema.safeParse({
    taskId,
    workspaceId,
  });

  if (!validation.success) {
    return {
      success: false,
      message: "Invalid task information.",
    };
  }

  // 2. Call delete service
  const result = await deleteTask(validation.data);

  // 3. Refresh tasks page after successful deletion
  if (result.success) {
    revalidatePath(`/workspace/${workspaceId}/tasks`);
  }

  return result;
}
