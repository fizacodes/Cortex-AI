
import prisma from "@/lib/prisma";
import { WorkspaceRole } from "@/app/generated/prisma/client";
import type { CreateWorkspaceInput } from "@/lib/validations/workspace";

export async function createWorkspaceService(
  userId: string,
  data: CreateWorkspaceInput
) {
  return await prisma.$transaction(async (tx) => {
    const workspace = await tx.workspace.create({
      data: {
        name: data.name,
        description: data.description || null,
        ownerId: userId,
      },
    });

    await tx.workspaceMember.create({
      data: {
        workspaceId: workspace.id,
        userId,
        role: WorkspaceRole.ADMIN,
      },
    });

    return workspace;
  });
}
