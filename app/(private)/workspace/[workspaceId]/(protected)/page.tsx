import { notFound, redirect } from "next/navigation";

import prisma from "@/lib/prisma";
import { getWorkspaceDashboard } from "@/lib/getWorkspaceDashboard";
import { getWorkspaceAccess } from "@/lib/getWorkspaceAccess";
import { getCurrentUser } from "@/lib/getCurrentUser";

import DashboardStats from "../../_components/DashboardStats";
import DashboardCharts from "../../_components/DashboardChart";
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

  const currentUser = await getCurrentUser();

  if (!currentUser) {
    redirect("/login");
  }

  const [dashboard, user] = await Promise.all([
    getWorkspaceDashboard(workspaceId),
    prisma.user.findUnique({
      where: {
        id: currentUser.userId,
      },
      select: {
        name: true,
      },
    }),
  ]);

  if (!dashboard) {
    notFound();
  }

  return (
    <div className="min-h-full space-y-7">
      {/* Welcome Header */}
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#2463A6]">
          Workspace Overview
        </p>

        <h1 className="mt-2 text-2xl font-bold tracking-tight text-[#202B38]">
          Welcome back, {user?.name || "there"}!
        </h1>

        <p className="mt-1.5 text-sm text-[#7B8794]">
          Here's what's happening across your workspace. Keep track of your
          projects, team activity, and overall progress.
        </p>
      </div>

      {/* Dashboard Statistics */}
      <DashboardStats
        stats={dashboard.stats}
        workspaceId={workspaceId}
        role={access.role}
      />

      {/* Dashboard Analytics */}
      <DashboardCharts
        taskStatus={dashboard.taskStatus}
        weeklyActivity={dashboard.weeklyActivity}
      />

      {/* Recent Projects */}
      <RecentProjects
        workspaceId={workspaceId}
        projects={dashboard.recentProjects}
      />
    </div>
  );
}