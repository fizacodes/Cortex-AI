
"use client";

import { useState } from "react";
import type { ReactNode } from "react";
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
  Filter,
  ArrowUpRight,
  ClipboardList,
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
  projectId: string;
  assigneeId: string | null;
  project: {
    id: string;
    name: string;
  };
  assignee: {
    id: string;
    name: string;
    imageUrl: string | null;
  } | null;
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
  TODO: "bg-amber-50 text-amber-800 ring-1 ring-amber-200",
  IN_PROGRESS:
    "bg-[#EAF2FA] text-[#174B80] ring-1 ring-[#C5D9EF]",
  DONE: "bg-emerald-50 text-emerald-800 ring-1 ring-emerald-200",
};

const priorityStyles: Record<TaskPriority, string> = {
  LOW: "bg-slate-100 text-slate-700",
  MEDIUM: "bg-orange-50 text-orange-800 ring-1 ring-orange-200",
  HIGH: "bg-rose-50 text-rose-800 ring-1 ring-rose-200",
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

  dueDate.setHours(0, 0, 0, 0);
  today.setHours(0, 0, 0, 0);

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

  const query = searchQuery.trim().toLowerCase();

  const filteredTasks = tasks.filter((task) => {
    const matchesStatus =
      activeFilter === "ALL" ||
      task.status === activeFilter;

    const matchesSearch =
      !query ||
      task.title.toLowerCase().includes(query) ||
      task.project.name.toLowerCase().includes(query) ||
      task.description?.toLowerCase().includes(query) ||
      task.assignee?.name.toLowerCase().includes(query);

    return matchesStatus && matchesSearch;
  });

  const stats = [
    {
      label: "Total Tasks",
      value: tasks.length,
      description: "Across all projects",
      icon: ListTodo,
      color: "blue",
      iconStyle: "bg-[#EAF2FA] text-[#174B80]",
      accent: "bg-gradient-to-r from-[#2463A6] to-[#174B80]",
      valueStyle: "text-[#174B80]",
    },
    {
      label: "To Do",
      value: todoTasks,
      description: "Awaiting progress",
      icon: Circle,
      color: "amber",
      iconStyle: "bg-amber-50 text-amber-600",
      accent: "bg-gradient-to-r from-amber-400 to-orange-500",
      valueStyle: "text-amber-700",
    },
    {
      label: "In Progress",
      value: inProgressTasks,
      description: "Currently being worked on",
      icon: Clock3,
      color: "violet",
      iconStyle: "bg-violet-50 text-violet-600",
      accent: "bg-gradient-to-r from-violet-500 to-indigo-500",
      valueStyle: "text-violet-700",
    },
    {
      label: "Completed",
      value: completedTasks,
      description: "Successfully finished",
      icon: CheckCircle2,
      color: "emerald",
      iconStyle: "bg-emerald-50 text-emerald-600",
      accent: "bg-gradient-to-r from-emerald-400 to-teal-500",
      valueStyle: "text-emerald-700",
    },
  ];

  return (
    <div className="min-h-full space-y-7 bg-[#F5F8FC]/60">

      {/* Page Header */}
      <section className="relative overflow-hidden rounded-2xl border border-[#D8E3F0] bg-gradient-to-r from-[#EDF4FC] via-white to-[#F0F5FC] px-6 py-6 sm:px-8">

        <div className="pointer-events-none absolute -right-10 -top-20 h-56 w-56 rounded-full bg-[#2463A6]/10 blur-3xl" />

        <div className="relative flex flex-col justify-between gap-5 sm:flex-row sm:items-center">

          <div>
            <div className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.13em] text-[#174B80]">
              <FolderKanban size={15} />
              Workspace
              <span className="text-[#9AAEC3]">/</span>
              Task Management
            </div>

            <h1 className="text-3xl font-extrabold tracking-tight text-[#172B43] sm:text-[34px]">
              {isAdmin ? "Workspace Tasks" : "My Tasks"}
            </h1>

            <p className="mt-2 max-w-xl text-sm font-medium leading-6 text-[#52657A]">
              {isAdmin
                ? "Manage team assignments, monitor task progress, and keep every project moving forward."
                : "Stay on top of your assignments, track your progress, and get things done."}
            </p>
          </div>

          <div className="flex w-fit shrink-0 items-center gap-3 rounded-xl border border-[#C9D9EB] bg-white/90 px-4 py-3 shadow-sm">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#EAF2FA] text-[#174B80]">
              <ListTodo size={21} />
            </div>

            <div>
              <p className="text-xl font-extrabold leading-tight text-[#172B43]">
                {tasks.length}
              </p>
              <p className="mt-0.5 text-xs font-semibold text-[#64748B]">
                {tasks.length === 1 ? "Total task" : "Total tasks"}
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* Statistics */}
      <section>
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-extrabold tracking-tight text-[#172B43]">
              Task Overview
            </h2>
            <p className="mt-1 text-sm font-medium text-[#64748B]">
              Monitor your task distribution and progress.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.label}
                className="group relative overflow-hidden rounded-xl border border-[#D6E0EB] bg-white p-5 shadow-[0_2px_8px_rgba(23,43,67,0.035)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#A9C2DE] hover:shadow-[0_8px_22px_rgba(23,43,67,0.08)]"
              >
                <div className={`absolute left-0 top-0 h-1 w-full ${stat.accent}`} />

                <div className="flex items-center justify-between gap-3">
                  <p className="text-sm font-bold text-[#25364A]">
                    {stat.label}
                  </p>

                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${stat.iconStyle} transition-transform duration-200 group-hover:scale-105`}
                  >
                    <Icon size={21} strokeWidth={2.2} />
                  </div>
                </div>

                <p className={`mt-5 text-3xl font-extrabold tracking-tight ${stat.valueStyle}`}>
                  {stat.value}
                </p>

                <p className="mt-1.5 text-xs font-semibold text-[#64748B]">
                  {stat.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Task List */}
      <section className="overflow-hidden rounded-2xl border border-[#D5DFEA] bg-white shadow-[0_3px_12px_rgba(23,43,67,0.035)]">

        {/* Section Heading and Search */}
        <div className="flex flex-col justify-between gap-4 px-5 py-5 sm:px-6 lg:flex-row lg:items-center">

          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EAF2FA] text-[#174B80]">
              <ClipboardList size={22} />
            </div>

            <div>
              <h2 className="text-lg font-extrabold text-[#172B43]">
                {isAdmin ? "All Tasks" : "Assigned to Me"}
              </h2>

              <p className="mt-1 text-sm font-medium text-[#64748B]">
                {isAdmin
                  ? "View and manage tasks across your workspace."
                  : "Tasks assigned to you across all projects."}
              </p>
            </div>
          </div>

          <div className="relative w-full lg:max-w-[330px]">
            <Search
              size={18}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#71849A]"
            />

            <input
              type="text"
              placeholder="Search tasks or projects..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-xl border border-[#CBD8E6] bg-[#F8FAFD] py-3 pl-10 pr-4 text-sm font-medium text-[#172B43] outline-none transition placeholder:font-normal placeholder:text-[#8998A9] focus:border-[#2463A6] focus:bg-white focus:ring-4 focus:ring-[#2463A6]/10"
            />
          </div>

        </div>

        {/* Filter Bar */}
        <div className="flex flex-col justify-between gap-3 border-y border-[#E2E9F1] bg-[#F8FAFD] px-5 py-3 sm:flex-row sm:items-center sm:px-6">

          <div className="flex flex-wrap items-center gap-2">
            {filters.map((filter) => {
              const isActive = activeFilter === filter.value;

              const count =
                filter.value === "ALL"
                  ? tasks.length
                  : tasks.filter(
                      (task) => task.status === filter.value
                    ).length;

              return (
                <button
                  key={filter.value}
                  type="button"
                  onClick={() => setActiveFilter(filter.value)}
                  className={`flex items-center gap-2 rounded-lg px-3.5 py-2 text-sm font-bold transition-all duration-200 ${
                    isActive
                      ? "bg-gradient-to-r from-[#2463A6] to-[#174B80] text-white shadow-[0_3px_8px_rgba(23,75,128,0.2)]"
                      : "bg-transparent text-[#52657A] hover:bg-[#EAF2FA] hover:text-[#174B80]"
                  }`}
                >
                  {filter.label}

                  <span
                    className={`rounded-md px-1.5 py-0.5 text-[11px] font-bold ${
                      isActive
                        ? "bg-white/20 text-white"
                        : "bg-[#E7EDF5] text-[#52657A]"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          <p className="text-xs font-semibold text-[#718096]">
            Showing {filteredTasks.length} of {tasks.length} tasks
          </p>

        </div>

        {/* Table */}
        {filteredTasks.length > 0 ? (
          <div className="w-full overflow-x-auto">
            <table className="w-full min-w-[1000px] border-collapse text-left">

              <thead>
                <tr className="bg-[#F3F6FA]">
                  <th className="w-[29%] px-6 py-4 text-xs font-extrabold uppercase tracking-wider text-[#465970]">
                    Task Details
                  </th>

                  <th className="w-[16%] px-4 py-4 text-xs font-extrabold uppercase tracking-wider text-[#465970]">
                    Project
                  </th>

                  <th className="w-[17%] px-4 py-4 text-xs font-extrabold uppercase tracking-wider text-[#465970]">
                    Assignee
                  </th>

                  <th className="w-[11%] px-4 py-4 text-xs font-extrabold uppercase tracking-wider text-[#465970]">
                    Priority
                  </th>

                  <th className="w-[15%] px-4 py-4 text-xs font-extrabold uppercase tracking-wider text-[#465970]">
                    Due Date
                  </th>

                  <th className="w-[12%] px-4 py-4 text-xs font-extrabold uppercase tracking-wider text-[#465970]">
                    Status
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-[#E8EDF3]">
                {filteredTasks.map((task) => (
                  <tr
                    key={task.id}
                    className="group transition-colors duration-150 hover:bg-[#F5F9FE]"
                  >

                    {/* Task */}
                    <td className="px-6 py-4">
                      <div className="flex items-start gap-3">
                        <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EAF2FA] text-[#174B80] transition-colors group-hover:bg-[#DCEAF8]">
                          <ListTodo size={19} />
                        </div>

                        <div className="min-w-0">
                          <Link
                            href={`/workspace/${workspaceId}/projects/${task.projectId}`}
                            className="text-sm font-bold text-[#172B43] transition hover:text-[#2463A6]"
                          >
                            {task.title}
                          </Link>

                          {task.description && (
                            <p className="mt-1 max-w-[260px] truncate text-xs font-medium leading-5 text-[#718096]">
                              {task.description}
                            </p>
                          )}

                          <span className="mt-2 inline-flex rounded-md bg-[#EEF3F9] px-2 py-1 text-[11px] font-bold text-[#46617F]">
                            {typeLabels[task.type]}
                          </span>
                        </div>
                      </div>
                    </td>

                    {/* Project */}
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-2.5">
                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#EDF3FB] text-[#2463A6]">
                          <FolderKanban size={16} />
                        </div>

                        <span className="truncate text-sm font-bold text-[#26384D]">
                          {task.project.name}
                        </span>
                      </div>
                    </td>

                    {/* Assignee */}
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-2.5">
                        {task.assignee?.imageUrl ? (
                          <img
                            src={task.assignee.imageUrl}
                            alt={task.assignee.name}
                            className="h-8 w-8 shrink-0 rounded-full border-2 border-white object-cover shadow-sm"
                          />
                        ) : (
                          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#EAF2FA] text-[#174B80]">
                            {task.assignee ? (
                              <span className="text-xs font-extrabold">
                                {task.assignee.name
                                  .charAt(0)
                                  .toUpperCase()}
                              </span>
                            ) : (
                              <UserRound size={16} />
                            )}
                          </div>
                        )}

                        <span className="truncate text-sm font-semibold text-[#26384D]">
                          {task.assignee?.name ?? "Unassigned"}
                        </span>
                      </div>
                    </td>

                    {/* Priority */}
                    <td className="px-4 py-4">
                      <span
                        className={`inline-flex rounded-lg px-2.5 py-1.5 text-xs font-bold ${priorityStyles[task.priority]}`}
                      >
                        {priorityLabels[task.priority]}
                      </span>
                    </td>

                    {/* Due Date */}
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-2">
                        <CalendarDays
                          size={16}
                          className={
                            isOverdue(task)
                              ? "shrink-0 text-rose-600"
                              : "shrink-0 text-[#6683A2]"
                          }
                        />

                        <div>
                          <p
                            className={`text-sm font-semibold ${
                              isOverdue(task)
                                ? "text-rose-700"
                                : "text-[#26384D]"
                            }`}
                          >
                            {formatDate(task.dueDate)}
                          </p>

                          {isOverdue(task) && (
                            <p className="mt-0.5 text-[11px] font-bold text-rose-600">
                              Overdue
                            </p>
                          )}
                        </div>
                      </div>
                    </td>

                    {/* Status */}
                    <td className="px-4 py-4">
                      <span
                        className={`inline-flex whitespace-nowrap rounded-lg px-2.5 py-1.5 text-xs font-bold ${statusStyles[task.status]}`}
                      >
                        {statusLabels[task.status]}
                      </span>
                    </td>

                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center px-5 py-16 text-center">

            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[#EAF2FA] to-[#DCEAF8] text-[#174B80]">
              {searchQuery || activeFilter !== "ALL" ? (
                <Filter size={26} />
              ) : (
                <ClipboardList size={27} />
              )}
            </div>

            <h3 className="mt-5 text-lg font-extrabold text-[#172B43]">
              {searchQuery || activeFilter !== "ALL"
                ? "No matching tasks"
                : "No tasks available yet"}
            </h3>

            <p className="mt-2 max-w-sm text-sm font-medium leading-6 text-[#718096]">
              {searchQuery || activeFilter !== "ALL"
                ? "We couldn't find tasks matching your search or selected filter. Try changing your criteria."
                : isAdmin
                  ? "Tasks created in your workspace will appear here. Start by adding tasks to your projects."
                  : "Once tasks are assigned to you, they will appear here."}
            </p>

            {(searchQuery || activeFilter !== "ALL") && (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setActiveFilter("ALL");
                }}
                className="mt-5 inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#2463A6] to-[#174B80] px-4 py-2.5 text-sm font-bold text-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
              >
                Clear filters
                <ArrowUpRight size={16} />
              </button>
            )}

          </div>
        )}
      </section>
    </div>
  );
}
