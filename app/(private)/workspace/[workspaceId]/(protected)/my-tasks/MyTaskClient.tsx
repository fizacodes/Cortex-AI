
"use client";

import { useMemo, useState } from "react";
import type { ElementType } from "react";
import {
  CalendarDays,
  CheckCircle2,
  Circle,
  Clock3,
  FolderKanban,
  ListTodo,
  ClipboardList,
  Timer,
} from "lucide-react";

import { updateMyTaskStatusAction } from "@/app/actions/workspace/updateMyTaskStatusAction";

type TaskStatus = "TODO" | "IN_PROGRESS" | "DONE";
type TaskPriority = "LOW" | "MEDIUM" | "HIGH";

type Task = {
  id: string;
  title: string;
  description: string | null;
  type: "TASK" | "BUG" | "FEATURE" | "IMPROVEMENT" | "OTHER";
  status: TaskStatus;
  priority: TaskPriority;
  dueDate: Date | null;
  estimatedHours: number | null;
  project: {
    id: string;
    name: string;
  };
  createdBy: {
    id: string;
    name: string;
    imageUrl: string | null;
  };
};

type MyTasksClientProps = {
  workspaceId: string;
  tasks: Task[];
};

type Filter = "ALL" | TaskStatus;

const statusConfig: Record<
  TaskStatus,
  {
    label: string;
    color: string;
    icon: ElementType;
  }
> = {
  TODO: {
    label: "To Do",
    color: "bg-slate-100 text-slate-700",
    icon: Circle,
  },
  IN_PROGRESS: {
    label: "In Progress",
    color: "bg-[#EAF2FC] text-[#174B80]",
    icon: Clock3,
  },
  DONE: {
    label: "Completed",
    color: "bg-emerald-50 text-emerald-700",
    icon: CheckCircle2,
  },
};

const priorityConfig: Record<TaskPriority, string> = {
  LOW: "bg-slate-100 text-slate-700",
  MEDIUM: "bg-amber-50 text-amber-800",
  HIGH: "bg-rose-50 text-rose-700",
};

const filters: { label: string; value: Filter }[] = [
  { label: "All tasks", value: "ALL" },
  { label: "To Do", value: "TODO" },
  { label: "In Progress", value: "IN_PROGRESS" },
  { label: "Completed", value: "DONE" },
];

