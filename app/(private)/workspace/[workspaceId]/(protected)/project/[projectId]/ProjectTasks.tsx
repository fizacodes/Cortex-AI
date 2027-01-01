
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
  ChevronDown,
  ChevronUp,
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
  IN_PROGRESS: "bg-blue-50 text-[#174B80]",
  DONE: "bg-green-50 text-green-700",
};

const priorityStyles = {
  LOW: "text-slate-500",
  MEDIUM: "text-[#174B80]",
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

  const [showTasks, setShowTasks] = useState(false);
  const [visibleCount, setVisibleCount] = useState(10);

  const [isPending, startTransition] = useTransition();
  const [deletingTaskId, setDeletingTaskId] = useState<string | null>(null);
  const [message, setMessage] = useState("");

  const displayedTasks = tasks.slice(0, visibleCount);
  const hasMoreTasks = visibleCount < tasks.length;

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

      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

        <div>
          <div className="flex items-center gap-2">
            <ListTodo size={19} className="text-[#174B80]" />

            <h2 className="text-lg font-semibold text-slate-900">
              Project Tasks
            </h2>
          </div>

          <p className="mt-1 text-sm text-slate-500">
            View and manage tasks associated with this project.
          </p>
        </div>

        <div className="flex items-center gap-3">

          <span className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-600">
            {tasks.length} {tasks.length === 1 ? "Task" : "Tasks"}
          </span>

          <button
            type="button"
            onClick={() => setShowTasks((prev) => !prev)}
            className="inline-flex items-center gap-2 rounded-lg bg-[#174B80] px-4 py-2.5 text-sm font-medium text-white transition hover:bg-[#123B66]"
          >
            {showTasks ? "Hide Tasks" : "Show Tasks"}

            {showTasks ? (
              <ChevronUp size={16} />
            ) : (
              <ChevronDown size={16} />
            )}
          </button>

        </div>
      </div>

      {message && (
        <p role="status" className="rounded-lg bg-slate-100 px-4 py-3 text-sm text-slate-700">
          {message}
        </p>
      )}

      {/* Table */}
      {showTasks && (
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">

          {tasks.length > 0 ? (
            <>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[850px] text-left">

                  <thead className="border-b border-slate-200 bg-slate-50">
                    <tr>
                      {[
                        "Task",
                        "Assignee",
                        "Status",
                        "Priority",
                        "Deadline",
                        "Hours",
                      ].map((heading) => (
                        <th
                          key={heading}
                          className="px-5 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500"
                        >
                          {heading}
                        </th>
                      ))}

                      {isAdmin && (
                        <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500">
                          Action
                        </th>
                      )}
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-slate-100">

                    {displayedTasks.map((task) => (
                      <tr
                        key={task.id}
                        className="transition hover:bg-slate-50"
                      >

                        <td className="px-5 py-4">
                          <Link
                            href={`/workspace/${workspaceId}/project/${projectId}/tasks/${task.id}`}
                            className="font-medium text-slate-800 hover:text-[#174B80]"
                          >
                            {task.title}
                          </Link>

                          <p className="mt-1 text-xs text-slate-400">
                            {task.type.replace("_", " ")}
                          </p>
                        </td>

                        <td className="px-5 py-4">
                          <div className="flex items-center gap-2 text-sm text-slate-600">
                            <UserRound size={15} className="text-slate-400" />
                            {task.assignee?.name || "Unassigned"}
                          </div>
                        </td>

                        <td className="px-5 py-4">
                          <span
                            className={`rounded-full px-2.5 py-1 text-xs font-medium ${statusStyles[task.status]}`}
                          >
                            {task.status.replace("_", " ")}
                          </span>
                        </td>

                        <td className="px-5 py-4">
                          <span className={`text-sm font-medium ${priorityStyles[task.priority]}`}>
                            {task.priority}
                          </span>
                        </td>

                        <td className="px-5 py-4">
                          <div className="flex items-center gap-2 text-sm text-slate-500">
                            <CalendarDays size={15} className="text-slate-400" />
                            {formatDate(task.dueDate)}
                          </div>
                        </td>

                        <td className="px-5 py-4">
                          <div className="flex items-center gap-2 text-sm text-slate-500">
                            <Clock3 size={15} className="text-slate-400" />
                            {task.estimatedHours !== null
                              ? `${task.estimatedHours}h`
                              : "—"}
                          </div>
                        </td>

                        {isAdmin && (
                          <td className="px-5 py-4">
                            <button
                              type="button"
                              onClick={() => handleDelete(task.id, task.title)}
                              disabled={isPending}
                              title="Delete task"
                              aria-label={`Delete ${task.title}`}
                              className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition hover:bg-red-50 hover:text-red-600 disabled:opacity-50"
                            >
                              {deletingTaskId === task.id ? (
                                <Loader2 size={16} className="animate-spin" />
                              ) : (
                                <Trash2 size={16} />
                              )}
                            </button>
                          </td>
                        )}

                      </tr>
                    ))}

                  </tbody>
                </table>
              </div>

              {/* Footer */}
              <div className="flex flex-col items-center justify-between gap-3 border-t border-slate-100 bg-slate-50/70 px-5 py-4 sm:flex-row">

                <p className="text-sm text-slate-500">
                  Showing{" "}
                  <span className="font-semibold text-slate-800">
                    {displayedTasks.length}
                  </span>{" "}
                  of {tasks.length} tasks
                </p>

                {hasMoreTasks && (
                  <button
                    type="button"
                    onClick={() => setVisibleCount((prev) => prev + 10)}
                    className="inline-flex items-center gap-2 rounded-lg border border-[#174B80]/20 bg-white px-4 py-2 text-sm font-semibold text-[#174B80] transition hover:bg-[#174B80] hover:text-white"
                  >
                    Show More
                    <ChevronDown size={16} />
                  </button>
                )}

              </div>
            </>
          ) : (
            <div className="px-6 py-14 text-center">
              <ListTodo size={28} className="mx-auto text-slate-400" />

              <h3 className="mt-3 font-semibold text-slate-800">
                No tasks yet
              </h3>

              <p className="mt-1 text-sm text-slate-500">
                Tasks created for this project will appear here.
              </p>
            </div>
          )}

        </div>
      )}

    </section>
  );
}
