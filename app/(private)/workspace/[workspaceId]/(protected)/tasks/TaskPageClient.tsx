
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Search,
  ListTodo,
  Clock3,
  CheckCircle2,
  Circle,
  CalendarDays,
  FolderKanban,
  UserRound,
  Trash2,
  ArrowUpRight,
  Filter,
} from "lucide-react";

type TaskStatus = "TODO" | "IN_PROGRESS" | "DONE";
type TaskPriority = "LOW" | "MEDIUM" | "HIGH";
type TaskType =
  | "TASK"
  | "BUG"
  | "FEATURE"
  | "IMPROVEMENT"
  | "OTHER";

type WorkspaceTask = {
  id: string;
  title: string;
  description: string | null;
  type: TaskType;
  status: TaskStatus;
  priority: TaskPriority;
  dueDate: Date | string | null;
  estimatedHours: number | null;
  actualHours: number | null;
  projectId: string;
  createdById: string;
  assigneeId: string | null;
  createdAt: Date | string;
  updatedAt: Date | string;

  project: {
    id: string;
    name: string;
  };

  assignee: {
    id: string;
    name: string;
    email: string;
    imageUrl: string | null;
  } | null;

  createdBy: {
    id: string;
    name: string;
    email: string;
  };
};

type TasksPageClientProps = {
  workspaceId: string;
  tasks: WorkspaceTask[];
  role: "ADMIN" | "MEMBER";
};

type FilterStatus = "ALL" | TaskStatus;

const filters: { label: string; value: FilterStatus }[] = [
  { label: "All Tasks", value: "ALL" },
  { label: "To Do", value: "TODO" },
  { label: "In Progress", value: "IN_PROGRESS" },
  { label: "Completed", value: "DONE" },
];

const statusStyles: Record<TaskStatus, string> = {
  TODO: "bg-slate-100 text-slate-600",
  IN_PROGRESS: "bg-blue-50 text-blue-700",
  DONE: "bg-emerald-50 text-emerald-700",
};

const priorityStyles: Record<TaskPriority, string> = {
  LOW: "bg-slate-100 text-slate-600",
  MEDIUM: "bg-amber-50 text-amber-700",
  HIGH: "bg-rose-50 text-rose-700",
};

const statusLabels: Record<TaskStatus, string> = {
  TODO: "To Do",
  IN_PROGRESS: "In Progress",
  DONE: "Completed",
};

const priorityLabels: Record<TaskPriority, string> = {
  LOW: "Low",
  MEDIUM: "Medium",
  HIGH: "High",
};

const typeLabels: Record<TaskType, string> = {
  TASK: "Task",
  BUG: "Bug",
  FEATURE: "Feature",
  IMPROVEMENT: "Improvement",
  OTHER: "Other",
};

function formatDate(date: Date | string | null) {
  if (!date) return "No due date";

  return new Intl.DateTimeFormat("en", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(date));
}

function isOverdue(task: WorkspaceTask) {
  if (!task.dueDate || task.status === "DONE") return false;

  const dueDate = new Date(task.dueDate);
  const today = new Date();

  today.setHours(0, 0, 0, 0);
  dueDate.setHours(0, 0, 0, 0);

  return dueDate < today;
}