export default function MyTasksClient({
  workspaceId,
  tasks,
}: MyTasksClientProps) {
  const [activeFilter, setActiveFilter] = useState<Filter>("ALL");
  const [updatingTaskId, setUpdatingTaskId] = useState<string | null>(null);
  const [message, setMessage] = useState("");

  const counts = useMemo(
    () => ({
      total: tasks.length,
      todo: tasks.filter((task) => task.status === "TODO").length,
      inProgress: tasks.filter((task) => task.status === "IN_PROGRESS").length,
      done: tasks.filter((task) => task.status === "DONE").length,
    }),
    [tasks]
  );

  const filteredTasks = useMemo(() => {
    if (activeFilter === "ALL") return tasks;

    return tasks.filter((task) => task.status === activeFilter);
  }, [tasks, activeFilter]);

  async function handleStatusChange(
    taskId: string,
    status: TaskStatus
  ) {
    setUpdatingTaskId(taskId);
    setMessage("");

    try {
      const result = await updateMyTaskStatusAction({
        workspaceId,
        taskId,
        status,
      });

      setMessage(result.message);

      if (result.success) {
        window.location.reload();
      }
    } catch {
      setMessage("Something went wrong. Please try again.");
    } finally {
      setUpdatingTaskId(null);
    }
  }

  return (
    <div className="mx-auto max-w-7xl space-y-8">
      {/* Header */}
      <header className="relative overflow-hidden rounded-2xl border border-[#C9D9EC] bg-gradient-to-r from-[#EDF4FC] via-white to-[#F5F7FC] px-6 py-7 sm:px-8">
        <div className="pointer-events-none absolute -right-12 -top-20 h-56 w-56 rounded-full bg-[#2463A6]/10 blur-3xl" />

        <div className="relative flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-[#174B80]">
              <FolderKanban size={16} />
              <span>Workspace</span>
              <span className="text-slate-400">/</span>
              <span>My Tasks</span>
            </div>

            <h1 className="text-3xl font-bold tracking-tight text-slate-950">
              My Tasks
            </h1>

            <p className="mt-2 text-sm font-medium text-slate-600">
              Stay organized, manage your priorities and keep your work moving.
            </p>
          </div>

          <div className="flex w-fit items-center gap-3 rounded-xl border border-[#C9D9EC] bg-white px-5 py-3 shadow-sm">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#2463A6] to-[#174B80] text-white">
              <ListTodo size={20} />
            </div>

            <div>
              <p className="text-xl font-bold text-slate-950">
                {counts.total}
              </p>
              <p className="text-xs font-semibold text-slate-600">
                Assigned Tasks
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Total Assigned"
          value={counts.total}
          icon={ListTodo}
          iconClass="bg-[#EAF2FC] text-[#174B80]"
          accent="bg-[#2463A6]"
          description="All your assigned work"
        />

        <StatCard
          label="To Do"
          value={counts.todo}
          icon={Circle}
          iconClass="bg-violet-50 text-violet-700"
          accent="bg-violet-500"
          description="Waiting to be started"
        />

        <StatCard
          label="In Progress"
          value={counts.inProgress}
          icon={Clock3}
          iconClass="bg-amber-50 text-amber-700"
          accent="bg-amber-500"
          description="Currently in progress"
        />

        <StatCard
          label="Completed"
          value={counts.done}
          icon={CheckCircle2}
          iconClass="bg-emerald-50 text-emerald-700"
          accent="bg-emerald-500"
          description="Successfully finished"
        />
      </div>

      {/* Task List */}
      <section className="overflow-hidden rounded-2xl border border-slate-300 bg-white shadow-sm">
        {/* Section Header */}
        <div className="flex flex-col gap-4 border-b border-slate-200 bg-[#F8FAFD] px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EAF2FC] text-[#174B80]">
              <ClipboardList size={20} />
            </div>

            <div>
              <h2 className="text-base font-bold text-slate-950">
                Assigned to me
              </h2>

              <p className="mt-1 text-sm font-medium text-slate-600">
                Tasks from all projects in this workspace.
              </p>
            </div>
          </div>

          {/* Filters */}
          <div className="flex flex-wrap gap-1 rounded-xl bg-[#E9EEF5] p-1">
            {filters.map((filter) => (
              <button
                key={filter.value}
                type="button"
                onClick={() => setActiveFilter(filter.value)}
                className={`rounded-lg px-3 py-2 text-xs font-bold transition-all ${
                  activeFilter === filter.value
                    ? "bg-gradient-to-r from-[#2463A6] to-[#174B80] text-white shadow-sm"
                    : "text-slate-700 hover:bg-white hover:text-[#174B80]"
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>

        {/* Feedback */}
        {message && (
          <div
            role="status"
            className="border-b border-[#D5E3F3] bg-[#F0F6FD] px-5 py-3 text-sm font-semibold text-[#174B80] sm:px-6"
          >
            {message}
          </div>
        )}

        {/* Empty State */}
        {filteredTasks.length === 0 ? (
          <div className="flex flex-col items-center px-6 py-16 text-center">
            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#EAF2FC] text-[#174B80]">
              <ClipboardList size={27} />
            </div>

            <h3 className="text-lg font-bold text-slate-950">
              {tasks.length === 0
                ? "No tasks assigned yet"
                : "No tasks found"}
            </h3>

            <p className="mt-2 max-w-sm text-sm font-medium leading-6 text-slate-600">
              {tasks.length === 0
                ? "Tasks assigned to you will appear here."
                : "There are no tasks in this status right now. Try another filter."}
            </p>
          </div>
        ) : (
          /* Task Items */
          <div className="divide-y divide-slate-200">
            {filteredTasks.map((task) => {
              const StatusIcon = statusConfig[task.status].icon;

              return (
                <div
                  key={task.id}
                  className="group flex flex-col gap-4 border-l-[3px] border-l-transparent px-5 py-5 transition-all hover:border-l-[#2463A6] hover:bg-[#F5F9FE] sm:px-6 lg:flex-row lg:items-center lg:justify-between"
                >
                  <div className="min-w-0 flex-1">
                    {/* Project and Priority */}
                    <div className="mb-3 flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#EAF2FC] px-2.5 py-1.5 text-xs font-bold text-[#174B80]">
                        <FolderKanban size={13} />
                        {task.project.name}
                      </span>

                      <span
                        className={`rounded-lg px-2.5 py-1.5 text-xs font-bold ${priorityConfig[task.priority]}`}
                      >
                        {task.priority.charAt(0) +
                          task.priority.slice(1).toLowerCase()}{" "}
                        Priority
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="text-base font-bold text-slate-950 transition group-hover:text-[#174B80]">
                      {task.title}
                    </h3>

                    {task.description && (
                      <p className="mt-1.5 line-clamp-2 max-w-2xl text-sm font-medium leading-6 text-slate-600">
                        {task.description}
                      </p>
                    )}

                    {/* Metadata */}
                    <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-semibold text-slate-600">
                      <span className="flex items-center gap-1.5">
                        <span className="h-1.5 w-1.5 rounded-full bg-violet-500" />
                        {task.type.toLowerCase().replace("_", " ")}
                      </span>

                      {task.dueDate && (
                        <span className="flex items-center gap-1.5">
                          <CalendarDays
                            size={14}
                            className="text-[#2463A6]"
                          />
                          Due{" "}
                          {new Date(task.dueDate).toLocaleDateString(
                            undefined,
                            {
                              day: "numeric",
                              month: "short",
                              year: "numeric",
                            }
                          )}
                        </span>
                      )}

                      {task.estimatedHours !== null && (
                        <span className="flex items-center gap-1.5">
                          <Timer size={14} className="text-amber-600" />
                          {task.estimatedHours} estimated hours
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Status and Update */}
                  <div className="flex flex-wrap items-center justify-between gap-3 lg:justify-end">
                    <span
                      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-2 text-xs font-bold ${statusConfig[task.status].color}`}
                    >
                      <StatusIcon size={14} />
                      {statusConfig[task.status].label}
                    </span>

                    <select
                      value={task.status}
                      disabled={updatingTaskId === task.id}
                      onChange={(event) =>
                        handleStatusChange(
                          task.id,
                          event.target.value as TaskStatus
                        )
                      }
                      className="min-w-36 rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-xs font-bold text-slate-800 outline-none transition focus:border-[#2463A6] focus:ring-2 focus:ring-[#2463A6]/15 disabled:cursor-not-allowed disabled:opacity-50"
                      aria-label={`Update status for ${task.title}`}
                    >
                      <option value="TODO">To Do</option>
                      <option value="IN_PROGRESS">In Progress</option>
                      <option value="DONE">Completed</option>
                    </select>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Footer */}
        {filteredTasks.length > 0 && (
          <div className="flex items-center justify-between border-t border-slate-200 bg-[#F8FAFD] px-5 py-3 sm:px-6">
            <span className="text-xs font-semibold text-slate-600">
              Showing {filteredTasks.length} of {tasks.length} tasks
            </span>

            <span className="flex items-center gap-1.5 text-xs font-bold text-[#174B80]">
              <CheckCircle2 size={14} />
              {counts.done} completed
            </span>
          </div>
        )}
      </section>
    </div>
  );
}

/* Statistics Card */
function StatCard({
  label,
  value,
  icon: Icon,
  iconClass,
  accent,
  description,
}: {
  label: string;
  value: number;
  icon: ElementType;
  iconClass: string;
  accent: string;
  description: string;
}) {
  return (
    <div className="group relative overflow-hidden rounded-2xl border border-slate-300 bg-white p-5 shadow-sm transition-all hover:-translate-y-1 hover:border-[#9BB8D9] hover:shadow-md">
      <div className={`absolute left-0 top-0 h-full w-1 ${accent}`} />

      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-bold text-slate-700">
            {label}
          </p>

          <p className="mt-3 text-3xl font-bold tracking-tight text-slate-950">
            {value}
          </p>
        </div>

        <div
          className={`flex h-12 w-12 items-center justify-center rounded-xl ${iconClass} transition-transform group-hover:scale-110`}
        >
          <Icon size={21} />
        </div>
      </div>

      <p className="mt-3 text-xs font-medium text-slate-500">
        {description}
      </p>
    </div>
  );
}
