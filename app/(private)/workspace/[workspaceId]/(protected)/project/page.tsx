
import { notFound } from "next/navigation";

import { getWorkspaceAccess } from "@/lib/getWorkspaceAccess";
import { getWorkspaceProjects } from "@/services/workspace/getWorkspaceProject";

import ProjectsPageClient from "./ProjectPageClient";

type ProjectsPageProps = {
  params: Promise<{
    workspaceId: string;
  }>;
};

export default async function ProjectsPage({
  params,
}: ProjectsPageProps) {
  const { workspaceId } = await params;

  // Check workspace access
  const access = await getWorkspaceAccess(workspaceId);

  if (!access) {
    notFound();
  }

  // Fetch workspace projects
  const projects = await getWorkspaceProjects(workspaceId);

  if (!projects) {
    notFound();
  }

  return (
    <ProjectsPageClient
      workspaceId={workspaceId}
      role={access.role}
      projects={projects}
    />
  );
}
