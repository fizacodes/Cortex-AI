
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  FolderKanban,
  CheckSquare,
  Users,
  UserRound,
  Sparkles,
  Workflow,
} from "lucide-react";

type WorkspaceSidebarProps = {
  workspaceId: string;
  workspaceName: string;
  role: "ADMIN" | "MEMBER";
};

export default function WorkspaceSidebar({
  workspaceId,
  workspaceName,
  role,
}: WorkspaceSidebarProps) {
  const pathname = usePathname();

  const basePath = `/workspace/${workspaceId}`;

  const navigation = [
    {
      label: "Dashboard",
      href: basePath,
      icon: LayoutDashboard,
    },
    {
      label: "Projects",
      href: `${basePath}/project`,
      icon: FolderKanban,
    },
    {
      label: "My Tasks",
      href: `${basePath}/my-tasks`,
      icon: CheckSquare,
    },
    {
      label: "Team",
      href: `${basePath}/members`,
      icon: Users,
    },
    {
      label: "Profile",
      href: `${basePath}/profile`,
      icon: UserRound,
    },
    ...(role === "ADMIN"
      ? [
          {
            label: "AI Assistant",
            href: `${basePath}/ai`,
            icon: Sparkles,
          },
        ]
      : []),
  ];

  return (
    <aside className="flex min-h-screen w-64 shrink-0 flex-col border-r border-gray-200 bg-white">

      {/* Brand */}
      <div className="flex h-20 items-center gap-3 border-b border-gray-100 px-5">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600 text-white">
          <Workflow size={21} />
        </div>

        <span className="text-lg font-bold tracking-tight text-gray-900">
          Cortex AI
        </span>
      </div>

      {/* Workspace Information */}
      <div className="border-b border-gray-100 px-5 py-5">
        <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-gray-400">
          Workspace
        </p>

        <div className="flex items-center justify-between gap-2">
          <p className="truncate text-sm font-semibold text-gray-800">
            {workspaceName}
          </p>
        </div>

        <span className="mt-2 inline-flex rounded-md bg-blue-50 px-2 py-1 text-[11px] font-medium text-blue-700">
          {role}
        </span>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1 px-3 py-5">
        {navigation.map((item) => {
          const Icon = item.icon;

          const isActive =
            pathname === item.href ||
            (item.href !== basePath &&
              pathname.startsWith(`${item.href}/`));

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 rounded-md px-3 py-2.5 text-[13px] font-medium transition-colors ${
                isActive
                  ? "bg-blue-50 text-blue-700"
                  : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
              }`}
            >
              <Icon
                size={18}
                strokeWidth={1.8}
                className={
                  isActive ? "text-blue-600" : "text-gray-500"
                }
              />

              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="border-t border-gray-100 px-5 py-4">
        <p className="text-xs font-medium text-gray-400">
          Cortex AI Workspace
        </p>
      </div>
    </aside>
  );
}
