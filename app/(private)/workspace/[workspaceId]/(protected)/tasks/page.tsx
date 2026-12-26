
import { notFound } from "next/navigation";

import { getWorkspaceAccess } from "@/lib/getWorkspaceAccess";
import { getWorkspaceTasks } from "@/services/workspace/getWorkspaceTasks";

import TasksPageClient from "./TaskPageClient";

type TasksPageProps = {
  params: Promise<{
    workspaceId: string;
  }>;
};

export default async function TasksPage({
  params,
}: TasksPageProps) {
  const { workspaceId } = await params;

  const access = await getWorkspaceAccess(workspaceId);

  if (!access) {
    notFound();
  }

  const tasks = await getWorkspaceTasks(workspaceId);

  if (tasks === null) {
    notFound();
  }

  return (
    <TasksPageClient
      workspaceId={workspaceId}
      tasks={tasks}
      role={access.role}
    />
  );
}
