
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
  TODO: "bg-slate-100 text-slate-700",
  IN_PROGRESS: "bg-blue-100 text-blue-700",
  DONE: "bg-green-100 text-green-700",
};

const priorityStyles = {
  LOW: "text-slate-600",
  MEDIUM: "text-blue-600",
  HIGH: "text-red-600",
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

  // Check workspace access
  const access = await getWorkspaceAccess(workspaceId);

  if (!access) notFound();

  // Fetch task and related information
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
    <div className="min-h-screen space-y-8 bg-white p-6">

      {/* Back Navigation */}
      <Link
        href={`/workspace/${workspaceId}/project/${projectId}`}
        className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-blue-600"
      >
        <ArrowLeft size={17} />
        Back to Project
      </Link>

      {/* Task Header */}
      <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-start">
        <div>
          <p className="text-sm text-slate-400">
            {task.project.name} / Tasks / {task.title}
          </p>

          <h1 className="mt-3 text-2xl font-semibold text-slate-900">
            {task.title}
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Task details and information
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span
            className={`rounded-full px-3 py-1.5 text-xs font-medium ${statusStyles[task.status]}`}
          >
            {task.status.replace("_", " ")}
          </span>

          <span
            className={`rounded-full px-3 py-1.5 text-xs font-medium ${priorityStyles[task.priority]}`}
          >
            {task.priority} PRIORITY
          </span>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">

        {/* Task Description */}
        <div className="space-y-6 lg:col-span-2">

          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <div className="flex items-center gap-2">
              <ClipboardList size={19} className="text-blue-600" />

              <h2 className="font-semibold text-slate-900">
                Description
              </h2>
            </div>

            <p className="mt-4 whitespace-pre-wrap text-sm leading-7 text-slate-600">
              {task.description || "No description provided."}
            </p>
          </div>

          {/* Task Information */}
          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <h2 className="font-semibold text-slate-900">
              Task Information
            </h2>

            <div className="mt-5 grid grid-cols-1 gap-6 sm:grid-cols-2">

              <div>
                <div className="flex items-center gap-2 text-sm text-slate-400">
                  <ClipboardList size={16} />
                  Task Type
                </div>

                <p className="mt-2 text-sm font-medium text-slate-800">
                  {task.type.replace("_", " ")}
                </p>
              </div>

              <div>
                <div className="flex items-center gap-2 text-sm text-slate-400">
                  <Flag size={16} />
                  Priority
                </div>

                <p className={`mt-2 text-sm font-medium ${priorityStyles[task.priority]}`}>
                  {task.priority}
                </p>
              </div>

              <div>
                <div className="flex items-center gap-2 text-sm text-slate-400">
                  <CalendarDays size={16} />
                  Due Date
                </div>

                <p className="mt-2 text-sm font-medium text-slate-800">
                  {formatDate(task.dueDate)}
                </p>
              </div>

              <div>
                <div className="flex items-center gap-2 text-sm text-slate-400">
                  <Clock3 size={16} />
                  Estimated Hours
                </div>

                <p className="mt-2 text-sm font-medium text-slate-800">
                  {task.estimatedHours !== null
                    ? `${task.estimatedHours} hours`
                    : "Not estimated"}
                </p>
              </div>

              <div>
                <div className="flex items-center gap-2 text-sm text-slate-400">
                  <Clock3 size={16} />
                  Actual Hours
                </div>

                <p className="mt-2 text-sm font-medium text-slate-800">
                  {task.actualHours !== null
                    ? `${task.actualHours} hours`
                    : "Not recorded"}
                </p>
              </div>

              <div>
                <div className="flex items-center gap-2 text-sm text-slate-400">
                  <CalendarCheck size={16} />
                  Created On
                </div>

                <p className="mt-2 text-sm font-medium text-slate-800">
                  {formatDate(task.createdAt)}
                </p>
              </div>

            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">

          {/* Assignee */}
          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <div className="flex items-center gap-2">
              <UserRound size={18} className="text-blue-600" />

              <h2 className="font-semibold text-slate-900">
                Assigned To
              </h2>
            </div>

            {task.assignee ? (
              <div className="mt-5 flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-blue-50 text-sm font-semibold text-blue-600">
                  {task.assignee.name.charAt(0).toUpperCase()}
                </div>

                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-slate-900">
                    {task.assignee.name}
                  </p>

                  <p className="truncate text-xs text-slate-500">
                    {task.assignee.email}
                  </p>

                  {task.assignee.jobTitle && (
                    <p className="mt-1 text-xs text-slate-400">
                      {task.assignee.jobTitle}
                    </p>
                  )}
                </div>
              </div>
            ) : (
              <p className="mt-4 text-sm text-slate-500">
                This task is currently unassigned.
              </p>
            )}
          </div>

          {/* Created By */}
          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <div className="flex items-center gap-2">
              <UserPlus size={18} className="text-blue-600" />

              <h2 className="font-semibold text-slate-900">
                Created By
              </h2>
            </div>

            <p className="mt-4 text-sm font-medium text-slate-900">
              {task.createdBy.name}
            </p>

            <p className="mt-1 text-xs text-slate-500">
              {task.createdBy.email}
            </p>
          </div>

          {/* Project */}
          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <h2 className="font-semibold text-slate-900">
              Project
            </h2>

            <p className="mt-3 text-sm font-medium text-blue-600">
              {task.project.name}
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}
