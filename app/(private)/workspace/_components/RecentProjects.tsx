
import Link from "next/link";
import {
  ArrowRight,
  FolderKanban,
  CalendarDays,
  ListChecks,
  MoreHorizontal,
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
  PLANNING: "bg-[#EDF3FA] text-[#2463A6]",
  ACTIVE: "bg-[#EDF7F1] text-[#278052]",
  COMPLETED: "bg-[#EAF5EE] text-[#23845A]",
  ON_HOLD: "bg-[#FBF3E9] text-[#B77928]",
  CANCELLED: "bg-[#FCEEEE] text-[#C44E4E]",
};

const priorityStyles: Record<string, string> = {
  LOW: "bg-[#EDF7F1] text-[#278052]",
  MEDIUM: "bg-[#FBF3E9] text-[#B77928]",
  HIGH: "bg-[#FCEEEE] text-[#C44E4E]",
};

const statusLabels: Record<string, string> = {
  PLANNING: "Planning",
  ACTIVE: "Active",
  COMPLETED: "Completed",
  ON_HOLD: "On Hold",
  CANCELLED: "Cancelled",
};

export default function RecentProjects({
  workspaceId,
  projects,
}: RecentProjectsProps) {
  return (
    <section className="overflow-hidden rounded-2xl border border-[#E9EDF2] bg-white shadow-[0_2px_8px_rgba(31,45,61,0.03)]">

      {/* Section Header */}
      <div className="flex flex-col justify-between gap-4 border-b border-[#EDF0F4] px-6 py-5 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#EDF3FA] text-[#2463A6]">
              <FolderKanban size={17} />
            </div>

            <h2 className="text-base font-semibold text-[#263445]">
              Recent Projects
            </h2>
          </div>

          <p className="mt-2 text-xs text-[#8995A1]">
            Your latest workspace projects and their current status.
          </p>
        </div>

        <Link
          href={`/workspace/${workspaceId}/projects`}
          className="inline-flex items-center gap-2 self-start rounded-lg border border-[#E4EAF0] px-4 py-2 text-xs font-semibold text-[#2463A6] transition-colors hover:border-[#C9D8E8] hover:bg-[#F5F8FC] sm:self-auto"
        >
          View all projects
          <ArrowRight size={14} />
        </Link>
      </div>

      {/* Project Cards */}
      {projects.length === 0 ? (
        <div className="flex flex-col items-center justify-center px-5 py-16 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EDF3FA] text-[#2463A6]">
            <Layers3 size={26} />
          </div>

          <h3 className="mt-4 text-sm font-semibold text-[#263445]">
            No projects yet
          </h3>

          <p className="mt-1 max-w-xs text-xs leading-5 text-[#8995A1]">
            Your workspace projects will appear here once they have been created.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 p-5 md:grid-cols-2 2xl:grid-cols-3">
          {projects.map((project) => {
            const taskCount = project._count.tasks;

            return (
              <Link
                key={project.id}
                href={`/workspace/${workspaceId}/projects/${project.id}`}
                className="group flex min-w-0 flex-col rounded-xl border border-[#E8EDF2] bg-white p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#CAD9E8] hover:shadow-[0_8px_22px_rgba(31,45,61,0.06)]"
              >
                {/* Project Heading */}
                <div className="flex items-start justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EDF3FA] text-[#2463A6]">
                      <FolderKanban size={19} />
                    </div>

                    <div className="min-w-0">
                      <h3 className="truncate text-sm font-semibold text-[#263445] group-hover:text-[#2463A6]">
                        {project.name}
                      </h3>

                      <p className="mt-1 text-[11px] text-[#9AA4AF]">
                        Workspace project
                      </p>
                    </div>
                  </div>

                  <MoreHorizontal
                    size={19}
                    className="shrink-0 text-[#A1ACB7]"
                  />
                </div>

                {/* Description */}
                <p className="mt-4 min-h-[36px] text-xs leading-[18px] text-[#7B8794]">
                  {project.description || "No project description provided."}
                </p>

                {/* Status and Priority */}
                <div className="mt-4 flex flex-wrap items-center gap-2">
                  <span
                    className={`rounded-full px-2.5 py-1 text-[10px] font-semibold ${
                      statusStyles[project.status] ||
                      "bg-[#F1F3F5] text-[#687482]"
                    }`}
                  >
                    {statusLabels[project.status] ||
                      project.status.replaceAll("_", " ")}
                  </span>

                  <span
                    className={`rounded-full px-2.5 py-1 text-[10px] font-semibold ${
                      priorityStyles[project.priority] ||
                      "bg-[#F1F3F5] text-[#687482]"
                    }`}
                  >
                    {project.priority.charAt(0) +
                      project.priority.slice(1).toLowerCase()}{" "}
                    Priority
                  </span>
                </div>

                {/* Task Summary */}
                <div className="mt-5 rounded-xl bg-[#F5F7F9] p-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <ListChecks
                        size={15}
                        className="text-[#718092]"
                      />

                      <span className="text-xs font-medium text-[#65717E]">
                        Tasks
                      </span>
                    </div>

                    <span className="text-sm font-semibold text-[#263445]">
                      {taskCount}
                    </span>
                  </div>

                  <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-[#E5EAF0]">
                    <div
                      className="h-full w-full rounded-full bg-[#C8D6E5]"
                    />
                  </div>

                  <p className="mt-2 text-[10px] text-[#8995A1]">
                    {taskCount === 1
                      ? "1 task in this project"
                      : `${taskCount} tasks in this project`}
                  </p>
                </div>

                {/* Card Footer */}
                <div className="mt-4 flex items-center justify-between gap-2 border-t border-[#F0F2F5] pt-3">
                  <div className="flex items-center gap-1.5 text-[#8995A1]">
                    <CalendarDays size={13} />

                    <span className="text-[10px]">
                      Updated{" "}
                      {new Date(project.updatedAt).toLocaleDateString(
                        "en-GB",
                        {
                          day: "2-digit",
                          month: "short",
                          year: "numeric",
                        }
                      )}
                    </span>
                  </div>

                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#F5F7F9] text-[#758394] transition-colors group-hover:bg-[#EDF3FA] group-hover:text-[#2463A6]">
                    <ArrowRight size={14} />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </section>
  );
}
