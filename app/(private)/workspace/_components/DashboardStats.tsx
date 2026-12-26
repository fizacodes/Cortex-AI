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
      icon: FolderKanban,
      color: "bg-blue-50 text-blue-600",
    },
    {
      label: "Active Projects",
      value: stats.activeProjects,
      icon: Activity,
      color: "bg-emerald-50 text-emerald-600",
    },
    {
      label: "Total Tasks",
      value: stats.totalTasks,
      icon: ListTodo,
      color: "bg-violet-50 text-violet-600",
    },
    {
      label: "Completed Tasks",
      value: stats.completedTasks,
      icon: CheckCircle2,
      color: "bg-orange-50 text-orange-600",
    },
  ];

  return (
    <div className="space-y-5">
      {/* Invite Member - Admin Only */}
      {role === "ADMIN" && (
        <div className="flex justify-end">
          <InviteMember workspaceId={workspaceId} />
        </div>
      )}

      {/* Dashboard Statistics */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((card) => {
          const Icon = card.icon;

          return (
            <div
              key={card.label}
              className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-slate-500">
                  {card.label}
                </p>

                <div className={`rounded-xl p-2.5 ${card.color}`}>
                  <Icon size={19} strokeWidth={2} />
                </div>
              </div>

              <p className="mt-5 text-3xl font-semibold tracking-tight text-slate-800">
                {card.value}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}