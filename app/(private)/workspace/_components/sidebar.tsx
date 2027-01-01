
"use client";

import { useEffect, useState } from "react";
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
  ChevronDown,
  BriefcaseBusiness,
  Check,
} from "lucide-react";

type Workspace = {
  id: string;
  name: string;
  role: "ADMIN" | "MEMBER";
};

type WorkspaceSidebarProps = {
  workspaceId: string;
  workspaceName: string;
  role: "ADMIN" | "MEMBER";
  workspaces: Workspace[];
};

export default function WorkspaceSidebar({
  workspaceId,
  workspaceName,
  role,
  workspaces,
}: WorkspaceSidebarProps) {
  const pathname = usePathname();
  const basePath = `/workspace/${workspaceId}`;

  const [isWorkspaceOpen, setIsWorkspaceOpen] = useState(false);

  // Close dropdown when the route changes
  useEffect(() => {
    setIsWorkspaceOpen(false);
  }, [pathname]);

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
    <aside className="sticky top-0 flex h-screen w-[250px] shrink-0 flex-col border-r border-slate-200 bg-white">

      {/* Brand */}
      <div className="flex h-[72px] shrink-0 items-center gap-3 border-b border-slate-100 px-5">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#2463A6] to-[#174B80] text-white shadow-md shadow-blue-200/70">
          <Workflow size={21} strokeWidth={2.2} />
        </div>

        <div>
          <p className="text-[18px] font-bold tracking-tight text-slate-900">
            Cortex AI
          </p>
          <p className="text-[10px] font-bold tracking-[0.15em] text-slate-500">
            WORKSPACE
          </p>
        </div>
      </div>

      {/* Workspace Switcher */}
      <div className="relative z-20 border-b border-slate-100 px-4 py-4">
        <button
          type="button"
          onClick={() => setIsWorkspaceOpen((prev) => !prev)}
          aria-expanded={isWorkspaceOpen}
          aria-label="Switch workspace"
          className={`group flex w-full items-center gap-3 rounded-xl border p-2.5 text-left transition-all duration-200 ${
            isWorkspaceOpen
              ? "border-[#AFC9E8] bg-[#EDF4FC]"
              : "border-[#DCE7F3] bg-[#F5F8FC] hover:border-[#AFC9E8] hover:bg-[#EDF4FC]"
          }`}
        >
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#DCEBFA] text-[#205C96]">
            <BriefcaseBusiness size={18} strokeWidth={2} />
          </div>

          <div className="min-w-0 flex-1">
            <p className="truncate text-[13px] font-bold text-slate-900">
              {workspaceName}
            </p>

            <span
              className={`mt-1 inline-flex rounded-md px-2 py-0.5 text-[10px] font-bold ${
                role === "ADMIN"
                  ? "bg-[#E5F5EC] text-[#197347]"
                  : "bg-[#E2EDFA] text-[#205C96]"
              }`}
            >
              {role}
            </span>
          </div>

          <ChevronDown
            size={16}
            className={`shrink-0 text-slate-500 transition-transform duration-200 group-hover:text-[#2463A6] ${
              isWorkspaceOpen ? "rotate-180" : ""
            }`}
          />
        </button>

        {/* Dropdown */}
        {isWorkspaceOpen && (
          <div className="absolute left-4 right-4 top-[calc(100%-8px)] overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl shadow-slate-200/70">
            <div className="border-b border-slate-100 px-3 py-3">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                Switch workspace
              </p>
             
            </div>

            <div className="max-h-[280px] overflow-y-auto p-2">
              {workspaces.length > 0 ? (
                workspaces.map((workspace) => {
                  const isCurrent = workspace.id === workspaceId;

                  return (
                    <Link
                      key={workspace.id}
                      href={`/workspace/${workspace.id}`}
                      onClick={() => setIsWorkspaceOpen(false)}
                      className={`flex items-center gap-3 rounded-lg px-3 py-2.5 transition-colors ${
                        isCurrent
                          ? "bg-[#EDF4FC]"
                          : "hover:bg-slate-50"
                      }`}
                    >
                      <div
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                          isCurrent
                            ? "bg-[#DCEBFA] text-[#205C96]"
                            : "bg-slate-100 text-slate-500"
                        }`}
                      >
                        <BriefcaseBusiness size={17} />
                      </div>

                      <div className="min-w-0 flex-1">
                        <p
                          className={`truncate text-[12px] font-bold ${
                            isCurrent
                              ? "text-[#174F87]"
                              : "text-slate-800"
                          }`}
                        >
                          {workspace.name}
                        </p>

                        <p className="mt-0.5 text-[10px] font-medium text-slate-500">
                          {workspace.role === "ADMIN"
                            ? "Administrator"
                            : "Member"}
                        </p>
                      </div>

                      {isCurrent && (
                        <Check
                          size={17}
                          className="shrink-0 text-[#2463A6]"
                        />
                      )}
                    </Link>
                  );
                })
              ) : (
                <p className="px-3 py-5 text-center text-xs text-slate-500">
                  No other workspaces found.
                </p>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-3 py-6">
        <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[0.14em] text-slate-600">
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
                className={`group relative flex items-center gap-3 rounded-lg px-3 py-[10px] text-[13px] font-semibold transition-all duration-200 ${
                  active
                    ? "bg-[#E8F1FC] text-[#174F87] shadow-sm shadow-blue-100/60"
                    : "text-slate-700 hover:bg-[#F0F5FB] hover:text-[#1E4F82]"
                }`}
              >
                {active && (
                  <span className="absolute bottom-2 left-0 top-2 w-[3px] rounded-r-full bg-[#2463A6]" />
                )}

                <Icon
                  size={18}
                  strokeWidth={active ? 2.3 : 2}
                  className={
                    active
                      ? "text-[#2463A6]"
                      : "text-slate-500 group-hover:text-[#2463A6]"
                  }
                />

                <span>{item.label}</span>

                {item.label === "AI Assistant" && (
                  <span className="ml-auto rounded-md bg-[#EEE9FC] px-1.5 py-0.5 text-[9px] font-bold text-[#7650B5]">
                    AI
                  </span>
                )}
              </Link>
            );
          })}
        </div>

        {/* General */}
        <div className="mt-8">
          <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[0.14em] text-slate-600">
            General
          </p>

          <div className="space-y-1">
            <Link
              href={`${basePath}/profile`}
              className="group flex items-center gap-3 rounded-lg px-3 py-[10px] text-[13px] font-semibold text-slate-700 transition-all duration-200 hover:bg-[#F0F5FB] hover:text-[#1E4F82]"
            >
              <Settings
                size={18}
                strokeWidth={2}
                className="text-slate-500 group-hover:text-[#2463A6]"
              />
              Account Settings
            </Link>

            <a
              href="mailto:support@flowsync.com"
              className="group flex items-center gap-3 rounded-lg px-3 py-[10px] text-[13px] font-semibold text-slate-700 transition-all duration-200 hover:bg-[#F0F5FB] hover:text-[#1E4F82]"
            >
              <CircleHelp
                size={18}
                strokeWidth={2}
                className="text-slate-500 group-hover:text-[#2463A6]"
              />
              Help & Support
            </a>
          </div>
        </div>
      </nav>

      {/* AI Feature Card */}
      {role === "ADMIN" && (
        <div className="shrink-0 border-t border-slate-100 p-4">
          <div className="relative overflow-hidden rounded-xl border border-[#D9E7F7] bg-gradient-to-br from-[#EDF5FF] via-[#F5F7FF] to-[#F7F3FF] p-3.5">
            <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-xl bg-white text-[#2463A6] shadow-sm">
              <Sparkles size={18} strokeWidth={2} />
            </div>

            <p className="text-[12px] font-bold text-slate-900">
              Smarter team management
            </p>

            <p className="mt-1 text-[11px] leading-relaxed text-slate-600">
              Get intelligent task recommendations based on your team's skills.
            </p>

            <Link
              href={`${basePath}/ai`}
              className="mt-3 inline-flex items-center gap-1.5 text-[11px] font-bold text-[#205C96] transition-colors hover:text-[#123F70]"
            >
              Explore AI Assistant
              <Sparkles size={12} />
            </Link>
          </div>
        </div>
      )}

      {/* Footer */}
      <div className="border-t border-slate-100 px-4 py-3">
        <p className="text-center text-[10px] font-semibold tracking-wide text-slate-500">
          FlowSync · Team Workspace
        </p>
      </div>
    </aside>
  );
}
