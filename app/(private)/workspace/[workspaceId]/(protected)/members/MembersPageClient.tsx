
"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useActionState, useEffect, useState, type ReactNode } from "react";

import {
  Users,
  ShieldCheck,
  UserRound,
  Trash2,
  X,
  BriefcaseBusiness,
  Clock3,
  Globe,
} from "lucide-react";

import { removeWorkspaceMemberAction } from "@/app/actions/workspace/removeMemberAction";

type Member = {
  id: string;
  name: string;
  email: string;
  imageUrl: string | null;
  bio: string | null;
  jobTitle: string | null;
  yearsOfExperience: number | null;
  linkedinUrl: string | null;
  githubUrl: string | null;
  portfolioUrl: string | null;
  skills: {
    id: string;
    level: string;
    skill: {
      id: string;
      name: string;
    };
  }[];
  role: "ADMIN" | "MEMBER";
};

type MembersPageClientProps = {
  workspaceId: string;
  members: Member[];
  isAdmin: boolean;
};

type ActionState = {
  success: boolean;
  message: string;
};

export default function MembersPageClient({
  workspaceId,
  members,
  isAdmin,
}: MembersPageClientProps) {
  const router = useRouter();

  const [selectedMember, setSelectedMember] =
    useState<Member | null>(null);

  const [state, formAction, isPending] = useActionState(
    async (_prevState: ActionState, _formData: FormData) => {
      if (!selectedMember) {
        return {
          success: false,
          message: "No member selected.",
        };
      }

      return await removeWorkspaceMemberAction(
        workspaceId,
        selectedMember.id
      );
    },
    {
      success: false,
      message: "",
    }
  );

  useEffect(() => {
    if (state.success) {
      setSelectedMember(null);
      router.refresh();
    }
  }, [state.success, router]);

  const adminCount = members.filter(
    (member) => member.role === "ADMIN"
  ).length;

  const memberCount = members.length - adminCount;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="mb-2 flex items-center gap-2 text-sm text-slate-500">
            <Users size={16} />
            Workspace
          </div>

          <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
            Team Members
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Meet your teammates and explore their profiles.
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700">
          <Users size={17} className="text-slate-500" />
          {members.length}{" "}
          {members.length === 1 ? "Member" : "Members"}
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard
          label="Total Team"
          value={members.length}
          icon={<Users size={19} />}
        />

        <StatCard
          label="Admins"
          value={adminCount}
          icon={<ShieldCheck size={19} />}
        />

        <StatCard
          label="Members"
          value={memberCount}
          icon={<UserRound size={19} />}
        />
      </div>

      {/* Members */}
      <div>
        <div className="mb-4">
          <h2 className="text-base font-semibold text-slate-900">
            All Members
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Everyone in this workspace.
          </p>
        </div>

        {members.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
            <Users
              size={32}
              className="mx-auto text-slate-400"
            />

            <h3 className="mt-4 font-semibold text-slate-900">
              No team members yet
            </h3>

            <p className="mt-1 text-sm text-slate-500">
              Invite people to start building your team.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
            {members.map((member) => (
              <article
                key={member.id}
                className="rounded-xl border border-slate-200 bg-white p-5 transition hover:border-blue-200 hover:shadow-sm"
              >
                {/* Member information */}
                <div className="flex items-start gap-3">
                  <div className="relative flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-full bg-slate-100 text-sm font-semibold text-slate-600">
                    {member.imageUrl ? (
                      <Image
                        src={member.imageUrl}
                        alt={member.name}
                        fill
                        sizes="48px"
                        className="object-cover"
                      />
                    ) : (
                      member.name
                        .split(" ")
                        .map((part) => part[0])
                        .join("")
                        .slice(0, 2)
                        .toUpperCase()
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="truncate font-semibold text-slate-900">
                      {member.name}
                    </h3>

                    <p className="mt-1 truncate text-sm text-slate-500">
                      {member.email}
                    </p>
                  </div>
                </div>

                {/* Professional profile */}
                <div className="mt-5 space-y-3">
                  <div className="flex items-center gap-2 text-sm text-slate-600">
                    <BriefcaseBusiness
                      size={15}
                      className="shrink-0 text-blue-600"
                    />
                    <span>
                      {member.jobTitle || "No job title added"}
                    </span>
                  </div>

                  {member.yearsOfExperience !== null && (
                    <div className="flex items-center gap-2 text-sm text-slate-600">
                      <Clock3
                        size={15}
                        className="shrink-0 text-blue-600"
                      />
                      <span>
                        {member.yearsOfExperience}{" "}
                        {member.yearsOfExperience === 1
                          ? "year"
                          : "years"}{" "}
                        of experience
                      </span>
                    </div>
                  )}

                  <p className="line-clamp-3 min-h-12 text-sm leading-6 text-slate-600">
                    {member.bio || "No profile bio added yet."}
                  </p>

                  {member.skills.length > 0 && (
                    <div>
                      <p className="mb-2 text-xs font-medium text-slate-500">
                        Skills
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {member.skills.map(({ id, skill }) => (
                          <span
                            key={id}
                            className="rounded-md bg-blue-50 px-2 py-1 text-xs font-medium text-blue-700"
                          >
                            {skill.name}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {(member.linkedinUrl ||
                    member.githubUrl ||
                    member.portfolioUrl) && (
                    <div className="flex flex-wrap gap-x-4 gap-y-2 pt-1">
                      {member.linkedinUrl && (
                        <a
                          href={member.linkedinUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-blue-700 hover:text-blue-800"
                        >
                          <Globe size={14} />
                          LinkedIn
                        </a>
                      )}
                      {member.githubUrl && (
                        <a
                          href={member.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-700 hover:text-slate-900"
                        >
                          <Globe size={14} />
                          GitHub
                        </a>
                      )}
                      {member.portfolioUrl && (
                        <a
                          href={member.portfolioUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-blue-700 hover:text-blue-800"
                        >
                          <Globe size={14} />
                          Portfolio
                        </a>
                      )}
                    </div>
                  )}
                </div>

                {/* Role and actions */}
                <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-4">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${
                      member.role === "ADMIN"
                        ? "bg-blue-50 text-blue-700"
                        : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    {member.role === "ADMIN" ? (
                      <ShieldCheck size={13} />
                    ) : (
                      <UserRound size={13} />
                    )}

                    {member.role === "ADMIN" ? "Admin" : "Member"}
                  </span>

                  {isAdmin && member.role === "MEMBER" && (
                    <button
                      type="button"
                      onClick={() => setSelectedMember(member)}
                      className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-red-600 transition hover:bg-red-50"
                    >
                      <Trash2 size={14} />
                      Remove
                    </button>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* Remove confirmation dialog */}
      {selectedMember && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="remove-member-title"
            className="w-full max-w-md rounded-xl border border-slate-200 bg-white p-6 shadow-xl"
          >
            <div className="flex items-start justify-between">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-red-50 text-red-600">
                <Trash2 size={20} />
              </div>

              <button
                type="button"
                onClick={() => setSelectedMember(null)}
                disabled={isPending}
                className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 disabled:opacity-50"
                aria-label="Close dialog"
              >
                <X size={19} />
              </button>
            </div>

            <h2
              id="remove-member-title"
              className="mt-5 text-lg font-semibold text-slate-900"
            >
              Remove team member?
            </h2>

            <p className="mt-2 text-sm leading-6 text-slate-500">
              Are you sure you want to remove{" "}
              <span className="font-semibold text-slate-800">
                {selectedMember.name}
              </span>{" "}
              from this workspace? They will lose access to its projects
              and tasks.
            </p>

            {state.message && !state.success && (
              <p className="mt-3 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">
                {state.message}
              </p>
            )}

            <form action={formAction}>
              <div className="mt-6 flex justify-end gap-3">
                <button
                  type="button"
                  disabled={isPending}
                  onClick={() => setSelectedMember(null)}
                  className="rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50 disabled:opacity-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={isPending}
                  className="rounded-lg bg-red-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isPending ? "Removing..." : "Remove Member"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

function StatCard({
  label,
  value,
  icon,
}: {
  label: string;
  value: number;
  icon: ReactNode;
}) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-slate-500">
          {label}
        </p>

        <span className="rounded-lg bg-slate-100 p-2 text-slate-600">
          {icon}
        </span>
      </div>

      <p className="mt-3 text-2xl font-semibold text-slate-900">
        {value}
      </p>
    </div>
  );
}
