import { notFound } from "next/navigation";

import { getMyTasks } from "@/services/workspace/getMyTasks";
import MyTasksClient from "./MyTaskClient";

type MyTasksPageProps = {
  params: Promise<{
    workspaceId: string;
  }>;
};

export default async function MyTasksPage({
  params,
}: MyTasksPageProps) {
  const { workspaceId } = await params;

  const tasks = await getMyTasks({ workspaceId });

  if (!tasks) {
    notFound();
  }

  return (
    <MyTasksClient
      workspaceId={workspaceId}
      tasks={tasks}
    />
  );
}