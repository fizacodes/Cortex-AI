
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
  Settings,
  CircleHelp,
  ChevronRight,
  BriefcaseBusiness,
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

  const mainNavigation = [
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
      label: "Team Members",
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

  const isActive = (href: string) => {
    if (href === basePath) {
      return pathname === basePath;
    }

    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <aside className="sticky top-0 flex h-screen w-[260px] shrink-0 flex-col border-r border-[#E9EDF2] bg-white">

      {/* Brand */}
      <div className="flex h-[76px] shrink-0 items-center gap-3 border-b border-[#F0F2F5] px-6">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#2463A6] text-white shadow-sm shadow-blue-200">
          <Workflow size={22} strokeWidth={2.2} />
        </div>

        <div className="flex flex-col">
          <span className="text-[18px] font-bold tracking-tight text-[#202B38]">
            FlowSync
          </span>
          <span className="text-[10px] font-medium tracking-[0.12em] text-[#8A96A3]">
            WORKSPACE
          </span>
        </div>
      </div>

      {/* Workspace Information */}
      <div className="border-b border-[#F0F2F5] px-5 py-5">
        <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.12em] text-[#9AA4AF]">
          Your Workspace
        </p>

        <div className="flex items-center gap-3 rounded-xl border border-[#EDF0F4] bg-[#FAFBFC] p-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#EAF1F8] text-[#2463A6]">
            <BriefcaseBusiness size={18} />
          </div>

          <div className="min-w-0 flex-1">
            <p className="truncate text-[13px] font-semibold text-[#263445]">
              {workspaceName}
            </p>

            <span
              className={`mt-1 inline-flex rounded-md px-2 py-0.5 text-[10px] font-semibold ${
                role === "ADMIN"
                  ? "bg-[#EAF5EE] text-[#278052]"
                  : "bg-[#EAF1F8] text-[#2463A6]"
              }`}
            >
              {role === "ADMIN" ? "ADMIN" : "MEMBER"}
            </span>
          </div>

          <ChevronRight size={15} className="shrink-0 text-[#A3ADB8]" />
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="flex-1 overflow-y-auto px-4 py-6">
        <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[0.12em] text-[#9AA4AF]">
          Menu
        </p>

        <div className="space-y-1">
          {mainNavigation.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`group relative flex items-center gap-3 rounded-lg px-3 py-[11px] text-[13px] font-medium transition-all duration-200 ${
                  active
                    ? "bg-[#EAF1F8] text-[#205C96]"
                    : "text-[#65717E] hover:bg-[#F6F8FA] hover:text-[#263445]"
                }`}
              >
                {active && (
                  <span className="absolute bottom-2 left-0 top-2 w-[3px] rounded-r-full bg-[#2463A6]" />
                )}

                <Icon
                  size={18}
                  strokeWidth={active ? 2.2 : 1.8}
                  className={
                    active
                      ? "text-[#2463A6]"
                      : "text-[#8995A1] group-hover:text-[#526477]"
                  }
                />

                <span>{item.label}</span>

                {item.label === "AI Assistant" && (
                  <span className="ml-auto rounded-md bg-[#F0EDFA] px-1.5 py-0.5 text-[9px] font-bold text-[#8057B5]">
                    AI
                  </span>
                )}
              </Link>
            );
          })}
        </div>

        {/* General Section */}
        <div className="mt-9">
          <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[0.12em] text-[#9AA4AF]">
            General
          </p>

          <div className="space-y-1">
            <Link
              href={`${basePath}/profile`}
              className="group flex items-center gap-3 rounded-lg px-3 py-[11px] text-[13px] font-medium text-[#65717E] transition-colors hover:bg-[#F6F8FA] hover:text-[#263445]"
            >
              <Settings
                size={18}
                strokeWidth={1.8}
                className="text-[#8995A1] group-hover:text-[#526477]"
              />
              Account Settings
            </Link>

            <a
              href="mailto:support@flowsync.com"
              className="group flex items-center gap-3 rounded-lg px-3 py-[11px] text-[13px] font-medium text-[#65717E] transition-colors hover:bg-[#F6F8FA] hover:text-[#263445]"
            >
              <CircleHelp
                size={18}
                strokeWidth={1.8}
                className="text-[#8995A1] group-hover:text-[#526477]"
              />
              Help & Support
            </a>
          </div>
        </div>
      </nav>

      {/* Bottom Workspace Card */}
      <div className="shrink-0 border-t border-[#F0F2F5] p-4">
        <div className="rounded-xl border border-[#E6EDF5] bg-gradient-to-br from-[#F1F6FC] to-[#F8FAFD] p-4">
          <div className="mb-2 flex h-8 w-8 items-center justify-center rounded-lg bg-white text-[#2463A6] shadow-sm">
            <Sparkles size={16} />
          </div>

          <p className="text-[12px] font-semibold text-[#263445]">
            Work smarter with AI
          </p>

          <p className="mt-1 text-[11px] leading-relaxed text-[#788696]">
            Get intelligent task recommendations based on your team's skills.
          </p>

          {role === "ADMIN" && (
            <Link
              href={`${basePath}/ai`}
              className="mt-3 inline-flex items-center gap-1 text-[11px] font-semibold text-[#2463A6] hover:text-[#174B80]"
            >
              Explore AI Assistant
              <ChevronRight size={13} />
            </Link>
          )}
        </div>

        <p className="mt-4 text-center text-[10px] font-medium text-[#A0AAB5]">
          FlowSync Workspace
        </p>
      </div>
    </aside>
  );
}
