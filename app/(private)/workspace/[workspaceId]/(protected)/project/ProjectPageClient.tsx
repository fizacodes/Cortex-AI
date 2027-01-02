
"use client";

import { useActionState, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  FolderKanban,
  Plus,
  X,
  Trash2,
  AlertTriangle,
  Clock3,
  CheckCircle2,
  CircleDot,
  PauseCircle,
  Ban,
  ArrowDown,
  ArrowLeft,
  ArrowUp,
  Minus,
  CalendarDays,
  ListTodo,
  ChevronDown,
  UserRound,
} from "lucide-react";

import CreateProjectForm from "./ProjectForm";
import { deleteProjectAction } from "@/app/actions/workspace/deleteProjectAction";

type Project = {
  id: string;
  name: string;
  description: string | null;
  status: "PLANNING" | "ACTIVE" | "COMPLETED" | "ON_HOLD" | "CANCELLED";
  priority: "LOW" | "MEDIUM" | "HIGH";
  startDate: Date | string | null;
  dueDate: Date | string | null;
  createdAt: Date | string;
  createdBy: {
    id: string;
    name: string;
    imageUrl: string | null;
  };
  _count: {
    tasks: number;
  };
};

type ProjectsPageClientProps = {
  workspaceId: string;
  role: "ADMIN" | "MEMBER";
  projects: Project[];
};

type DeleteState = {
  success: boolean;
  message: string;
};

const initialDeleteState: DeleteState = {
  success: false,
  message: "",
};

const statusConfig = {
  PLANNING: {
    label: "Planning",
    icon: Clock3,
    style: "bg-amber-50 text-amber-800",
    dot: "bg-amber-500",
  },
  ACTIVE: {
    label: "Active",
    icon: CircleDot,
    style: "bg-blue-50 text-[#174B80]",
    dot: "bg-[#2463A6]",
  },
  COMPLETED: {
    label: "Completed",
    icon: CheckCircle2,
    style: "bg-emerald-50 text-emerald-800",
    dot: "bg-emerald-600",
  },
  ON_HOLD: {
    label: "On Hold",
    icon: PauseCircle,
    style: "bg-orange-50 text-orange-800",
    dot: "bg-orange-500",
  },
  CANCELLED: {
    label: "Cancelled",
    icon: Ban,
    style: "bg-red-50 text-red-700",
    dot: "bg-red-500",
  },
};

const priorityConfig = {
  LOW: {
    label: "Low",
    icon: ArrowDown,
    style: "text-slate-600",
  },
  MEDIUM: {
    label: "Medium",
    icon: Minus,
    style: "text-[#2463A6]",
  },
  HIGH: {
    label: "High",
    icon: ArrowUp,
    style: "text-red-600",
  },
};

function formatDate(date: Date | string | null) {
  if (!date) return "Not set";

  return new Intl.DateTimeFormat("en", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(date));
}

function getInitials(name: string) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
}

