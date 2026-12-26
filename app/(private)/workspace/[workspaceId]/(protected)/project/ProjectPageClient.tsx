"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  FolderKanban,
  Plus,
  CalendarDays,
  ListTodo,
  X,
  ArrowUpRight,
  Trash2,
  AlertTriangle,
  Clock3,
  CheckCircle2,
  CircleDot,
  PauseCircle,
  Ban,
  ArrowDown,
  ArrowUp,
  Minus,
} from "lucide-react";

import CreateProjectForm from "./ProjectForm";
import { deleteProjectAction } from "@/app/actions/workspace/deleteProjectAction";

type Project = {
  id: string;
  name: string;
  description: string | null;
  status: "PLANNING" | "ACTIVE" | "COMPLETED" | "ON_HOLD" | "CANCELLED";
  priority: "LOW" | "MEDIUM" | "HIGH";
  startDate: Date | null;
  dueDate: Date | null;
  createdAt: Date;
  _count: {
    tasks: number;
  };
};

type ProjectsPageClientProps = {
  workspaceId: string;
  role: "ADMIN" | "MEMBER";
  projects: Project[];
};

const statusConfig = {
  PLANNING: {
    label: "Planning",
    icon: Clock3,
    style: "bg-slate-100 text-slate-600 border-slate-200",
    dot: "bg-slate-400",
  },
  ACTIVE: {
    label: "Active",
    icon: CircleDot,
    style: "bg-blue-50 text-blue-700 border-blue-100",
    dot: "bg-blue-500",
  },
  COMPLETED: {
    label: "Completed",
    icon: CheckCircle2,
    style: "bg-emerald-50 text-emerald-700 border-emerald-100",
    dot: "bg-emerald-500",
  },
  ON_HOLD: {
    label: "On Hold",
    icon: PauseCircle,
    style: "bg-amber-50 text-amber-700 border-amber-100",
    dot: "bg-amber-500",
  },
  CANCELLED: {
    label: "Cancelled",
    icon: Ban,
    style: "bg-red-50 text-red-600 border-red-100",
    dot: "bg-red-500",
  },
};

