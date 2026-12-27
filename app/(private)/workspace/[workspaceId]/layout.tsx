
import { headers } from "next/headers";
import { notFound, redirect } from "next/navigation";

import { auth } from "@/lib/auth";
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

  return (
    <WorkspaceLayoutContent
      workspaceId={workspaceId}
      workspaceName={access.workspace.name}
      role={access.role}
    >
      {children}
    </WorkspaceLayoutContent>
  );
}