export default function TasksPageClient({
  workspaceId,
  tasks,
  role,
}: TasksPageClientProps) {
  const isAdmin = role === "ADMIN";

  const [activeFilter, setActiveFilter] =
    useState<FilterStatus>("ALL");

  const [searchQuery, setSearchQuery] = useState("");

  const completedTasks = tasks.filter(
    (task) => task.status === "DONE"
  ).length;

  const inProgressTasks = tasks.filter(
    (task) => task.status === "IN_PROGRESS"
  ).length;

  const todoTasks = tasks.filter(
    (task) => task.status === "TODO"
  ).length;

  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      const matchesStatus =
        activeFilter === "ALL" ||
        task.status === activeFilter;

      const query = searchQuery.toLowerCase().trim();

      const matchesSearch =
        !query ||
        task.title.toLowerCase().includes(query) ||
        task.project.name.toLowerCase().includes(query) ||
        task.description?.toLowerCase().includes(query) ||
        task.assignee?.name.toLowerCase().includes(query);

      return matchesStatus && matchesSearch;
    });
  }, [tasks, activeFilter, searchQuery]);

  return (
    <div className="space-y-7 pb-10">

      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <Link
              href={`/workspace/${workspaceId}`}
              className="hover:text-blue-600"
            >
              Workspace
            </Link>
            <span>/</span>
            <span className="text-slate-700">Tasks</span>
          </div>

          <h1 className="mt-3 text-2xl font-semibold tracking-tight text-slate-900">
            {isAdmin ? "Workspace Tasks" : "My Tasks"}
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            {isAdmin
              ? "Manage and track tasks across all workspace projects."
              : "View and manage the tasks assigned to you."}
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-600">
          <ListTodo size={17} />
          <span>
            {tasks.length} {tasks.length === 1 ? "Task" : "Tasks"}
          </span>
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">

        <StatCard
          label="Total Tasks"
          value={tasks.length}
          icon={<ListTodo size={19} />}
          iconClass="bg-slate-100 text-slate-600"
        />

        <StatCard
          label="To Do"
          value={todoTasks}
          icon={<Circle size={19} />}
          iconClass="bg-slate-100 text-slate-600"
        />

        <StatCard
          label="In Progress"
          value={inProgressTasks}
          icon={<Clock3 size={19} />}
          iconClass="bg-blue-50 text-blue-600"
        />

        <StatCard
          label="Completed"
          value={completedTasks}
          icon={<CheckCircle2 size={19} />}
          iconClass="bg-emerald-50 text-emerald-600"
        />

      </div>

      {/* Task Section */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">

        {/* Filters and Search */}
        <div className="border-b border-slate-200 p-4 sm:p-5">

          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">

            <div className="flex flex-wrap items-center gap-2">
              {filters.map((filter) => {
                const isActive = activeFilter === filter.value;

                return (
                  <button
                    key={filter.value}
                    onClick={() => setActiveFilter(filter.value)}
                    className={`rounded-lg px-3 py-2 text-sm font-medium transition ${
                      isActive
                        ? "bg-slate-900 text-white"
                        : "bg-slate-50 text-slate-600 hover:bg-slate-100"
                    }`}
                  >
                    {filter.label}
                    {filter.value === "ALL" && (
                      <span className="ml-2 opacity-70">
                        {tasks.length}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full lg:max-w-xs">
              <Search
                size={17}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                type="text"
                placeholder="Search tasks..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-lg border border-slate-200 bg-white py-2.5 pl-9 pr-3 text-sm outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-50"
              />
            </div>

          </div>
        </div>

        {/* Table Header */}
        <div className="hidden grid-cols-12 gap-4 border-b border-slate-100 bg-slate-50/70 px-5 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500 lg:grid">

          <div className="col-span-4">Task</div>
          <div className="col-span-2">Project</div>
          <div className="col-span-2">Assignee</div>
          <div className="col-span-1">Priority</div>
          <div className="col-span-2">Due Date</div>
          <div className="col-span-1 text-right">Status</div>

        </div>

        {/* Task Rows */}
        {filteredTasks.length > 0 ? (
          <div className="divide-y divide-slate-100">

            {filteredTasks.map((task) => (
              <div
                key={task.id}
                className="grid grid-cols-1 gap-4 px-5 py-5 transition hover:bg-slate-50/60 lg:grid-cols-12 lg:items-center lg:gap-4"
              >

                {/* Task Information */}
                <div className="min-w-0 lg:col-span-4">

                  <div className="flex items-start gap-3">

                    <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                      <ListTodo size={17} />
                    </div>

                    <div className="min-w-0">
                      <Link
                        href={`/workspace/${workspaceId}/projects/${task.projectId}`}
                        className="font-medium text-slate-900 transition hover:text-blue-600"
                      >
                        {task.title}
                      </Link>

                      {task.description && (
                        <p className="mt-1 line-clamp-1 text-xs text-slate-500">
                          {task.description}
                        </p>
                      )}

                      <div className="mt-2 flex flex-wrap items-center gap-2">
                        <span className="rounded-md bg-slate-100 px-2 py-1 text-[11px] font-medium text-slate-600">
                          {typeLabels[task.type]}
                        </span>

                        {task.status === "DONE" && (
                          <span className="text-xs text-emerald-600">
                            Completed
                          </span>
                        )}
                      </div>
                    </div>

                  </div>
                </div>

                {/* Project */}
                <div className="flex items-center gap-2 text-sm text-slate-600 lg:col-span-2">
                  <FolderKanban
                    size={15}
                    className="shrink-0 text-slate-400"
                  />

                  <span className="truncate">
                    {task.project.name}
                  </span>
                </div>

                {/* Assignee */}
                <div className="flex items-center gap-2 lg:col-span-2">

                  {task.assignee?.imageUrl ? (
                    <img
                      src={task.assignee.imageUrl}
                      alt={task.assignee.name}
                      className="h-7 w-7 rounded-full object-cover"
                    />
                  ) : (
                    <div className="flex h-7 w-7 items-center justify-center rounded-full bg-slate-100 text-xs font-semibold text-slate-600">
                      {task.assignee?.name?.charAt(0).toUpperCase() ?? (
                        <UserRound size={14} />
                      )}
                    </div>
                  )}

                  <span className="truncate text-sm text-slate-600">
                    {task.assignee?.name ?? "Unassigned"}
                  </span>

                </div>

                {/* Priority */}
                <div className="lg:col-span-1">
                  <span className={`inline-flex rounded-md px-2 py-1 text-xs font-medium ${priorityStyles[task.priority]}`}>
                    {priorityLabels[task.priority]}
                  </span>
                </div>

                {/* Due Date */}
                <div className="flex items-center gap-2 text-sm lg:col-span-2">
                  <CalendarDays
                    size={15}
                    className="shrink-0 text-slate-400"
                  />

                  <span className={
                    isOverdue(task)
                      ? "font-medium text-rose-600"
                      : "text-slate-500"
                  }>
                    {formatDate(task.dueDate)}
                    {isOverdue(task) && " · Overdue"}
                  </span>
                </div>

                {/* Status and Actions */}
                <div className="flex flex-wrap items-center justify-between gap-3 lg:col-span-1 lg:justify-end">

                  <span className={`rounded-md px-2 py-1 text-xs font-medium ${statusStyles[task.status]}`}>
                    {statusLabels[task.status]}
                  </span>

                  {isAdmin && (
                    <button
                      type="button"
                      disabled
                      title="Delete action will be connected next"
                      className="rounded-lg p-2 text-slate-400 opacity-50"
                    >
                      <Trash2 size={16} />
                    </button>
                  )}

                  {!isAdmin && task.status !== "DONE" && (
                    <button
                      type="button"
                      disabled
                      title="Completion action will be connected next"
                      className="rounded-lg border border-emerald-200 px-3 py-2 text-xs font-medium text-emerald-700 opacity-50"
                    >
                      <CheckCircle2 size={14} className="mr-1 inline" />
                      Complete
                    </button>
                  )}

                </div>

              </div>
            ))}

          </div>
        ) : (
          <div className="flex flex-col items-center justify-center px-5 py-16 text-center">

            <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-slate-100 text-slate-400">
              <Filter size={24} />
            </div>

            <h3 className="mt-4 font-semibold text-slate-900">
              No tasks found
            </h3>

            <p className="mt-1 max-w-sm text-sm text-slate-500">
              {searchQuery
                ? "Try adjusting your search or filters."
                : "Tasks will appear here once they are created for your workspace."}
            </p>

            {(searchQuery || activeFilter !== "ALL") && (
              <button
                onClick={() => {
                  setSearchQuery("");
                  setActiveFilter("ALL");
                }}
                className="mt-4 text-sm font-medium text-blue-600 hover:text-blue-700"
              >
                Clear filters
              </button>
            )}

          </div>
        )}

      </div>

    </div>
  );
}

function StatCard({
  label,
  value,
  icon,
  iconClass,
}: {
  label: string;
  value: number;
  icon: React.ReactNode;
  iconClass: string;
}) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5">

      <div className="flex items-center justify-between">

        <p className="text-sm font-medium text-slate-500">
          {label}
        </p>

        <div className={`flex h-9 w-9 items-center justify-center rounded-lg ${iconClass}`}>
          {icon}
        </div>

      </div>

      <p className="mt-4 text-2xl font-semibold tracking-tight text-slate-900">
        {value}
      </p>

    </div>
  );
}
