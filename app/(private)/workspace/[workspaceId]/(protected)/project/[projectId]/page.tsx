
import { notFound } from "next/navigation";

import { getWorkspaceAccess } from "@/lib/getWorkspaceAccess";
import { getWorkspaceMembers } from "@/services/workspace/getWorkspaceMember";
import { getProjectTasks } from "@/services/workspace/getProjectTask";

import prisma from "@/lib/prisma";

import CreateTaskDialog from "./createTaskDialogue";
import ProjectTasks from "./ProjectTasks";

type ProjectPageProps = {
  params: Promise<{
    workspaceId: string;
    projectId: string;
  }>;
};

export default async function ProjectPage({
  params,
}: ProjectPageProps) {
  const { workspaceId, projectId } = await params;

  const access = await getWorkspaceAccess(workspaceId);

  if (!access) notFound();

  const project = await prisma.project.findFirst({
    where: {
      id: projectId,
      workspaceId,
    },
  });

  if (!project) notFound();

  const [members, tasks] = await Promise.all([
    getWorkspaceMembers(workspaceId),
    getProjectTasks(workspaceId, projectId),
  ]);

  if (!members) notFound();

  return (
    <div className="min-h-screen space-y-8 bg-white p-6">

      {/* Project Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm text-slate-400">
            Workspace / Projects / {project.name}
          </p>

          <h1 className="mt-2 text-2xl font-semibold text-slate-900">
            {project.name}
          </h1>

          {project.description && (
            <p className="mt-2 text-sm text-slate-500">
              {project.description}
            </p>
          )}
        </div>

        {access.role === "ADMIN" && (
          <CreateTaskDialog
            workspaceId={workspaceId}
            projectId={projectId}
            members={members}
          />
        )}
      </div>

      {/* Project Tasks */}
     <ProjectTasks
  workspaceId={workspaceId}
  projectId={projectId}
  tasks={tasks}
  isAdmin={access.role === "ADMIN"}
/>

    </div>
  );
}
