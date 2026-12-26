
"use server";

import { z } from "zod";
import { revalidatePath } from "next/cache";

import { deleteProject } from "@/services/workspace/deleteProject";
const deleteProjectSchema = z.object({
  projectId: z.string().min(1, "Project ID is required."),
  workspaceId: z.string().min(1, "Workspace ID is required."),
});

type DeleteProjectActionResult = {
  success: boolean;
  message: string;
};

export async function deleteProjectAction(
  input: {
    projectId: string;
    workspaceId: string;
  }
): Promise<DeleteProjectActionResult> {
  const validation = deleteProjectSchema.safeParse(input);

  if (!validation.success) {
    return {
      success: false,
      message: "Invalid project information.",
    };
  }

  const result = await deleteProject(validation.data);

  if (result.success) {
    revalidatePath(`/workspace/${validation.data.workspaceId}/projects`);
  }

  return result;
}
