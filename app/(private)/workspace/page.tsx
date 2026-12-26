import { redirect } from "next/navigation";

import { getCurrentUser } from "@/lib/getCurrentUser";
import prisma from "@/lib/prisma";

export default async function WorkspacePage() {
  const currentUser = await getCurrentUser();

  if (!currentUser) {
    redirect("/auth/signin");
  }

  const membership = await prisma.workspaceMember.findFirst({
    where: { userId: currentUser.userId },
    orderBy: { joinedAt: "desc" },
    select: { workspaceId: true },
  });

  if (!membership) {
    redirect("/auth/onboarding");
  }

  redirect(`/workspace/${membership.workspaceId}`);
}