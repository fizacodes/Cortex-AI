
import Link from "next/link";
import {
  ArrowRight,
  FolderKanban,
  CalendarDays,
  ListChecks,
  Layers3,
} from "lucide-react";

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
  PLANNING: "bg-blue-50 text-[#2463A6]",
  ACTIVE: "bg-emerald-50 text-emerald-800",
  COMPLETED: "bg-green-100 text-green-800",
  ON_HOLD: "bg-amber-50 text-amber-800",
  CANCELLED: "bg-rose-50 text-rose-800",
};

const priorityStyles: Record<string, string> = {
  LOW: "bg-slate-100 text-slate-700",
  MEDIUM: "bg-amber-50 text-amber-800",
  HIGH: "bg-rose-50 text-rose-800",
};

const statusLabels: Record<string, string> = {
  PLANNING: "Planning",
  ACTIVE: "Active",
  COMPLETED: "Completed",
  ON_HOLD: "On Hold",
  CANCELLED: "Cancelled",
};

function formatDate(date: Date) {
  return new Intl.DateTimeFormat("en", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(date));
}

export default function RecentProjects({
  workspaceId,
  projects,
}: RecentProjectsProps) {
  // Display only the four most recently updated projects.
  const recentProjects = [...projects]
    .sort(
      (a, b) =>
        new Date(b.updatedAt).getTime() -
        new Date(a.updatedAt).getTime()
    )
    .slice(0, 4);

  return (
    <section className="overflow-hidden rounded-xl border border-slate-300 bg-white">

      {/* Section Header */}
      <div className="flex flex-col justify-between gap-3 border-b border-slate-300 px-5 py-4 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#EAF2FA] text-[#174B80]">
              <FolderKanban size={19} />
            </div>

            <h2 className="text-lg font-bold tracking-tight text-[#102A43]">
              Recent Projects
            </h2>
          </div>

          <p className="mt-1 text-sm font-medium text-slate-600">
            Your four most recently updated projects.
          </p>
        </div>

        <Link
          href={`/workspace/${workspaceId}/projects`}
          className="inline-flex items-center gap-2 self-start rounded-lg bg-gradient-to-r from-[#2463A6] to-[#174B80] px-4 py-2.5 text-xs font-semibold text-white transition hover:opacity-90 sm:self-auto"
        >
          View all projects
          <ArrowRight size={14} />
        </Link>
      </div>

      {/* Empty State */}
      {recentProjects.length === 0 ? (
        <div className="flex flex-col items-center justify-center px-5 py-14 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#EAF2FA] text-[#174B80]">
            <Layers3 size={23} />
          </div>

          <h3 className="mt-3 text-base font-bold text-[#102A43]">
            No projects yet
          </h3>

          <p className="mt-1 text-sm font-medium text-slate-600">
            Your workspace projects will appear here once created.
          </p>
        </div>
      ) : (

        /* Projects Table */
        <div className="w-full overflow-x-auto">
          <table className="w-full min-w-[850px] border-collapse text-left">

            <thead>
              <tr className="border-b border-slate-300 bg-slate-50">
                <th className="w-[32%] px-5 py-3.5 text-xs font-bold uppercase tracking-wider text-slate-700">
                  Project
                </th>

                <th className="w-[15%] px-4 py-3.5 text-xs font-bold uppercase tracking-wider text-slate-700">
                  Status
                </th>

                <th className="w-[13%] px-4 py-3.5 text-xs font-bold uppercase tracking-wider text-slate-700">
                  Priority
                </th>

                <th className="w-[12%] px-4 py-3.5 text-xs font-bold uppercase tracking-wider text-slate-700">
                  Tasks
                </th>

                <th className="w-[18%] px-4 py-3.5 text-xs font-bold uppercase tracking-wider text-slate-700">
                  Last Updated
                </th>

                <th className="w-[10%] px-4 py-3.5 text-right text-xs font-bold uppercase tracking-wider text-slate-700">
                  Action
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-200">
              {recentProjects.map((project) => {
                const taskCount = project._count.tasks;

                return (
                  <tr
                    key={project.id}
                    className="transition-colors hover:bg-slate-50"
                  >

                    {/* Project */}
                    <td className="px-5 py-4">
                      <div className="flex min-w-0 items-center gap-3">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#EAF2FA] text-[#174B80]">
                          <FolderKanban size={18} />
                        </div>

                        <div className="min-w-0">
                          <Link
                            href={`/workspace/${workspaceId}/projects/${project.id}`}
                            className="block truncate text-sm font-bold text-[#102A43] transition hover:text-[#2463A6]"
                          >
                            {project.name}
                          </Link>

                          <p className="mt-1 max-w-[250px] truncate text-xs font-medium text-slate-600">
                            {project.description ||
                              "No description provided"}
                          </p>
                        </div>
                      </div>
                    </td>

                    {/* Status */}
                    <td className="px-4 py-4">
                      <span
                        className={`inline-flex whitespace-nowrap rounded-md px-2.5 py-1 text-xs font-bold ${
                          statusStyles[project.status] ||
                          "bg-slate-100 text-slate-700"
                        }`}
                      >
                        {statusLabels[project.status] ||
                          project.status.replaceAll("_", " ")}
                      </span>
                    </td>

                    {/* Priority */}
                    <td className="px-4 py-4">
                      <span
                        className={`inline-flex rounded-md px-2.5 py-1 text-xs font-bold ${
                          priorityStyles[project.priority] ||
                          "bg-slate-100 text-slate-700"
                        }`}
                      >
                        {project.priority.charAt(0) +
                          project.priority.slice(1).toLowerCase()}
                      </span>
                    </td>

                    {/* Tasks */}
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-2">
                        <ListChecks
                          size={16}
                          className="shrink-0 text-[#2463A6]"
                        />

                        <span className="text-sm font-semibold text-slate-700">
                          {taskCount}
                        </span>
                      </div>
                    </td>

                    {/* Last Updated */}
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-2 whitespace-nowrap">
                        <CalendarDays
                          size={15}
                          className="shrink-0 text-[#2463A6]"
                        />

                        <span className="text-sm font-medium text-slate-700">
                          {formatDate(project.updatedAt)}
                        </span>
                      </div>
                    </td>

                    {/* Action */}
                    <td className="px-4 py-4 text-right">
                      <Link
                        href={`/workspace/${workspaceId}/projects/${project.id}`}
                        aria-label={`View ${project.name}`}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-slate-100 text-slate-600 transition hover:bg-[#EAF2FA] hover:text-[#174B80]"
                      >
                        <ArrowRight size={16} />
                      </Link>
                    </td>

                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
