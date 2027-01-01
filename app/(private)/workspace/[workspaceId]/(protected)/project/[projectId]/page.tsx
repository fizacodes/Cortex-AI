
import Link from "next/link";
import { notFound } from "next/navigation";

import { getWorkspaceAccess } from "@/lib/getWorkspaceAccess";
import { getWorkspaceMembers } from "@/services/workspace/getWorkspaceMember";
import { getProjectTasks } from "@/services/workspace/getProjectTask";

import prisma from "@/lib/prisma";

import CreateTaskDialog from "./createTaskDialogue";
import ProjectTasks from "./ProjectTasks";

import {
  ArrowLeft,
  CalendarDays,
  Flag,
  Users,
  Clock3,
  FolderKanban,
} from "lucide-react";

type ProjectPageProps = {
  params: Promise<{
    workspaceId: string;
    projectId: string;
  }>;
};

function formatDate(date: Date | null) {
  if (!date) return "Not set";

  return new Intl.DateTimeFormat("en", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(date));
}

const statusStyles = {
  PLANNING: "bg-amber-50 text-amber-800",
  ACTIVE: "bg-emerald-50 text-emerald-800",
  COMPLETED: "bg-green-50 text-green-800",
  ON_HOLD: "bg-orange-50 text-orange-800",
  CANCELLED: "bg-red-50 text-red-700",
};

const priorityStyles = {
  LOW: "bg-slate-100 text-slate-700",
  MEDIUM: "bg-blue-50 text-[#174B80]",
  HIGH: "bg-red-50 text-red-700",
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
    <main className="min-h-screen bg-white px-4 py-6 sm:px-6">
      <div className="mx-auto max-w-7xl space-y-7">

        {/* Navigation */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href={`/workspace/${workspaceId}/projects`}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-300 px-3.5 py-2 text-sm font-semibold text-slate-700 transition hover:border-[#174B80] hover:bg-slate-50 hover:text-[#174B80]"
          >
            <ArrowLeft size={16} />
            Back to Projects
          </Link>

          <div className="flex items-center gap-2 text-sm font-medium text-slate-600">
            <span>Projects</span>
            <span className="text-slate-400">/</span>
            <span className="max-w-[180px] truncate font-semibold text-[#174B80]">
              {project.name}
            </span>
          </div>
        </div>

        {/* Project Header */}
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#174B80]/10">
              <FolderKanban size={23} className="text-[#174B80]" />
            </div>

            <div>
              <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                {project.name}
              </h1>
              <p className="mt-1 text-sm text-slate-600">
                Project overview and team progress
              </p>
            </div>
          </div>

          {access.role === "ADMIN" && (
            <CreateTaskDialog
              workspaceId={workspaceId}
              projectId={projectId}
              members={members}
            />
          )}
        </div>

        {/* Project Information */}
        <section className="rounded-xl border border-slate-300 bg-white">
          <div className="px-5 py-5">
            <h2 className="text-base font-bold text-slate-900">
              Project Information
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Key details and timeline of this project.
            </p>

            {/* Description */}
            <div className="mt-5">
              <h3 className="mb-2 text-sm font-bold text-slate-800">
                Project Description
              </h3>

              <p className="max-w-5xl whitespace-pre-wrap text-sm leading-7 text-slate-700">
                {project.description ||
                  "No project description provided."}
              </p>
            </div>

            {/* Project Details */}
            <div className="mt-7 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-slate-300 pt-6 lg:grid-cols-4">

              <div>
                <div className="mb-2 flex items-center gap-2 text-slate-600">
                  <FolderKanban size={16} />
                  <span className="text-xs font-bold uppercase tracking-wide">
                    Status
                  </span>
                </div>

                <span
                  className={`inline-flex rounded-md px-2.5 py-1 text-xs font-bold ${
                    statusStyles[project.status]
                  }`}
                >
                  {project.status.replace("_", " ")}
                </span>
              </div>

              <div>
                <div className="mb-2 flex items-center gap-2 text-slate-600">
                  <Flag size={16} />
                  <span className="text-xs font-bold uppercase tracking-wide">
                    Priority
                  </span>
                </div>

                <span
                  className={`inline-flex rounded-md px-2.5 py-1 text-xs font-bold ${
                    priorityStyles[project.priority]
                  }`}
                >
                  {project.priority}
                </span>
              </div>

              <div>
                <div className="mb-2 flex items-center gap-2 text-slate-600">
                  <CalendarDays size={16} />
                  <span className="text-xs font-bold uppercase tracking-wide">
                    Start Date
                  </span>
                </div>

                <p className="text-sm font-bold text-slate-800">
                  {formatDate(project.startDate)}
                </p>
              </div>

              <div>
                <div className="mb-2 flex items-center gap-2 text-slate-600">
                  <Clock3 size={16} />
                  <span className="text-xs font-bold uppercase tracking-wide">
                    Deadline
                  </span>
                </div>

                <p className="text-sm font-bold text-slate-800">
                  {formatDate(project.dueDate)}
                </p>
              </div>

            </div>
          </div>
        </section>

        {/* Project Members */}
        
{/* Project Members */}

{/* Project Members */}
<section className="rounded-xl border border-slate-300 bg-white">
  <div className="flex items-center justify-between px-5 py-5">
    <div>
      <h2 className="text-base font-bold text-slate-900">
        Project Members
      </h2>
      <p className="mt-1 text-sm text-slate-600">
        Workspace team members
      </p>
    </div>

    <div className="flex items-center gap-2 rounded-lg bg-[#174B80]/10 px-3 py-2 text-sm font-bold text-[#174B80]">
      <Users size={16} />
      {members.length}
    </div>
  </div>

  <div className="grid grid-cols-1 gap-3 px-5 pb-5 sm:grid-cols-2 lg:grid-cols-4">
    {members.map((member) => (
      <div
        key={member.id}
        className="flex min-h-[72px] items-center gap-3 rounded-xl bg-slate-50 px-3 py-3 transition-colors hover:bg-slate-100"
      >
        <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#174B80]/10 text-sm font-bold text-[#174B80]">
          {member.imageUrl ? (
            <img
              src={member.imageUrl}
              alt={member.name}
              className="h-full w-full object-cover"
            />
          ) : (
            member.name.charAt(0).toUpperCase()
          )}
        </div>

        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-bold text-slate-900">
            {member.name}
          </p>
          <p className="mt-1 text-xs font-medium text-slate-600">
            {member.role}
          </p>
        </div>
      </div>
    ))}
  </div>
</section>



        {/* Project Tasks */}
        <ProjectTasks
          workspaceId={workspaceId}
          projectId={projectId}
          tasks={tasks}
          isAdmin={access.role === "ADMIN"}
        />

      </div>
    </main>
  );
}
