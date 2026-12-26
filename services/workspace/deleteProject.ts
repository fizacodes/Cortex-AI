

import prisma from "@/lib/prisma";
import { getWorkspaceAccess } from "@/lib/getWorkspaceAccess";

type DeleteProjectInput = {
  projectId: string;
  workspaceId: string;
};

type DeleteProjectResult = {
  success: boolean;
  message: string;
};

export async function deleteProject({
  projectId,
  workspaceId,
}: DeleteProjectInput): Promise<DeleteProjectResult> {
  try {
    const access = await getWorkspaceAccess(workspaceId);

    if (!access) {
      return {
        success: false,
        message: "You do not have access to this workspace.",
      };
    }

    if (access.role !== "ADMIN") {
      return {
        success: false,
        message: "Only workspace administrators can delete projects.",
      };
    }

    const result = await prisma.project.deleteMany({
      where: {
        id: projectId,
        workspaceId,
      },
    });

    if (result.count === 0) {
      return {
        success: false,
        message: "Project not found or does not belong to this workspace.",
      };
    }

    return {
      success: true,
      message: "Project deleted successfully.",
    };
  } catch (error) {
    console.error("Delete project error:", error);

    return {
      success: false,
      message: "Something went wrong while deleting the project.",
    };
  }
}
