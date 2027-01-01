
import { headers } from "next/headers";
import { notFound, redirect } from "next/navigation";

import { auth } from "@/lib/auth";
import prisma from "@/lib/prisma";
import { getWorkspaceAccess } from "@/lib/getWorkspaceAccess";
import WorkspaceLayoutContent from "../_components/WorkspaceLayoutContent";

type WorkspaceLayoutProps = {
  children: React.ReactNode;
  params: Promise<{
    workspaceId: string;
  }>;
};

export default async function WorkspaceLayout({
  children,
  params,
}: WorkspaceLayoutProps) {
  const { workspaceId } = await params;

  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session?.user) {
    const callbackURL = `/workspace/${workspaceId}`;

    redirect(
      `/auth/signin?callbackURL=${encodeURIComponent(callbackURL)}`
    );
  }

  const access = await getWorkspaceAccess(workspaceId);

  if (!access) {
    notFound();
  }

  // Fetch every workspace this user belongs to
  const memberships = await prisma.workspaceMember.findMany({
    where: {
      userId: session.user.id,
    },
    select: {
      role: true,
      workspace: {
        select: {
          id: true,
          name: true,
        },
      },
    },
    orderBy: {
      joinedAt: "asc",
    },
  });

  const workspaces = memberships.map((membership) => ({
    id: membership.workspace.id,
    name: membership.workspace.name,
    role: membership.role as "ADMIN" | "MEMBER",
  }));

  return (
    <WorkspaceLayoutContent
      workspaceId={workspaceId}
      workspaceName={access.workspace.name}
      role={access.role}
      workspaces={workspaces}
    >
      {children}
    </WorkspaceLayoutContent>
  );
}
