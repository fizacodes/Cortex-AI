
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
  ExternalLink,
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
          <div className="mb-2 flex items-center gap-2 text-sm text-[#0F6CBD]">
            <Users size={16} className="text-slate-700" />
            Workspace
          </div>

          <h1 className="text-2xl font-semibold tracking-tight text-black sm:text-3xl">
            Team Members
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Meet your teammates and explore their profiles.
          </p>
        </div>

        <div className="inline-flex items-center gap-2.5 self-start rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm sm:self-auto">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-100 text-slate-700">
            <Users size={17} />
          </span>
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
      <section>
        <div className="mb-4 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-base font-semibold text-black">
              All Members
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Everyone in this workspace.
            </p>
          </div>
          <p className="text-xs font-medium text-slate-500">
            {members.length} {members.length === 1 ? "person" : "people"}
          </p>
        </div>

        {members.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
            <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-700">
              <Users size={26} />
            </span>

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
                className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md"
              >
                <div className="flex items-center gap-3 border-b border-slate-200 bg-slate-50 px-5 py-4">
                  {/* Member information */}
                  <div className="relative flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl border-2 border-white bg-[#0B2340] text-sm font-semibold text-white shadow-sm">
                    {member.imageUrl ? (
                      <Image
                        src={member.imageUrl}
                        alt={member.name}
                        fill
                        sizes="56px"
                        className="object-cover"
                      />
                    ) : (
                      member.name
                        .trim()
                        .split(/\s+/)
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

                    <p className="mt-1 truncate text-sm text-slate-600">
                      {member.email}
                    </p>
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  {/* Professional profile */}
                  <div className="space-y-3">
                    <div className="flex items-center gap-2.5 text-sm text-slate-700">
                      <BriefcaseBusiness
                        size={16}
                        className="shrink-0 text-slate-700"
                      />
                      <span>
                        {member.jobTitle || "No job title added"}
                      </span>
                    </div>

                    {member.yearsOfExperience !== null && (
                      <div className="flex items-center gap-2.5 text-sm text-slate-700">
                        <Clock3
                          size={16}
                          className="shrink-0 text-slate-700"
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
                      <div className="border-t border-slate-100 pt-3">
                        <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
                          Skills
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {member.skills.map(({ id, skill }) => (
                            <span
                              key={id}
                              className="rounded-md bg-slate-100 px-2 py-1 text-xs font-medium text-slate-700"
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
                      <div className="flex flex-wrap gap-2 border-t border-slate-100 pt-3">
                        {member.linkedinUrl && (
                          <a
                            href={member.linkedinUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-600 transition hover:border-blue-200 hover:bg-blue-50 hover:text-[#0F6CBD]"
                          >
                            <Globe size={14} className="text-slate-700" />
                            LinkedIn
                            <ExternalLink size={12} className="text-slate-700" />
                          </a>
                        )}
                        {member.githubUrl && (
                          <a
                            href={member.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-600 transition hover:border-blue-200 hover:bg-blue-50 hover:text-[#0F6CBD]"
                          >
                            <Globe size={14} className="text-slate-700" />
                            GitHub
                            <ExternalLink size={12} className="text-slate-700" />
                          </a>
                        )}
                        {member.portfolioUrl && (
                          <a
                            href={member.portfolioUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-600 transition hover:border-blue-200 hover:bg-blue-50 hover:text-[#0F6CBD]"
                          >
                            <Globe size={14} className="text-slate-700" />
                            Portfolio
                            <ExternalLink size={12} className="text-slate-700" />
                          </a>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Role and actions */}
                  <div className="mt-auto flex items-center justify-between border-t border-slate-200 pt-4">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold ${
                        member.role === "ADMIN"
                          ? "border-blue-200 bg-blue-50 text-[#0F6CBD]"
                          : "border-slate-200 bg-slate-50 text-slate-600"
                      }`}
                    >
                      {member.role === "ADMIN" ? (
                        <ShieldCheck size={13} className="text-slate-700" />
                      ) : (
                        <UserRound size={13} className="text-slate-700" />
                      )}

                      {member.role === "ADMIN" ? "Admin" : "Member"}
                    </span>

                    {isAdmin && member.role === "MEMBER" && (
                      <button
                        type="button"
                        onClick={() => setSelectedMember(member)}
                        className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-red-600 transition hover:bg-red-50 focus:outline-none focus:ring-2 focus:ring-red-200"
                      >
                        <Trash2 size={14} />
                        Remove
                      </button>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Remove confirmation dialog */}
      {selectedMember && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="remove-member-title"
            className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl"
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
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-black">
          {label}
        </p>

        <span className="rounded-lg bg-slate-100 p-2.5 text-slate-700">
          {icon}
        </span>
      </div>

      <p className="mt-3 text-3xl font-semibold tracking-tight text-slate-900">
        {value}
      </p>
    </div>
  );
}
