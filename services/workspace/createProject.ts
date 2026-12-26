
import "server-only";

import prisma from "@/lib/prisma";
import { getWorkspaceAccess } from "@/lib/getWorkspaceAccess";
import type { ProjectInput } from "@/lib/validations/project";

export async function createProject(
  workspaceId: string,
  data: ProjectInput
) {
  // 1. Verify workspace access
  const access = await getWorkspaceAccess(workspaceId);

  if (!access) {
    return {
      success: false,
      message: "You don't have access to this workspace.",
      project: null,
    };
  }

  // 2. Only ADMIN can create projects
  if (access.role !== "ADMIN") {
    return {
      success: false,
      message: "Only workspace admins can create projects.",
      project: null,
    };
  }

  // 3. Create project
  const project = await prisma.project.create({
    data: {
      name: data.name,
      description: data.description,
      requirements: data.requirements,
      priority: data.priority,
      startDate: data.startDate,
      dueDate: data.dueDate,

      workspaceId,
      createdById: access.userId,
    },
  });

  return {
    success: true,
    message: "Project created successfully.",
    project,
  };
}