export default function ProjectsPageClient({
  workspaceId,
  role,
  projects,
}: ProjectsPageClientProps) {
  const router = useRouter();

  const [showForm, setShowForm] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [visibleCount, setVisibleCount] = useState(20);

  const visibleProjects = projects.slice(0, visibleCount);
  const hasMoreProjects = visibleCount < projects.length;

  return (
    <div className="min-h-screen bg-white">
      <div className="mx-auto w-full max-w-[1500px] px-3 py-3 sm:px-5 lg:px-6 lg:py-5">

        {/* Previous Button */}
        <button
          type="button"
          onClick={() => router.back()}
          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#2463A6] to-[#174B80] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
        >
          <ArrowLeft size={17} />
          Previous
        </button>

        {/* Page Header */}
        <header className="mb-9 mt-6 flex flex-col justify-between gap-5 border-b border-slate-300 pb-7 sm:flex-row sm:items-center">
          <div>
            <div className="mb-2 flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#2463A6]" />
              <span className="text-xs font-bold uppercase tracking-wider text-[#2463A6]">
                Workspace Management
              </span>
            </div>

            <h1 className="text-3xl font-bold tracking-tight text-slate-950">
              Projects
            </h1>

            <p className="mt-2 text-sm font-medium text-slate-600">
              Organize your work and keep track of project progress.
            </p>
          </div>

          {role === "ADMIN" && (
            <button
              type="button"
              onClick={() => setShowForm((previous) => !previous)}
              className="inline-flex items-center justify-center gap-2 self-start rounded-xl bg-gradient-to-r from-[#2463A6] to-[#174B80] px-5 py-3 text-sm font-semibold text-white shadow-md shadow-[#174B80]/15 transition hover:-translate-y-0.5 hover:shadow-lg sm:self-center"
            >
              {showForm ? <X size={18} /> : <Plus size={18} />}
              {showForm ? "Close Form" : "New Project"}
            </button>
          )}
        </header>

        {/* Create Project Form */}
        {showForm && role === "ADMIN" && (
          <section className="mb-9 overflow-hidden rounded-2xl border border-slate-300 bg-white shadow-sm">
            <div className="flex items-center gap-4 border-b border-slate-200 bg-[#F5F9FE] px-6 py-5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#2463A6] to-[#174B80] text-white shadow-sm">
                <FolderKanban size={21} />
              </div>

              <div>
                <h2 className="text-lg font-bold text-slate-950">
                  Create a New Project
                </h2>

                <p className="mt-1 text-sm font-medium text-slate-600">
                  Add project details and define its requirements.
                </p>
              </div>
            </div>

            <div className="p-6 sm:p-7">
              <CreateProjectForm workspaceId={workspaceId} />
            </div>
          </section>
        )}

        {/* Projects Section */}
        <section>
          <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-xl font-bold tracking-tight text-slate-950">
                All Projects
              </h2>

              <p className="mt-1 text-sm font-medium text-slate-600">
                Browse and manage your workspace projects.
              </p>
            </div>

            <span className="inline-flex items-center gap-2 rounded-xl bg-[#EFF5FC] px-4 py-2.5 text-sm font-bold text-[#174B80]">
              <FolderKanban size={16} />
              {projects.length}{" "}
              {projects.length === 1 ? "Project" : "Projects"}
            </span>
          </div>

          {projects.length > 0 ? (
            <>
              <div className="overflow-hidden rounded-2xl border border-slate-300 bg-white shadow-sm">
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[1050px] border-collapse text-left">

                    <thead>
                      <tr className="border-b border-slate-300 bg-[#F5F8FC]">
                        <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-800">
                          Project
                        </th>

                        <th className="px-5 py-4 text-xs font-bold uppercase tracking-wider text-slate-800">
                          Status
                        </th>

                        <th className="px-5 py-4 text-xs font-bold uppercase tracking-wider text-slate-800">
                          Priority
                        </th>

                        <th className="px-5 py-4 text-xs font-bold uppercase tracking-wider text-slate-800">
                          Tasks
                        </th>

                        <th className="px-5 py-4 text-xs font-bold uppercase tracking-wider text-slate-800">
                          Created By
                        </th>

                        <th className="px-5 py-4 text-xs font-bold uppercase tracking-wider text-slate-800">
                          Due Date
                        </th>

                        {role === "ADMIN" && (
                          <th className="px-5 py-4 text-center text-xs font-bold uppercase tracking-wider text-slate-800">
                            Action
                          </th>
                        )}
                      </tr>
                    </thead>

                    <tbody className="divide-y divide-slate-200">
                      {visibleProjects.map((project) => {
                        const status = statusConfig[project.status];
                        const priority = priorityConfig[project.priority];

                        const PriorityIcon = priority.icon;

                        return (
                          <tr
                            key={project.id}
                            onClick={() =>
                              router.push(
                                `/workspace/${workspaceId}/project/${project.id}`
                              )
                            }
                            className="group cursor-pointer transition-colors hover:bg-[#F5F9FE]"
                          >
                            {/* Project */}
                            <td className="px-6 py-4">
                              <div className="flex min-w-0 items-center gap-3">
                                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EAF2FC] text-[#174B80] transition group-hover:bg-[#174B80] group-hover:text-white">
                                  <FolderKanban size={19} />
                                </div>

                                <div className="min-w-0">
                                  <Link
                                    href={`/workspace/${workspaceId}/project/${project.id}`}
                                    onClick={(event) => event.stopPropagation()}
                                    className="block max-w-[230px] truncate text-sm font-bold text-slate-900 transition hover:text-[#2463A6]"
                                  >
                                    {project.name}
                                  </Link>

                                  <p className="mt-1 max-w-[230px] truncate text-xs font-medium text-slate-600">
                                    {project.description || "No description"}
                                  </p>
                                </div>
                              </div>
                            </td>

                            {/* Status */}
                            <td className="px-5 py-4">
                              <span
                                className={`inline-flex items-center gap-2 whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-bold ${status.style}`}
                              >
                                <span
                                  className={`h-1.5 w-1.5 rounded-full ${status.dot}`}
                                />
                                {status.label}
                              </span>
                            </td>

                            {/* Priority */}
                            <td className="px-5 py-4">
                              <span
                                className={`inline-flex items-center gap-1.5 text-sm font-bold ${priority.style}`}
                              >
                                <PriorityIcon size={15} />
                                {priority.label}
                              </span>
                            </td>

                            {/* Tasks */}
                            <td className="px-5 py-4">
                              <div className="inline-flex items-center gap-2 text-sm font-semibold text-slate-800">
                                <ListTodo size={16} className="text-[#2463A6]" />
                                {project._count.tasks}
                              </div>
                            </td>

                            {/* Created By */}
                            <td className="px-5 py-4">
                              <div className="flex items-center gap-2.5">
                                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-violet-100 text-[11px] font-bold text-violet-800">
                                  {project.createdBy.name ? (
                                    getInitials(project.createdBy.name)
                                  ) : (
                                    <UserRound size={15} />
                                  )}
                                </div>

                                <span className="whitespace-nowrap text-sm font-semibold text-slate-800">
                                  {project.createdBy.name || "Unknown"}
                                </span>
                              </div>
                            </td>

                            {/* Due Date */}
                            <td className="px-5 py-4">
                              <div className="flex items-center gap-2 whitespace-nowrap text-sm font-semibold text-slate-700">
                                <CalendarDays
                                  size={15}
                                  className="text-[#2463A6]"
                                />
                                {formatDate(project.dueDate)}
                              </div>
                            </td>

                            {/* Delete */}
                            {role === "ADMIN" && (
                              <td className="px-5 py-4 text-center">
                                <button
                                  type="button"
                                  onClick={(event) => {
                                    event.stopPropagation();
                                    setSelectedProject(project);
                                  }}
                                  aria-label={`Delete ${project.name}`}
                                  title="Delete project"
                                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 transition hover:bg-red-50 hover:text-red-600"
                                >
                                  <Trash2 size={16} />
                                </button>
                              </td>
                            )}
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Show More */}
              <div className="mt-6 flex flex-col items-center gap-3">
                <p className="text-xs font-semibold text-slate-600">
                  Showing {visibleProjects.length} of {projects.length} projects
                </p>

                {hasMoreProjects && (
                  <button
                    type="button"
                    onClick={() =>
                      setVisibleCount((previous) =>
                        Math.min(previous + 10, projects.length)
                      )
                    }
                    className="inline-flex items-center gap-2 rounded-xl border border-[#2463A6]/30 bg-white px-5 py-2.5 text-sm font-bold text-[#174B80] transition hover:bg-[#EFF5FC]"
                  >
                    See More Projects
                    <ChevronDown size={16} />
                  </button>
                )}
              </div>
            </>
          ) : (
            /* Empty State */
            <div className="rounded-2xl border border-slate-300 bg-white px-6 py-20 text-center shadow-sm">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#EAF2FC]">
                <FolderKanban size={28} className="text-[#174B80]" />
              </div>

              <h3 className="mt-5 text-lg font-bold text-slate-950">
                No projects yet
              </h3>

              <p className="mx-auto mt-2 max-w-sm text-sm font-medium leading-6 text-slate-600">
                {role === "ADMIN"
                  ? "Your workspace doesn't have any projects yet. Create your first project to get started."
                  : "Your workspace doesn't have any projects yet. Check back when an administrator creates one."}
              </p>

              {/* Only show this button when the form is closed */}
              {role === "ADMIN" && !showForm && (
                <button
                  type="button"
                  onClick={() => setShowForm(true)}
                  className="mt-6 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#2463A6] to-[#174B80] px-5 py-2.5 text-sm font-bold text-white shadow-md shadow-[#174B80]/15 transition hover:-translate-y-0.5 hover:shadow-lg"
                >
                  <Plus size={18} />
                  Create Project
                </button>
              )}
            </div>
          )}
        </section>
      </div>

      {/* Delete Confirmation */}
      {selectedProject && (
        <DeleteProjectDialog
          project={selectedProject}
          workspaceId={workspaceId}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </div>
  );
}

/* Delete Confirmation Dialog */
function DeleteProjectDialog({
  project,
  workspaceId,
  onClose,
}: {
  project: Project;
  workspaceId: string;
  onClose: () => void;
}) {
  const router = useRouter();

  const [state, formAction, isPending] = useActionState(
    async (
      _previousState: DeleteState,
      formData: FormData
    ): Promise<DeleteState> => {
      const projectId = formData.get("projectId");

      if (typeof projectId !== "string" || !projectId) {
        return {
          success: false,
          message: "Invalid project. Please try again.",
        };
      }

      try {
        const result = await deleteProjectAction({
          projectId,
          workspaceId,
        });

        if (!result.success) {
          return {
            success: false,
            message: result.message,
          };
        }

        onClose();
        router.refresh();

        return {
          success: true,
          message: result.message,
        };
      } catch {
        return {
          success: false,
          message: "Something went wrong. Please try again.",
        };
      }
    },
    initialDeleteState
  );

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/45 px-4 py-6 backdrop-blur-[3px]"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && !isPending) {
          onClose();
        }
      }}
    >
      <div
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="delete-dialog-title"
        aria-describedby="delete-dialog-description"
        className="w-full max-w-[440px] overflow-hidden rounded-2xl border border-slate-300 bg-white shadow-2xl"
      >
        {/* Dialog Header */}
        <div className="flex items-start justify-between border-b border-slate-200 px-6 py-5">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-red-50">
              <Trash2 size={21} className="text-red-600" />
            </div>

            <div>
              <h2
                id="delete-dialog-title"
                className="text-base font-bold text-slate-950"
              >
                Delete project
              </h2>

              <p className="mt-0.5 text-xs font-semibold text-slate-600">
                Permanent deletion
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={isPending}
            aria-label="Close dialog"
            className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900 disabled:opacity-50"
          >
            <X size={19} />
          </button>
        </div>

        {/* Dialog Content */}
        <div className="px-6 py-6">
          <p
            id="delete-dialog-description"
            className="text-sm font-medium leading-6 text-slate-700"
          >
            Are you sure you want to delete this project? This action is
            permanent and cannot be undone.
          </p>

          {/* Project Details */}
          <div className="mt-5 flex items-center gap-3 rounded-xl bg-[#F5F9FE] p-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#EAF2FC]">
              <FolderKanban size={19} className="text-[#174B80]" />
            </div>

            <div className="min-w-0">
              <p className="truncate text-sm font-bold text-slate-950">
                {project.name}
              </p>

              <p className="mt-0.5 text-xs font-semibold text-slate-600">
                {project._count.tasks} associated{" "}
                {project._count.tasks === 1 ? "task" : "tasks"}
              </p>
            </div>
          </div>

          {/* Warning */}
          <div className="mt-4 flex gap-3 rounded-xl border border-red-200 bg-red-50 p-4">
            <AlertTriangle
              size={19}
              className="mt-0.5 shrink-0 text-red-600"
            />

            <div>
              <p className="text-sm font-bold text-red-800">
                This will also delete all project tasks.
              </p>

              <p className="mt-1 text-xs font-medium leading-5 text-red-700">
                All tasks and their associated project data will be permanently
                removed.
              </p>
            </div>
          </div>

          {state.message && !state.success && (
            <p
              role="alert"
              className="mt-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700"
            >
              {state.message}
            </p>
          )}
        </div>

        {/* Dialog Actions */}
        <form
          action={formAction}
          className="flex flex-col-reverse gap-3 border-t border-slate-200 px-6 py-4 sm:flex-row sm:justify-end"
        >
          <input type="hidden" name="projectId" value={project.id} />

          <button
            type="button"
            onClick={onClose}
            disabled={isPending}
            className="rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-bold text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={isPending}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-red-600 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isPending ? (
              <>
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                Deleting...
              </>
            ) : (
              <>
                <Trash2 size={15} />
                Delete Project
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
