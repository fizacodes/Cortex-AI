
import { notFound } from "next/navigation";

import { getWorkspaceDashboard } from "@/lib/getWorkspaceDashboard";
import { getWorkspaceAccess } from "@/lib/getWorkspaceAccess";

import DashboardStats from "../../_components/DashboardStats";
import RecentProjects from "../../_components/RecentProjects";

type WorkspacePageProps = {
  params: Promise<{
    workspaceId: string;
  }>;
};

export default async function WorkspacePage({
  params,
}: WorkspacePageProps) {
  const { workspaceId } = await params;

  const access = await getWorkspaceAccess(workspaceId);

  if (!access) {
    notFound();
  }

  const dashboard = await getWorkspaceDashboard(workspaceId);

  if (!dashboard) {
    notFound();
  }

  return (
    <div className="min-h-full space-y-7">

      {/* Page Heading */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm font-medium text-[#2463A6]">
            Workspace overview
          </p>

          <h1 className="mt-1 text-2xl font-bold tracking-tight text-[#202B38]">
            Dashboard
          </h1>

          <p className="mt-1 text-sm text-[#7B8794]">
            Here's an overview of your projects and team progress.
          </p>
        </div>
      </div>

      {/* Statistics */}
      <DashboardStats
        stats={dashboard.stats}
        workspaceId={workspaceId}
        role={access.role}
      />

      {/* Projects */}
      <RecentProjects
        workspaceId={workspaceId}
        projects={dashboard.recentProjects}
      />

    </div>
  );
}
