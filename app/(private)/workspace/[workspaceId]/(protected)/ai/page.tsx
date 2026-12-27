
import { notFound } from "next/navigation";

import { getWorkspaceAiProjects } from "@/lib/ai/getWorkspaceAiProjects";
import AIChat from "./AIChat";

type AIPageProps = {
  params: Promise<{
    workspaceId: string;
  }>;
};

export default async function AIPage({
  params,
}: AIPageProps) {
  const { workspaceId } = await params;

  const projects = await getWorkspaceAiProjects(workspaceId);

  if (!projects) {
    notFound();
  }

  return (
    <div className="h-full min-h-0 w-full overflow-hidden">
      <AIChat
        projects={projects}
        workspaceId={workspaceId}
      />
    </div>
  );
}
