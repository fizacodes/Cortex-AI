
import { notFound } from "next/navigation";

import { getWorkspaceAccess } from "@/lib/getWorkspaceAccess";
import WorkspaceSidebar from "../_components/sidebar";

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

  const access = await getWorkspaceAccess(workspaceId);

  if (!access) {
    notFound();
  }

  return (
    <div className="flex min-h-screen bg-white">
      <WorkspaceSidebar
        workspaceId={workspaceId}
        workspaceName={access.workspace.name}
        role={access.role}
      />

      <main className="min-w-0 flex-1 bg-white">
        <div className="w-full px-6 py-8 sm:px-8 lg:px-10 xl:px-12">
          {children}
        </div>
      </main>
    </div>
  );
}
