
import Link from "next/link";
import { ArrowRight, FolderKanban } from "lucide-react";

type RecentProjectsProps = {
  workspaceId: string;
  projects: {
    id: string;
    name: string;
    description: string | null;
    status: string;
    priority: string;
    updatedAt: Date;
    _count: {
      tasks: number;
    };
  }[];
};

const statusStyles: Record<string, string> = {
  PLANNING: "bg-blue-50 text-blue-700",
  ACTIVE: "bg-emerald-50 text-emerald-700",
  COMPLETED: "bg-green-50 text-green-700",
  ON_HOLD: "bg-amber-50 text-amber-700",
  CANCELLED: "bg-red-50 text-red-700",
};

const priorityStyles: Record<string, string> = {
  LOW: "text-slate-500",
  MEDIUM: "text-blue-600",
  HIGH: "text-red-600",
};

export default function RecentProjects({
  workspaceId,
  projects,
}: RecentProjectsProps) {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm">
      <div className="flex items-center justify-between border-b border-slate-100 p-5">
        <div>
          <h2 className="font-semibold text-slate-800">
            Recent Projects
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Your latest workspace projects
          </p>
        </div>

        <Link
          href={`/workspace/${workspaceId}/projects`}
          className="flex items-center gap-1.5 text-sm font-medium text-blue-600 transition-colors hover:text-blue-700"
        >
          View all
          <ArrowRight size={15} />
        </Link>
      </div>

      {projects.length === 0 ? (
        <div className="flex flex-col items-center justify-center px-5 py-14 text-center">
          <div className="rounded-2xl bg-blue-50 p-3">
            <FolderKanban size={28} className="text-blue-600" />
          </div>

          <p className="mt-4 font-semibold text-slate-800">
            No projects yet
          </p>

          <p className="mt-1 text-sm text-slate-500">
            Create your first project to get started.
          </p>
        </div>
      ) : (
        <div className="divide-y divide-slate-100">
          {projects.map((project) => (
            <Link
              key={project.id}
              href={`/workspace/${workspaceId}/projects/${project.id}`}
              className="flex flex-col gap-4 p-5 transition-colors hover:bg-slate-50/80 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="min-w-0">
                <h3 className="truncate font-medium text-slate-800">
                  {project.name}
                </h3>

                <p className="mt-1 truncate text-sm text-slate-500">
                  {project.description || "No description provided"}
                </p>

                <p className="mt-2 text-xs text-slate-400">
                  {project._count.tasks} tasks
                  <span className="mx-1.5">·</span>
                  Updated{" "}
                  {new Date(project.updatedAt).toLocaleDateString()}
                </p>
              </div>

              <div className="flex shrink-0 items-center gap-3">
                <span
                  className={`rounded-full px-3 py-1 text-xs font-medium ${
                    statusStyles[project.status] ||
                    "bg-slate-100 text-slate-600"
                  }`}
                >
                  {project.status.replace("_", " ")}
                </span>

                <span
                  className={`text-xs font-semibold ${
                    priorityStyles[project.priority] ||
                    "text-slate-500"
                  }`}
                >
                  {project.priority}
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
