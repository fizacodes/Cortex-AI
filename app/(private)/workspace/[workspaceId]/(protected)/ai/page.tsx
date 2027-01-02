import { notFound } from "next/navigation";

import { getWorkspaceAiProjects } from "@/lib/ai/getWorkspaceAiProjects";
import AIChat from "./AIChat";

type AIPageProps = {
  params: Promise<{
    workspaceId: string;
  }>;
};

export default async function AIPage({ params }: AIPageProps) {
  const { workspaceId } = await params;

  const projects = await getWorkspaceAiProjects(workspaceId);

  if (!projects) {
    notFound();
  }

  return (
    <div className="flex min-h-full w-full min-w-0 lg:h-full lg:min-h-0 lg:overflow-hidden">
      <AIChat
        projects={projects}
        workspaceId={workspaceId}
      />
    </div>
  );
}