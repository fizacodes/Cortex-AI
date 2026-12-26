
"use server";

import { getCurrentUser } from "@/lib/getCurrentUser";
import { createWorkspaceSchema } from "@/lib/validations/workspace";
import { createWorkspaceService } from "@/services/workspace/createWorkspace";
import type { WorkspaceActionState } from "@/types/response";

type CreateWorkspaceData = {
  workspaceId: string;
};
export async function createWorkspace(
  _prevState: WorkspaceActionState<CreateWorkspaceData>,
  formData: FormData
): Promise<WorkspaceActionState<CreateWorkspaceData>> {
  try {
    // 1. Authenticate user
    const currentUser = await getCurrentUser();

    if (!currentUser) {
      return {
        success: false,
        message: "Please sign in with a verified account.",
        errors: {},
      };
    }

    // 2. Extract and validate input
    const rawData = {
      name: formData.get("name"),
      description: formData.get("description"),
    };

    const validatedFields = createWorkspaceSchema.safeParse(rawData);

    if (!validatedFields.success) {
      return {
        success: false,
        message: "Please fix the validation errors.",
        errors: validatedFields.error.flatten().fieldErrors,
      };
    }

    // 3. Create workspace
    const workspace = await createWorkspaceService(
      currentUser.userId,
      validatedFields.data
    );

    return {
      success: true,
      message: "Workspace created successfully.",
      errors: {},
      data: {
        workspaceId: workspace.id,
      },
    };

  } catch (error) {
    console.error("Create workspace error:", error);

    return {
      success: false,
      message: "Something went wrong while creating your workspace.",
      errors: {},
    };
  }
}
