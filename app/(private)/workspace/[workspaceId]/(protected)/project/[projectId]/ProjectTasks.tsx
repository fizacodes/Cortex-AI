
"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

import {
  CalendarDays,
  Clock3,
  ListTodo,
  UserRound,
  Trash2,
  Loader2,
} from "lucide-react";

import { getProjectTasks } from "@/services/workspace/getProjectTask";
import { deleteTaskAction } from "@/app/actions/workspace/deleteTaskAction";

type ProjectTasksProps = {
  workspaceId: string;
  projectId: string;
  tasks: Awaited<ReturnType<typeof getProjectTasks>>;
  isAdmin: boolean;
};

const statusStyles = {
  TODO: "bg-slate-100 text-slate-700",
  IN_PROGRESS: "bg-blue-100 text-blue-700",
  DONE: "bg-green-100 text-green-700",
};

const priorityStyles = {
  LOW: "text-slate-500",
  MEDIUM: "text-blue-600",
  HIGH: "text-red-600",
};

function formatDate(date: Date | null) {
  if (!date) return "No deadline";

  return new Intl.DateTimeFormat("en", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(date));
}

export default function ProjectTasks({
  workspaceId,
  projectId,
  tasks,
  isAdmin,
}: ProjectTasksProps) {
  const router = useRouter();

  const [isPending, startTransition] = useTransition();
  const [deletingTaskId, setDeletingTaskId] = useState<string | null>(null);
  const [message, setMessage] = useState("");

  function handleDelete(taskId: string, taskTitle: string) {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${taskTitle}"? This action cannot be undone.`
    );

    if (!confirmed) return;

    setMessage("");
    setDeletingTaskId(taskId);

    startTransition(async () => {
      const result = await deleteTaskAction({
        taskId,
        workspaceId,
      });

      setDeletingTaskId(null);
      setMessage(result.message);

      if (result.success) {
        router.refresh();
      }
    });
  }

  return (
    <section className="space-y-5">
      {/* Section Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">
            Project Tasks
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            All tasks created for this project.
          </p>
        </div>

        <span className="rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-600">
          {tasks.length} {tasks.length === 1 ? "Task" : "Tasks"}
        </span>
      </div>

      {/* Feedback */}
      {message && (
        <p
          role="status"
          className="rounded-lg bg-slate-100 px-4 py-3 text-sm text-slate-700"
        >
          {message}
        </p>
      )}

      {/* Task List */}
      {tasks.length > 0 ? (
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          {tasks.map((task) => (
            <article
              key={task.id}
              className="rounded-xl border border-slate-200 bg-white p-5 transition hover:border-blue-300 hover:shadow-md"
            >
              {/* Title and Status */}
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <Link
                    href={`/workspace/${workspaceId}/project/${projectId}/tasks/${task.id}`}
                    className="font-semibold text-slate-900 hover:text-blue-600"
                  >
                    {task.title}
                  </Link>

                  <p className="mt-1 text-xs text-slate-400">
                    {task.type.replace("_", " ")}
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-medium ${statusStyles[task.status]}`}
                  >
                    {task.status.replace("_", " ")}
                  </span>

                  {/* Admin Delete Option */}
                  {isAdmin && (
                    <button
                      type="button"
                      onClick={() => handleDelete(task.id, task.title)}
                      disabled={isPending}
                      title="Delete task"
                      aria-label={`Delete ${task.title}`}
                      className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition hover:bg-red-50 hover:text-red-600 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      {deletingTaskId === task.id ? (
                        <Loader2 size={16} className="animate-spin" />
                      ) : (
                        <Trash2 size={16} />
                      )}
                    </button>
                  )}
                </div>
              </div>

              {/* Description */}
              <p className="mt-4 line-clamp-2 min-h-10 text-sm leading-5 text-slate-500">
                {task.description || "No description provided."}
              </p>

              {/* Task Information */}
              <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-slate-100 pt-4">
                <div className="flex items-center gap-2 text-sm text-slate-500">
                  <UserRound size={15} />
                  {task.assignee?.name || "Unassigned"}
                </div>

                <div className="flex items-center gap-2 text-sm text-slate-500">
                  <CalendarDays size={15} />
                  {formatDate(task.dueDate)}
                </div>

                {task.estimatedHours !== null && (
                  <div className="flex items-center gap-2 text-sm text-slate-500">
                    <Clock3 size={15} />
                    {task.estimatedHours} hrs
                  </div>
                )}
              </div>

              {/* Priority */}
              <div className="mt-4 flex items-center justify-between">
                <span className="text-xs text-slate-400">
                  Priority
                </span>

                <span
                  className={`text-sm font-medium ${priorityStyles[task.priority]}`}
                >
                  {task.priority}
                </span>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="rounded-xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-slate-100">
            <ListTodo size={23} className="text-slate-500" />
          </div>

          <h3 className="mt-4 font-semibold text-slate-900">
            No tasks yet
          </h3>

          <p className="mt-2 text-sm text-slate-500">
            This project doesn't have any tasks yet.
          </p>
        </div>
      )}
    </section>
  );
}
