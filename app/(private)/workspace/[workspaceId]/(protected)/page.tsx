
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
    <div className="space-y-8">
      <DashboardStats
        stats={dashboard.stats}
        workspaceId={workspaceId}
        role={access.role}
      />

      <RecentProjects
        workspaceId={workspaceId}
        projects={dashboard.recentProjects}
      />
    </div>
  );
}