const priorityConfig = {
  LOW: {
    label: "Low",
    icon: ArrowDown,
    style: "text-slate-500",
  },
  MEDIUM: {
    label: "Medium",
    icon: Minus,
    style: "text-blue-600",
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

export default function ProjectsPageClient({
  workspaceId,
  role,
  projects,
}: ProjectsPageClientProps) {
  const router = useRouter();

  const [showForm, setShowForm] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState("");

  async function handleDeleteProject() {
    if (!selectedProject || isDeleting) return;

    setIsDeleting(true);
    setDeleteError("");

    try {
      const result = await deleteProjectAction({
        projectId: selectedProject.id,
        workspaceId,
      });

      if (!result.success) {
        setDeleteError(result.message);
        return;
      }

      setSelectedProject(null);
      router.refresh();
    } catch {
      setDeleteError("Something went wrong. Please try again.");
    } finally {
      setIsDeleting(false);
    }
  }

  function openDeleteDialog(project: Project) {
    setSelectedProject(project);
    setDeleteError("");
  }

  function closeDeleteDialog() {
    if (isDeleting) return;

    setSelectedProject(null);
    setDeleteError("");
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <div className="mx-auto w-full max-w-[1500px] px-5 py-9 sm:px-8 lg:px-10 lg:py-11">

        {/* Page Header */}
        <div className="mb-9 flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-blue-100 bg-blue-50">
              <FolderKanban size={23} className="text-blue-600" />
            </div>

            <div>
              <h1 className="text-2xl font-bold tracking-tight text-slate-900">
                Projects
              </h1>

              <p className="mt-1.5 text-sm text-slate-500">
                Organize your work and keep track of project progress.
              </p>
            </div>
          </div>

          {role === "ADMIN" && (
            <button
              type="button"
              onClick={() => setShowForm((prev) => !prev)}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-sm shadow-blue-600/20 transition hover:bg-blue-700 active:scale-[0.98]"
            >
              {showForm ? <X size={18} /> : <Plus size={18} />}
              {showForm ? "Close Form" : "New Project"}
            </button>
          )}
        </div>

        {/* Create Project Form */}
        {showForm && role === "ADMIN" && (
          <div className="mb-9 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="border-b border-slate-100 px-6 py-5 sm:px-8">
              <h2 className="text-lg font-semibold text-slate-900">
                Create a New Project
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Add project details and define its requirements.
              </p>
            </div>

            <div className="p-6 sm:p-8">
              <CreateProjectForm workspaceId={workspaceId} />
            </div>
          </div>
        )}

        {/* Projects Heading */}
        <div className="mb-6 flex items-end justify-between">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">
              All Projects
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Browse and manage your workspace projects.
            </p>
          </div>

          <span className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-600">
            {projects.length} {projects.length === 1 ? "Project" : "Projects"}
          </span>
        </div>

        {/* Projects Grid */}
        {projects.length > 0 ? (
          <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
            {projects.map((project) => {
              const status = statusConfig[project.status];
              const priority = priorityConfig[project.priority];

              const StatusIcon = status.icon;
              const PriorityIcon = priority.icon;

              return (
                <article
                  key={project.id}
                  className="group relative overflow-hidden rounded-2xl border border-slate-200/90 bg-white transition-all duration-200 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-slate-200/60"
                >
                  {/* Top Accent */}
                  <div className="h-1 w-full bg-gradient-to-r from-blue-500 via-blue-400 to-cyan-400 opacity-70 transition group-hover:opacity-100" />

                  <div className="p-6 sm:p-7">

                    {/* Card Header */}
                    <div className="flex items-start justify-between gap-4">
                      <Link
                        href={`/workspace/${workspaceId}/project/${project.id}`}
                        className="flex min-w-0 flex-1 items-center gap-4"
                      >
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 transition group-hover:bg-blue-100">
                          <FolderKanban
                            size={23}
                            className="text-blue-600"
                          />
                        </div>

                        <div className="min-w-0">
                          <h3 className="truncate text-base font-bold text-slate-900 transition group-hover:text-blue-600">
                            {project.name}
                          </h3>

                          <p className="mt-1 text-xs text-slate-400">
                            Created {formatDate(project.createdAt)}
                          </p>
                        </div>
                      </Link>

                      <div className="flex shrink-0 items-center gap-2">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-semibold ${status.style}`}
                        >
                          <span className={`h-1.5 w-1.5 rounded-full ${status.dot}`} />
                          {status.label}
                        </span>

                        {role === "ADMIN" && (
                          <button
                            type="button"
                            onClick={() => openDeleteDialog(project)}
                            aria-label={`Delete ${project.name}`}
                            title="Delete project"
                            className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition hover:bg-red-50 hover:text-red-600"
                          >
                            <Trash2 size={16} />
                          </button>
                        )}
                      </div>
                    </div>

                    {/* Description */}
                    <Link
                      href={`/workspace/${workspaceId}/project/${project.id}`}
                      className="block"
                    >
                      <p className="mt-6 min-h-[48px] text-sm leading-6 text-slate-500">
                        {project.description || "No description provided for this project."}
                      </p>

                      {/* Project Details */}
                      <div className="mt-6 grid grid-cols-3 divide-x divide-slate-100 rounded-xl border border-slate-100 bg-slate-50/70 py-4">
                        <div className="px-3 sm:px-4">
                          <div className="mb-2 flex items-center gap-2 text-xs text-slate-400">
                            <ListTodo size={15} />
                            Tasks
                          </div>

                          <p className="text-lg font-bold text-slate-800">
                            {project._count.tasks}
                          </p>
                        </div>

                        <div className="px-3 sm:px-4">
                          <div className="mb-2 flex items-center gap-2 text-xs text-slate-400">
                            <CalendarDays size={15} />
                            Due Date
                          </div>

                          <p className="text-sm font-semibold text-slate-800">
                            {formatDate(project.dueDate)}
                          </p>
                        </div>

                        <div className="px-3 sm:px-4">
                          <div className="mb-2 flex items-center gap-2 text-xs text-slate-400">
                            <PriorityIcon size={15} />
                            Priority
                          </div>

                          <p className={`text-sm font-semibold ${priority.style}`}>
                            {priority.label}
                          </p>
                        </div>
                      </div>
                    </Link>

                    {/* Card Footer */}
                    <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                      <span className="text-xs font-medium text-slate-400">
                        Project overview
                      </span>

                      <Link
                        href={`/workspace/${workspaceId}/project/${project.id}`}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 transition-all hover:gap-2.5"
                      >
                        View project
                        <ArrowUpRight size={16} />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          /* Empty State */
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-20 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50">
              <FolderKanban size={28} className="text-blue-500" />
            </div>

            <h3 className="mt-5 text-lg font-bold text-slate-900">
              No projects yet
            </h3>

            <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-slate-500">
              {role === "ADMIN"
                ? "Your workspace doesn't have any projects yet. Create your first project to get started."
                : "Your workspace doesn't have any projects yet. Check back when an administrator creates one."}
            </p>

            {role === "ADMIN" && (
              <button
                type="button"
                onClick={() => setShowForm(true)}
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
              >
                <Plus size={18} />
                Create Project
              </button>
            )}
          </div>
        )}
      </div>

      {/* Delete Confirmation Dialog */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/45 px-4 py-6 backdrop-blur-[3px]"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              closeDeleteDialog();
            }
          }}
        >
          <div
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="delete-dialog-title"
            aria-describedby="delete-dialog-description"
            className="w-full max-w-[440px] overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl shadow-slate-950/20"
          >
            {/* Dialog Header */}
            <div className="flex items-start justify-between border-b border-slate-100 px-6 py-5">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-red-50">
                  <Trash2 size={21} className="text-red-600" />
                </div>

                <div>
                  <h2
                    id="delete-dialog-title"
                    className="text-base font-bold text-slate-900"
                  >
                    Delete project
                  </h2>

                  <p className="mt-0.5 text-xs text-slate-500">
                    Permanent deletion
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={closeDeleteDialog}
                disabled={isDeleting}
                aria-label="Close dialog"
                className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 disabled:opacity-50"
              >
                <X size={19} />
              </button>
            </div>

            {/* Dialog Body */}
            <div className="px-6 py-6">
              <p
                id="delete-dialog-description"
                className="text-sm leading-6 text-slate-600"
              >
                Are you sure you want to delete this project? This action is
                permanent and cannot be undone.
              </p>

              {/* Selected Project */}
              <div className="mt-5 flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white shadow-sm">
                  <FolderKanban size={19} className="text-blue-600" />
                </div>

                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-slate-900">
                    {selectedProject.name}
                  </p>

                  <p className="mt-0.5 text-xs text-slate-500">
                    {selectedProject._count.tasks} associated{" "}
                    {selectedProject._count.tasks === 1 ? "task" : "tasks"}
                  </p>
                </div>
              </div>

              {/* Warning */}
              <div className="mt-4 flex gap-3 rounded-xl border border-red-100 bg-red-50/70 p-4">
                <AlertTriangle
                  size={19}
                  className="mt-0.5 shrink-0 text-red-600"
                />

                <div>
                  <p className="text-sm font-semibold text-red-800">
                    This will also delete all project tasks.
                  </p>

                  <p className="mt-1 text-xs leading-5 text-red-700">
                    All tasks and their associated project data will be
                    permanently removed.
                  </p>
                </div>
              </div>

              {/* Error */}
              {deleteError && (
                <p
                  role="alert"
                  className="mt-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
                >
                  {deleteError}
                </p>
              )}
            </div>

            {/* Dialog Footer */}
            <div className="flex flex-col-reverse gap-3 border-t border-slate-100 bg-slate-50/70 px-6 py-4 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={closeDeleteDialog}
                disabled={isDeleting}
                className="rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleDeleteProject}
                disabled={isDeleting}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-red-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isDeleting ? (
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
            </div>
          </div>
        </div>
      )}
    </div>
  );
}