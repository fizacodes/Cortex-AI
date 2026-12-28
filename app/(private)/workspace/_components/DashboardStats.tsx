
import {
  FolderKanban,
  Activity,
  ListTodo,
  CheckCircle2,
  ArrowUpRight,
} from "lucide-react";

import InviteMember from "./InviteMember";

type DashboardStatsProps = {
  workspaceId: string;
  role: "ADMIN" | "MEMBER";
  stats: {
    totalProjects: number;
    activeProjects: number;
    totalTasks: number;
    completedTasks: number;
  };
};

export default function DashboardStats({
  stats,
  workspaceId,
  role,
}: DashboardStatsProps) {
  const cards = [
    {
      label: "Total Projects",
      value: stats.totalProjects,
      icon: FolderKanban,
      iconColor: "text-[#2463A6]",
      background: "bg-[#EDF3FA]",
      description: "Projects in your workspace",
    },
    {
      label: "Active Projects",
      value: stats.activeProjects,
      icon: Activity,
      iconColor: "text-[#27956A]",
      background: "bg-[#EDF7F1]",
      description: "Currently in progress",
    },
    {
      label: "Total Tasks",
      value: stats.totalTasks,
      icon: ListTodo,
      iconColor: "text-[#8057B5]",
      background: "bg-[#F2EFFA]",
      description: "Across all projects",
    },
    {
      label: "Completed Tasks",
      value: stats.completedTasks,
      icon: CheckCircle2,
      iconColor: "text-[#D58A38]",
      background: "bg-[#FBF3E9]",
      description: "Successfully completed",
    },
  ];

  return (
    <section className="space-y-4">

      {/* Section Heading */}
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
      

        {role === "ADMIN" && (
          <InviteMember workspaceId={workspaceId} />
        )}
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((card) => {
          const Icon = card.icon;

          return (
            <div
              key={card.label}
              className="group rounded-2xl border border-[#E9EDF2] bg-white p-5 shadow-[0_2px_8px_rgba(31,45,61,0.03)] transition-all duration-200 hover:-translate-y-1 hover:border-[#D9E3EE] hover:shadow-[0_8px_24px_rgba(31,45,61,0.07)]"
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-[13px] font-medium text-[#738091]">
                    {card.label}
                  </p>

                  <p className="mt-4 text-[32px] font-bold leading-none tracking-tight text-[#202B38]">
                    {card.value}
                  </p>
                </div>

                <div
                  className={`flex h-11 w-11 items-center justify-center rounded-xl ${card.background}`}
                >
                  <Icon
                    size={21}
                    strokeWidth={2}
                    className={card.iconColor}
                  />
                </div>
              </div>

              <div className="mt-5 flex items-center gap-2 border-t border-[#F0F2F5] pt-3">
                <ArrowUpRight
                  size={14}
                  className="text-[#9AA6B2]"
                />

                <p className="text-[11px] text-[#8995A1]">
                  {card.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
