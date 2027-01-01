
import {
  FolderKanban,
  Activity,
  ListTodo,
  CheckCircle2,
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
      description: "Projects in your workspace",
      icon: FolderKanban,
      iconColor: "text-[#2463A6]",
      iconBackground: "bg-[#EAF2FA]",
      accent: "bg-[#2463A6]",
    },
    {
      label: "Active Projects",
      value: stats.activeProjects,
      description: "Currently in progress",
      icon: Activity,
      iconColor: "text-emerald-700",
      iconBackground: "bg-emerald-50",
      accent: "bg-emerald-600",
    },
    {
      label: "Total Tasks",
      value: stats.totalTasks,
      description: "Across all projects",
      icon: ListTodo,
      iconColor: "text-violet-700",
      iconBackground: "bg-violet-50",
      accent: "bg-violet-600",
    },
    {
      label: "Completed Tasks",
      value: stats.completedTasks,
      description: "Successfully completed",
      icon: CheckCircle2,
      iconColor: "text-amber-700",
      iconBackground: "bg-amber-50",
      accent: "bg-amber-600",
    },
  ];

  return (
    <section className="space-y-4">

      {/* Section Header */}
      <div className="flex items-center justify-between">
       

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
              className="relative overflow-hidden rounded-xl border border-slate-300 bg-white p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-400 hover:shadow-md"
            >
              {/* Accent */}
              <div
                className={`absolute inset-x-0 top-0 h-1 ${card.accent}`}
              />

              <div className="flex items-start justify-between">
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-slate-600">
                    {card.label}
                  </p>

                  <p className="mt-4 text-4xl font-bold leading-none tracking-tight text-[#102A43]">
                    {card.value}
                  </p>
                </div>

                <div
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${card.iconBackground}`}
                >
                  <Icon
                    size={23}
                    strokeWidth={2.2}
                    className={card.iconColor}
                  />
                </div>
              </div>

              <p className="mt-5 text-xs font-medium text-slate-600">
                {card.description}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
