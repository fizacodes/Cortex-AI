"use server";

import { z } from "zod";
import { revalidatePath } from "next/cache";

import { updateMyTaskStatus } from "@/services/workspace/updateMyTaskStatus";

const updateMyTaskStatusSchema = z.object({
  workspaceId: z.string().min(1),
  taskId: z.string().min(1),
  status: z.enum(["TODO", "IN_PROGRESS", "DONE"]),
});

type ActionResult = {
  success: boolean;
  message: string;
};

export async function updateMyTaskStatusAction(
  input: {
    workspaceId: string;
    taskId: string;
    status: "TODO" | "IN_PROGRESS" | "DONE";
  }
): Promise<ActionResult> {
  const validation = updateMyTaskStatusSchema.safeParse(input);

  if (!validation.success) {
    return {
      success: false,
      message: "Invalid task information.",
    };
  }

  const result = await updateMyTaskStatus(validation.data);

  if (result.success) {
    revalidatePath(
      `/workspace/${validation.data.workspaceId}/my-tasks`
    );
  }

  return result;
}