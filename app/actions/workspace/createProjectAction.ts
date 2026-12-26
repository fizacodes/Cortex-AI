
"use server";

import { revalidatePath } from "next/cache";

import { projectSchema } from "@/lib/validations/project";
import { createProject } from "@/services/workspace/createProject";
export type CreateProjectActionState = {
  success: boolean;
  message: string;
  errors: Record<string, string[] | undefined>;
};

export async function createProjectAction(
  workspaceId: string,
  _prevState: CreateProjectActionState,
  formData: FormData
): Promise<CreateProjectActionState> {
  // 1. Extract form data
  const rawData = {
    name: formData.get("name"),
    description: formData.get("description"),
    requirements: formData.get("requirements"),
    priority: formData.get("priority"),
    startDate: formData.get("startDate"),
    dueDate: formData.get("dueDate"),
  };

  // 2. Validate using Zod
  const validation = projectSchema.safeParse(rawData);

  if (!validation.success) {
    return {
      success: false,
      message: "Please correct the errors below.",
      errors: validation.error.flatten().fieldErrors,
    };
  }

  // 3. Create project
  try {
    const result = await createProject(
      workspaceId,
      validation.data
    );

    if (!result.success) {
      return {
        success: false,
        message: result.message,
        errors: {},
      };
    }

    // 4. Revalidate workspace project pages
    revalidatePath(`/workspace/${workspaceId}`);
    revalidatePath(`/workspace/${workspaceId}/projects`);

    return {
      success: true,
      message: "Project created successfully!",
      errors: {},
    };
  } catch {
    return {
      success: false,
      message: "Something went wrong while creating the project.",
      errors: {},
    };
  }
}
