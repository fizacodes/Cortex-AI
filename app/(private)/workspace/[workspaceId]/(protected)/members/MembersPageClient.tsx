
"use client";

import Image from "next/image";
import Link from "next/link";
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
  ExternalLink,
  Eye,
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
    <div className="space-y-7">

      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-[#174B80]">
            <Users size={16} />
            Workspace
          </div>

          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Team Members
          </h1>

          <p className="mt-1 text-sm text-slate-600">
            Manage your team and explore individual member profiles.
          </p>
        </div>

        <div className="inline-flex items-center gap-2.5 self-start rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 sm:self-auto">
          <Users size={17} className="bg-[#174B80]" />

          {members.length}{" "}
          {members.length === 1 ? "Member" : "Members"}
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard
          label="Total Team"
          value={members.length}
          icon={<Users size={19}  />}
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

      {/* Members Table */}
      <section className="overflow-hidden rounded-xl border border-slate-300 bg-white">

        {/* Table Header */}
        <div className="flex flex-col gap-1 border-b border-slate-300 px-5 py-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              All Members
            </h2>

            <p className="mt-1 text-sm text-slate-600">
              Workspace directory and team profiles.
            </p>
          </div>

          <span className="text-sm font-semibold text-slate-600">
            {members.length}{" "}
            {members.length === 1 ? "person" : "people"}
          </span>
        </div>

        {members.length === 0 ? (
          <div className="px-6 py-16 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-xl bg-slate-100 text-slate-600">
              <Users size={26} />
            </div>

            <h3 className="mt-4 font-bold text-slate-900">
              No team members yet
            </h3>

            <p className="mt-1 text-sm text-slate-600">
              Invite people to start building your team.
            </p>
          </div>
        ) : (
          <div className="w-full overflow-x-auto">
            <table className="w-full min-w-[900px] border-collapse text-left">

              <thead>
                <tr className="bg-slate-50 text-xs font-bold uppercase tracking-wide text-slate-600">
                  <th className="px-5 py-4">
                    Team Member
                  </th>

                  <th className="px-4 py-4">
                    Role
                  </th>

                  <th className="px-4 py-4">
                    Job Title
                  </th>

                  <th className="px-4 py-4">
                    Experience
                  </th>

                  <th className="px-4 py-4">
                    Skills
                  </th>

                  <th className="px-5 py-4 text-right">
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-200">
                {members.map((member) => (
                  <tr
                    key={member.id}
                    className="transition-colors hover:bg-slate-50"
                  >

                    {/* Member */}
                    <td className="px-5 py-4">
                      <Link
                        href={`/workspace/${workspaceId}/members/${member.id}`}
                        className="group flex min-w-[230px] items-center gap-3"
                      >
                        <div className="relative flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full text-white text-sm font-bold bg-[#174B80]">
                          {member.imageUrl ? (
                            <Image
                              src={member.imageUrl}
                              alt={member.name}
                              fill
                              sizes="44px"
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

                        <div className="min-w-0">
                          <p className="truncate text-sm font-bold text-slate-900 transition group-hover:text-[#174B80]">
                            {member.name}
                          </p>

                          <p className="mt-1 truncate text-xs text-slate-600">
                            {member.email}
                          </p>
                        </div>
                      </Link>
                    </td>

                    {/* Role */}
                    <td className="px-4 py-4">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-bold ${
                          member.role === "ADMIN"
                            ? "bg-blue-50 text-[#174B80]"
                            : "bg-slate-100 text-slate-700"
                        }`}
                      >
                        {member.role === "ADMIN" ? (
                          <ShieldCheck size={14} />
                        ) : (
                          <UserRound size={14} />
                        )}

                        {member.role === "ADMIN" ? "Admin" : "Member"}
                      </span>
                    </td>

                    {/* Job Title */}
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-2 text-sm text-slate-700">
                        <BriefcaseBusiness
                          size={15}
                          className="shrink-0 text-slate-500"
                        />

                        <span className="max-w-[160px] truncate">
                          {member.jobTitle || "Not specified"}
                        </span>
                      </div>
                    </td>

                    {/* Experience */}
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-2 text-sm text-slate-700">
                        <Clock3
                          size={15}
                          className="shrink-0 text-slate-500"
                        />

                        {member.yearsOfExperience !== null
                          ? `${member.yearsOfExperience} ${
                              member.yearsOfExperience === 1
                                ? "year"
                                : "years"
                            }`
                          : "Not specified"}
                      </div>
                    </td>

                    {/* Skills */}
                    <td className="px-4 py-4">
                      <div className="flex max-w-[190px] flex-wrap gap-1.5">
                        {member.skills.length > 0 ? (
                          <>
                            {member.skills.slice(0, 2).map(({ id, skill }) => (
                              <span
                                key={id}
                                className="rounded-md bg-slate-100 px-2 py-1 text-xs font-semibold text-slate-700"
                              >
                                {skill.name}
                              </span>
                            ))}

                            {member.skills.length > 2 && (
                              <span className="rounded-md bg-[#174B80]/10 px-2 py-1 text-xs font-bold text-[#174B80]">
                                +{member.skills.length - 2}
                              </span>
                            )}
                          </>
                        ) : (
                          <span className="text-xs text-slate-500">
                            No skills added
                          </span>
                        )}
                      </div>
                    </td>

                    {/* Actions */}
                    <td className="px-5 py-4">
                      <div className="flex items-center justify-end gap-2">

                        <Link
                          href={`/workspace/${workspaceId}/members/${member.id}`}
                          title="View profile"
                          aria-label={`View ${member.name}'s profile`}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-2 text-xs font-semibold text-slate-700 transition hover:border-[#174B80] hover:bg-[#174B80]/5 hover:text-[#174B80]"
                        >
                          <Eye size={14} />
                          View
                        </Link>

                        {isAdmin && member.role === "MEMBER" && (
                          <button
                            type="button"
                            onClick={() => setSelectedMember(member)}
                            title="Remove member"
                            aria-label={`Remove ${member.name}`}
                            className="rounded-lg border border-slate-300 p-2 text-slate-600 transition hover:border-red-300 hover:bg-red-50 hover:text-red-600"
                          >
                            <Trash2 size={15} />
                          </button>
                        )}

                      </div>
                    </td>

                  </tr>
                ))}
              </tbody>

            </table>
          </div>
        )}
      </section>

      {/* Remove Confirmation Dialog */}
      {selectedMember && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">

          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="remove-member-title"
            className="w-full max-w-md rounded-2xl border border-slate-300 bg-white p-6 shadow-2xl"
          >
            <div className="flex items-start justify-between">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-red-50 text-red-600">
                <Trash2 size={20} />
              </div>

              <button
                type="button"
                onClick={() => setSelectedMember(null)}
                disabled={isPending}
                className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900 disabled:opacity-50"
                aria-label="Close dialog"
              >
                <X size={19} />
              </button>
            </div>

            <h2
              id="remove-member-title"
              className="mt-5 text-lg font-bold text-slate-900"
            >
              Remove team member?
            </h2>

            <p className="mt-2 text-sm leading-6 text-slate-600">
              Are you sure you want to remove{" "}
              <span className="font-bold text-slate-900">
                {selectedMember.name}
              </span>{" "}
              from this workspace? They will lose access to its projects
              and tasks.
            </p>

            {state.message && !state.success && (
              <p className="mt-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">
                {state.message}
              </p>
            )}

            <form action={formAction}>
              <div className="mt-6 flex justify-end gap-3">

                <button
                  type="button"
                  disabled={isPending}
                  onClick={() => setSelectedMember(null)}
                  className="rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:opacity-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={isPending}
                  className="rounded-lg bg-red-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"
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

/* Statistics Card */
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
    <div className="rounded-xl border border-slate-300 bg-white p-5 transition hover:bg-slate-50/50">
      <div className="flex items-center justify-between">
        <p className="text-sm font-semibold text-slate-700">
          {label}
        </p>

        <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#174B80]/10 text-[#174B80]">
          {icon}
        </span>
      </div>

      <p className="mt-4 text-3xl font-bold tracking-tight text-slate-900">
        {value}
      </p>
    </div>
  );
}
