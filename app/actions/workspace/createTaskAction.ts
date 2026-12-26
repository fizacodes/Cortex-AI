
"use server";

import { headers } from "next/headers";
import { revalidatePath } from "next/cache";

import { auth } from "@/lib/auth";
import { getWorkspaceAccess } from "@/lib/getWorkspaceAccess";
import { createTask } from "@/services/workspace/createTask";

import {
  createTaskSchema,
  type CreateTaskInput,
} from "@/lib/validations/task";

type TaskFieldErrors = Partial<
  Record<keyof CreateTaskInput, string[]>
>;

export type CreateTaskActionState = {
  success: boolean;
  message: string;
  errors: TaskFieldErrors;
};

export async function createTaskAction(
  workspaceId: string,
  projectId: string,
  _prevState: CreateTaskActionState,
  formData: FormData
): Promise<CreateTaskActionState> {
  // 1. Authenticate user
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session?.user || !session.user.emailVerified) {
    return {
      success: false,
      message: "Please sign in to continue.",
      errors: {},
    };
  }

  // 2. Check workspace access
  const access = await getWorkspaceAccess(workspaceId);

  if (!access) {
    return {
      success: false,
      message: "You don't have access to this workspace.",
      errors: {},
    };
  }

  // 3. Check admin permission
  if (access.role !== "ADMIN") {
    return {
      success: false,
      message: "Only workspace admins can create tasks.",
      errors: {},
    };
  }

  // 4. Validate form data
  const validatedFields = createTaskSchema.safeParse(
    Object.fromEntries(formData.entries())
  );

  if (!validatedFields.success) {
    return {
      success: false,
      message: "Please fix the validation errors.",
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  // 5. Call task creation service
  const result = await createTask({
    workspaceId,
    projectId,
    userId: session.user.id,
    data: validatedFields.data,
  });

  if (!result.success) {
    return {
      success: false,
      message: result.message,
      errors: {},
    };
  }

  // 6. Revalidate project page
  revalidatePath(
    `/workspace/${workspaceId}/projects/${projectId}`
  );

  return {
    success: true,
    message: "Task created successfully!",
    errors: {},
  };
}
