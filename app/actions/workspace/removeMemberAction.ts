
"use server";

import { revalidatePath } from "next/cache";
import { removeWorkspaceMember as removeMember } from "@/services/workspace/removeMember";

export async function removeWorkspaceMemberAction(
  workspaceId: string,
  memberId: string
) {
  try {
    const result = await removeMember(workspaceId, memberId);

    if (!result.success) {
      return result;
    }

    revalidatePath(`/workspace/${workspaceId}/members`);

    return result;
  } catch {
    return {
      success: false,
      message: "Something went wrong while removing the member.",
    };
  }
}
