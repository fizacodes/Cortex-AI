
"use client";

import { usePathname } from "next/navigation";
import WorkspaceSidebar from "./sidebar";

type Workspace = {
  id: string;
  name: string;
  role: "ADMIN" | "MEMBER";
};

type Props = {
  children: React.ReactNode;
  workspaceId: string;
  workspaceName: string;
  role: "ADMIN" | "MEMBER";
  workspaces: Workspace[];
};

export default function WorkspaceLayoutContent({
  children,
  workspaceId,
  workspaceName,
  role,
  workspaces,
}: Props) {
  const pathname = usePathname();

  const isAIWorkspace =
    pathname === `/workspace/${workspaceId}/ai` ||
    pathname.startsWith(`/workspace/${workspaceId}/ai/`);

  if (isAIWorkspace) {
    return (
      <div className="h-screen w-full overflow-hidden bg-slate-50">
        {children}
      </div>
    );
  }

  return (
    <div className="flex h-screen overflow-hidden bg-white">
      <aside className="h-screen shrink-0 overflow-hidden">
        <WorkspaceSidebar
          workspaceId={workspaceId}
          workspaceName={workspaceName}
          role={role}
          workspaces={workspaces}
        />
      </aside>

      <div className="flex min-w-0 flex-1 flex-col overflow-hidden bg-white">
        <main className="min-h-0 flex-1 overflow-hidden">
          <div className="h-full min-h-0 w-full overflow-x-hidden overflow-y-auto px-6 py-8 sm:px-8 lg:px-10 xl:px-12">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
