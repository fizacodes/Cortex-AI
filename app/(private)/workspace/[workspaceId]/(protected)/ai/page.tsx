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
    <AIChat
      projects={projects}
      workspaceId={workspaceId}
    />
  );
}