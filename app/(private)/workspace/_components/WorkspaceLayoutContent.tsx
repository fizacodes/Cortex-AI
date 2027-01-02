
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

  // AI Workspace: Full viewport, no workspace sidebar
  if (isAIWorkspace) {
    return (
      <div className="flex h-[100dvh] min-h-0 w-full flex-col overflow-hidden bg-slate-50">
        <main className="flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden">
          {children}
        </main>
      </div>
    );
  }

  // Regular Workspace
  return (
    <div className="flex min-h-screen flex-col overflow-visible bg-white md:h-screen md:min-h-0 md:flex-row md:overflow-hidden">
      <aside className="shrink-0 md:h-screen md:overflow-hidden">
        <WorkspaceSidebar
          workspaceId={workspaceId}
          workspaceName={workspaceName}
          role={role}
          workspaces={workspaces}
        />
      </aside>

      <div className="flex min-w-0 flex-1 flex-col bg-white md:min-h-0 md:overflow-hidden">
        <main className="min-h-0 flex-1 md:overflow-hidden">
          <div className="w-full overflow-x-hidden px-4 py-6 sm:px-8 sm:py-8 lg:px-10 xl:px-12 md:h-full md:overflow-y-auto">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
