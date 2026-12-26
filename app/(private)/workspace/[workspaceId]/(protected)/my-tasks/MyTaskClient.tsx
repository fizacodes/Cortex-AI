"use client";

import { useMemo, useState } from "react";
import {
  CalendarDays,
  CheckCircle2,
  Circle,
  Clock3,
  FolderKanban,
  ListTodo,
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
  { label: string; color: string; icon: typeof Circle }
> = {
  TODO: {
    label: "To Do",
    color: "bg-slate-100 text-slate-700",
    icon: Circle,
  },
  IN_PROGRESS: {
    label: "In Progress",
    color: "bg-blue-50 text-blue-700",
    icon: Clock3,
  },
  DONE: {
    label: "Completed",
    color: "bg-emerald-50 text-emerald-700",
    icon: CheckCircle2,
  },
};

const priorityConfig: Record<TaskPriority, string> = {
  LOW: "bg-slate-100 text-slate-600",
  MEDIUM: "bg-amber-50 text-amber-700",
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
      inProgress: tasks.filter(
        (task) => task.status === "IN_PROGRESS"
      ).length,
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

    const result = await updateMyTaskStatusAction({
      workspaceId,
      taskId,
      status,
    });

    setMessage(result.message);
    setUpdatingTaskId(null);

    if (result.success) {
      window.location.reload();
    }
  }

  return (
    <div className="mx-auto max-w-7xl space-y-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="mb-2 flex items-center gap-2 text-sm text-slate-500">
            <FolderKanban size={15} />
            <span>Workspace</span>
            <span>/</span>
            <span className="text-slate-700">My Tasks</span>
          </div>

          <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
            My Tasks
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Keep track of your assigned work and progress.
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3">
          <ListTodo size={19} className="text-blue-600" />
          <span className="text-sm font-medium text-slate-700">
            {counts.total} assigned tasks
          </span>
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Total Assigned"
          value={counts.total}
          icon={ListTodo}
          iconClass="bg-blue-50 text-blue-600"
        />

        <StatCard
          label="To Do"
          value={counts.todo}
          icon={Circle}
          iconClass="bg-slate-100 text-slate-600"
        />

        <StatCard
          label="In Progress"
          value={counts.inProgress}
          icon={Clock3}
          iconClass="bg-amber-50 text-amber-600"
        />

        <StatCard
          label="Completed"
          value={counts.done}
          icon={CheckCircle2}
          iconClass="bg-emerald-50 text-emerald-600"
        />
      </div>

      {/* Task list */}
      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
        <div className="flex flex-col gap-4 border-b border-slate-100 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div>
            <h2 className="font-semibold text-slate-900">
              Assigned to me
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Tasks from all projects in this workspace.
            </p>
          </div>

          <div className="flex flex-wrap gap-1 rounded-xl bg-slate-100 p-1">
            {filters.map((filter) => (
              <button
                key={filter.value}
                type="button"
                onClick={() => setActiveFilter(filter.value)}
                className={`rounded-lg px-3 py-2 text-xs font-medium transition ${
                  activeFilter === filter.value
                    ? "bg-white text-slate-900 shadow-sm"
                    : "text-slate-500 hover:text-slate-800"
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>

        {message && (
          <div className="border-b border-slate-100 px-5 py-3 text-sm text-slate-600 sm:px-6">
            {message}
          </div>
        )}

        {filteredTasks.length === 0 ? (
          <div className="flex flex-col items-center px-6 py-16 text-center">
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100">
              <ListTodo size={25} className="text-slate-500" />
            </div>

            <h3 className="font-semibold text-slate-900">
              {tasks.length === 0
                ? "No tasks assigned yet"
                : "No tasks found"}
            </h3>

            <p className="mt-2 max-w-sm text-sm text-slate-500">
              {tasks.length === 0
                ? "Tasks assigned to you will appear here."
                : "There are no tasks in this status right now."}
            </p>
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {filteredTasks.map((task) => {
              const StatusIcon = statusConfig[task.status].icon;

              return (
                <div
                  key={task.id}
                  className="flex flex-col gap-4 px-5 py-5 transition hover:bg-slate-50/70 sm:px-6 lg:flex-row lg:items-center lg:justify-between"
                >
                  <div className="min-w-0 flex-1">
                    <div className="mb-2 flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-md bg-slate-100 px-2 py-1 text-xs font-medium text-slate-600">
                        <FolderKanban size={12} />
                        {task.project.name}
                      </span>

                      <span
                        className={`rounded-md px-2 py-1 text-xs font-medium ${priorityConfig[task.priority]}`}
                      >
                        {task.priority.charAt(0) +
                          task.priority.slice(1).toLowerCase()}{" "}
                        Priority
                      </span>
                    </div>

                    <h3 className="font-semibold text-slate-900">
                      {task.title}
                    </h3>

                    {task.description && (
                      <p className="mt-1 line-clamp-2 max-w-2xl text-sm text-slate-500">
                        {task.description}
                      </p>
                    )}

                    <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-500">
                      <span className="capitalize">
                        {task.type.toLowerCase().replace("_", " ")}
                      </span>

                      {task.dueDate && (
                        <span className="flex items-center gap-1.5">
                          <CalendarDays size={13} />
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
                        <span>
                          {task.estimatedHours} estimated hours
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-3 lg:justify-end">
                    <span
                      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-2 text-xs font-medium ${statusConfig[task.status].color}`}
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
                      className="min-w-36 rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-xs font-medium text-slate-700 outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100 disabled:cursor-not-allowed disabled:opacity-50"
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

        {filteredTasks.length > 0 && (
          <div className="border-t border-slate-100 bg-slate-50/60 px-5 py-3 text-xs text-slate-500 sm:px-6">
            Showing {filteredTasks.length} of {tasks.length} tasks
          </div>
        )}
      </section>
    </div>
  );
}

function StatCard({
  label,
  value,
  icon: Icon,
  iconClass,
}: {
  label: string;
  value: number;
  icon: React.ElementType;
  iconClass: string;
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-slate-500">{label}</p>

        <div
          className={`flex h-10 w-10 items-center justify-center rounded-xl ${iconClass}`}
        >
          <Icon size={19} />
        </div>
      </div>

      <p className="mt-4 text-3xl font-semibold tracking-tight text-slate-900">
        {value}
      </p>
    </div>
  );
}