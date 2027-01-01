
import { notFound } from "next/navigation";
import Link from "next/link";

import {
  ArrowLeft,
  CalendarDays,
  Clock3,
  UserRound,
  Flag,
  ClipboardList,
  UserPlus,
  CalendarCheck,
  FolderKanban,
} from "lucide-react";

import { getWorkspaceAccess } from "@/lib/getWorkspaceAccess";
import prisma from "@/lib/prisma";

type TaskPageProps = {
  params: Promise<{
    workspaceId: string;
    projectId: string;
    taskId: string;
  }>;
};

const statusStyles = {
  TODO: "bg-slate-100 text-slate-800",
  IN_PROGRESS: "bg-blue-100 text-[#174B80]",
  DONE: "bg-emerald-100 text-emerald-800",
};

const priorityStyles = {
  LOW: "text-slate-700 bg-slate-100",
  MEDIUM: "text-[#174B80] bg-blue-50",
  HIGH: "text-red-700 bg-red-50",
};

function formatDate(date: Date | null) {
  if (!date) return "Not set";

  return new Intl.DateTimeFormat("en", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(date));
}

export default async function TaskDetailPage({
  params,
}: TaskPageProps) {
  const { workspaceId, projectId, taskId } = await params;

  const access = await getWorkspaceAccess(workspaceId);

  if (!access) notFound();

  const task = await prisma.task.findFirst({
    where: {
      id: taskId,
      projectId,
      project: {
        is: {
          workspaceId,
        },
      },
    },
    include: {
      assignee: {
        select: {
          id: true,
          name: true,
          email: true,
          imageUrl: true,
          jobTitle: true,
        },
      },
      createdBy: {
        select: {
          id: true,
          name: true,
          email: true,
        },
      },
      project: {
        select: {
          id: true,
          name: true,
        },
      },
    },
  });

  if (!task) notFound();

  return (
    <main className="min-h-screen bg-white px-4 py-6 sm:px-6">
      <div className="mx-auto max-w-7xl space-y-7">

        {/* Back Navigation */}
        <div>
          <Link
            href={`/workspace/${workspaceId}/project/${projectId}`}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-[#174B80] hover:bg-slate-50 hover:text-[#174B80]"
          >
            <ArrowLeft size={17} />
            Back to Project
          </Link>
        </div>

        {/* Task Header */}
        <section className="flex flex-col justify-between gap-5 border-b border-slate-300 pb-6 sm:flex-row sm:items-start">

          <div className="min-w-0">
            <div className="mb-3 flex flex-wrap items-center gap-2 text-sm font-medium text-slate-500">
              <span>{task.project.name}</span>
              <span>/</span>
              <span>Tasks</span>
              <span>/</span>
              <span className="max-w-[180px] truncate text-[#174B80]">
                {task.title}
              </span>
            </div>

            <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              {task.title}
            </h1>

            <p className="mt-2 text-sm text-slate-600">
              View task details, assignment and progress information.
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-2">
            <span
              className={`rounded-lg px-3 py-2 text-xs font-bold ${
                statusStyles[task.status]
              }`}
            >
              {task.status.replace("_", " ")}
            </span>

            <span
              className={`rounded-lg px-3 py-2 text-xs font-bold ${
                priorityStyles[task.priority]
              }`}
            >
              {task.priority} PRIORITY
            </span>
          </div>
        </section>

        {/* Main Content */}
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-3">

          {/* Left Content */}
          <div className="space-y-6 lg:col-span-2">

            {/* Description */}
            <section className="rounded-xl border border-slate-300 bg-white p-5 sm:p-6">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#174B80]/10">
                  <ClipboardList
                    size={20}
                    className="text-[#174B80]"
                  />
                </div>

                <div>
                  <h2 className="text-lg font-bold text-slate-900">
                    Task Description
                  </h2>
                  <p className="mt-0.5 text-xs text-slate-500">
                    Details and requirements for this task
                  </p>
                </div>
              </div>

              <p className="mt-5 whitespace-pre-wrap text-sm leading-7 text-slate-700">
                {task.description || "No description provided."}
              </p>
            </section>

            {/* Task Information */}
            <section className="rounded-xl border border-slate-300 bg-white p-5 sm:p-6">

              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  Task Information
                </h2>
                <p className="mt-1 text-sm text-slate-600">
                  Important details, timeline and estimation.
                </p>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-x-8 gap-y-7 sm:grid-cols-2">

                {/* Task Type */}
                <div>
                  <div className="flex items-center gap-2 text-sm font-semibold text-slate-600">
                    <ClipboardList size={17} />
                    Task Type
                  </div>
                  <p className="mt-2 text-sm font-bold text-slate-900">
                    {task.type.replace("_", " ")}
                  </p>
                </div>

                {/* Priority */}
                <div>
                  <div className="flex items-center gap-2 text-sm font-semibold text-slate-600">
                    <Flag size={17} />
                    Priority
                  </div>
                  <span
                    className={`mt-2 inline-flex rounded-md px-2.5 py-1 text-xs font-bold ${
                      priorityStyles[task.priority]
                    }`}
                  >
                    {task.priority}
                  </span>
                </div>

                {/* Due Date */}
                <div>
                  <div className="flex items-center gap-2 text-sm font-semibold text-slate-600">
                    <CalendarDays size={17} />
                    Due Date
                  </div>
                  <p className="mt-2 text-sm font-bold text-slate-900">
                    {formatDate(task.dueDate)}
                  </p>
                </div>

                {/* Estimated Hours */}
                <div>
                  <div className="flex items-center gap-2 text-sm font-semibold text-slate-600">
                    <Clock3 size={17} />
                    Estimated Hours
                  </div>
                  <p className="mt-2 text-sm font-bold text-slate-900">
                    {task.estimatedHours !== null
                      ? `${task.estimatedHours} hours`
                      : "Not estimated"}
                  </p>
                </div>

                {/* Actual Hours */}
                <div>
                  <div className="flex items-center gap-2 text-sm font-semibold text-slate-600">
                    <Clock3 size={17} />
                    Actual Hours
                  </div>
                  <p className="mt-2 text-sm font-bold text-slate-900">
                    {task.actualHours !== null
                      ? `${task.actualHours} hours`
                      : "Not recorded"}
                  </p>
                </div>

                {/* Created On */}
                <div>
                  <div className="flex items-center gap-2 text-sm font-semibold text-slate-600">
                    <CalendarCheck size={17} />
                    Created On
                  </div>
                  <p className="mt-2 text-sm font-bold text-slate-900">
                    {formatDate(task.createdAt)}
                  </p>
                </div>

              </div>
            </section>
          </div>

          {/* Right Sidebar */}
          <aside className="space-y-5">

            {/* Assignee */}
            <section className="rounded-xl border border-slate-300 bg-white p-5">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#174B80]/10">
                  <UserRound size={19} className="text-[#174B80]" />
                </div>

                <h2 className="text-base font-bold text-slate-900">
                  Assigned To
                </h2>
              </div>

              {task.assignee ? (
                <div className="mt-5 flex items-center gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#174B80]/10 text-sm font-bold text-[#174B80]">
                    {task.assignee.imageUrl ? (
                      <img
                        src={task.assignee.imageUrl}
                        alt={task.assignee.name}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      task.assignee.name.charAt(0).toUpperCase()
                    )}
                  </div>

                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold text-slate-900">
                      {task.assignee.name}
                    </p>
                    <p className="mt-1 truncate text-xs text-slate-600">
                      {task.assignee.email}
                    </p>

                    {task.assignee.jobTitle && (
                      <p className="mt-1 text-xs font-medium text-slate-500">
                        {task.assignee.jobTitle}
                      </p>
                    )}
                  </div>
                </div>
              ) : (
                <p className="mt-5 rounded-lg bg-slate-50 p-3 text-sm text-slate-600">
                  This task is currently unassigned.
                </p>
              )}
            </section>

            {/* Created By */}
            <section className="rounded-xl border border-slate-300 bg-white p-5">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#174B80]/10">
                  <UserPlus size={18} className="text-[#174B80]" />
                </div>

                <h2 className="text-base font-bold text-slate-900">
                  Created By
                </h2>
              </div>

              <div className="mt-5">
                <p className="text-sm font-bold text-slate-900">
                  {task.createdBy.name}
                </p>
                <p className="mt-1 break-all text-xs text-slate-600">
                  {task.createdBy.email}
                </p>
              </div>
            </section>

            {/* Project */}
            <section className="rounded-xl border border-slate-300 bg-white p-5">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#174B80]/10">
                  <FolderKanban size={18} className="text-[#174B80]" />
                </div>

                <h2 className="text-base font-bold text-slate-900">
                  Project
                </h2>
              </div>

              <Link
                href={`/workspace/${workspaceId}/project/${projectId}`}
                className="mt-4 inline-block text-sm font-bold text-[#174B80] transition hover:underline"
              >
                {task.project.name}
              </Link>
            </section>

          </aside>
        </div>
      </div>
    </main>
  );
}
