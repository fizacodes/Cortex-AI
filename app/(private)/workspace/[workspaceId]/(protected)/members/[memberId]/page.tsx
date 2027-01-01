
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  BriefcaseBusiness,
  CalendarDays,
  ExternalLink,
  Globe,
  Mail,
  UserRound,
} from "lucide-react";

import prisma from "@/lib/prisma";
import { getWorkspaceAccess } from "@/lib/getWorkspaceAccess";

type MemberProfilePageProps = {
  params: Promise<{
    workspaceId: string;
    memberId: string;
  }>;
};

function getInitials(name: string) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

function formatLevel(level: string) {
  return level.charAt(0) + level.slice(1).toLowerCase();
}

export default async function MemberProfilePage({
  params,
}: MemberProfilePageProps) {
  const { workspaceId, memberId } = await params;

  await getWorkspaceAccess(workspaceId);

  const membership = await prisma.workspaceMember.findFirst({
    where: {
      workspaceId,
      userId: memberId,
    },
    include: {
      user: {
        include: {
          skills: {
            include: {
              skill: true,
            },
          },
        },
      },
    },
  });

  if (!membership) notFound();

  const member = membership.user;

  const socialLinks = [
    { label: "LinkedIn", url: member.linkedinUrl },
    { label: "GitHub", url: member.githubUrl },
    { label: "Portfolio", url: member.portfolioUrl },
  ].filter((item) => item.url);

  return (
    <main className="min-h-full bg-white px-4 py-3 sm:px-5">
      <div className="mx-auto max-w-6xl space-y-4">

        {/* Back navigation */}
        <Link
          href={`/workspace/${workspaceId}/members`}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#334155] transition hover:text-[#174B80]"
        >
          <ArrowLeft size={16} />
          All members
        </Link>

        {/* Member header */}
        <section className="overflow-hidden rounded-lg border border-[#CBD5E1] bg-white">
          <div className="h-1 bg-gradient-to-r from-[#2463A6] to-[#174B80]" />

          <div className="flex flex-col gap-4 px-4 py-4 sm:flex-row sm:items-center sm:px-5">
            <div className="relative flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-[#DBEAFE]">
              {member.imageUrl ? (
                <Image
                  src={member.imageUrl}
                  alt={member.name}
                  fill
                  sizes="80px"
                  className="object-cover"
                />
              ) : (
                <span className="text-2xl font-bold text-[#174B80]">
                  {getInitials(member.name)}
                </span>
              )}
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-3">
                <h1 className="text-2xl font-bold tracking-tight text-[#102A43] sm:text-3xl">
                  {member.name}
                </h1>

                <span className="rounded-md bg-gradient-to-r from-[#2463A6] to-[#174B80] px-3 py-1 text-xs font-bold text-white">
                  {membership.role === "ADMIN" ? "Admin" : "Member"}
                </span>
              </div>

              <p className="mt-1 text-sm font-semibold text-[#334155]">
                {member.jobTitle || "Workspace member"}
              </p>

              {member.email && (
                <a
                  href={`mailto:${member.email}`}
                  className="mt-1.5 inline-flex items-center gap-2 text-sm font-medium text-[#475569] transition hover:text-[#174B80]"
                >
                  <Mail size={14} />
                  {member.email}
                </a>
              )}
            </div>

            <div className="flex shrink-0 items-center gap-2 text-sm font-semibold text-[#334155]">
              <CalendarDays size={16} className="text-[#2463A6]" />
              <span>
                Joined{" "}
                {new Date(membership.joinedAt).toLocaleDateString(
                  "en-US",
                  {
                    month: "short",
                    year: "numeric",
                  }
                )}
              </span>
            </div>
          </div>
        </section>

        {/* Profile content */}
        <div className="grid gap-4 lg:grid-cols-[1.55fr_1fr]">

          {/* Main column */}
          <div className="space-y-4">

            {/* About */}
            <section className="rounded-lg border border-[#CBD5E1] bg-white p-4">
              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-md bg-gradient-to-br from-[#2463A6] to-[#174B80] text-white">
                  <UserRound size={19} />
                </div>

                <div>
                  <h2 className="text-xl font-bold tracking-tight text-[#102A43]">
                    About
                  </h2>
                  <p className="text-sm font-medium text-[#475569]">
                    Professional introduction
                  </p>
                </div>
              </div>

              <p className="whitespace-pre-wrap text-sm leading-7 text-[#334155]">
                {member.bio ||
                  "This member hasn't added a professional introduction yet."}
              </p>
            </section>

            {/* Skills */}
            <section className="rounded-lg border border-[#CBD5E1] bg-white p-4">
              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-md bg-gradient-to-br from-[#2463A6] to-[#174B80] text-white">
                  <BriefcaseBusiness size={19} />
                </div>

                <div>
                  <h2 className="text-xl font-bold tracking-tight text-[#102A43]">
                    Skills & Expertise
                  </h2>
                  <p className="text-sm font-medium text-[#475569]">
                    Skills and proficiency levels
                  </p>
                </div>
              </div>

              {member.skills.length > 0 ? (
                <div className="grid gap-2 sm:grid-cols-2">
                  {member.skills.map((memberSkill) => (
                    <div
                      key={memberSkill.skillId}
                      className="flex items-center justify-between gap-3 rounded-md border border-[#D7E0EA] bg-white px-3 py-3"
                    >
                      <span className="text-sm font-semibold text-[#1E293B]">
                        {memberSkill.skill.name}
                      </span>

                      <span className="shrink-0 rounded-md bg-[#DBEAFE] px-2 py-1 text-xs font-bold text-[#174B80]">
                        {formatLevel(memberSkill.level)}
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm font-medium text-[#475569]">
                  No skills have been added yet.
                </p>
              )}
            </section>
          </div>

          {/* Right column */}
          <aside className="space-y-4">

            {/* Professional details */}
            <section className="rounded-lg border border-[#CBD5E1] bg-white p-4">
              <div className="mb-5 flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-md bg-gradient-to-br from-[#2463A6] to-[#174B80] text-white">
                  <BriefcaseBusiness size={19} />
                </div>

                <h2 className="text-xl font-bold tracking-tight text-[#102A43]">
                  Professional Details
                </h2>
              </div>

              <div className="space-y-4">
                <div>
                  <p className="mb-1 text-xs font-bold uppercase tracking-wide text-[#475569]">
                    Job Title
                  </p>
                  <p className="text-sm font-semibold text-[#1E293B]">
                    {member.jobTitle || "Not specified"}
                  </p>
                </div>

                <div className="h-px bg-[#CBD5E1]" />

                <div>
                  <p className="mb-1 text-xs font-bold uppercase tracking-wide text-[#475569]">
                    Experience
                  </p>
                  <p className="text-sm font-semibold text-[#1E293B]">
                    {member.yearsOfExperience !== null &&
                    member.yearsOfExperience !== undefined
                      ? `${member.yearsOfExperience} ${
                          member.yearsOfExperience === 1
                            ? "year"
                            : "years"
                        }`
                      : "Not specified"}
                  </p>
                </div>

                <div className="h-px bg-[#CBD5E1]" />

                <div>
                  <p className="mb-1 text-xs font-bold uppercase tracking-wide text-[#475569]">
                    Workspace Role
                  </p>
                  <p className="text-sm font-semibold text-[#1E293B]">
                    {membership.role === "ADMIN"
                      ? "Workspace Admin"
                      : "Team Member"}
                  </p>
                </div>
              </div>
            </section>

            {/* Professional links */}
            <section className="rounded-lg border border-[#CBD5E1] bg-white p-4">
              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-md bg-gradient-to-br from-[#2463A6] to-[#174B80] text-white">
                  <Globe size={19} />
                </div>

                <h2 className="text-xl font-bold tracking-tight text-[#102A43]">
                  Professional Links
                </h2>
              </div>

              {socialLinks.length > 0 ? (
                <div className="space-y-1">
                  {socialLinks.map((item) => (
                    <a
                      key={item.label}
                      href={item.url!}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between rounded-md px-3 py-2.5 text-sm font-semibold text-[#334155] transition hover:bg-[#EFF6FF] hover:text-[#174B80]"
                    >
                      <span className="flex items-center gap-3">
                        <Globe size={17} />
                        {item.label}
                      </span>

                      <ExternalLink
                        size={14}
                        className="text-[#475569]"
                      />
                    </a>
                  ))}
                </div>
              ) : (
                <p className="text-sm font-medium leading-6 text-[#475569]">
                  No professional links have been added yet.
                </p>
              )}
            </section>
          </aside>
        </div>
      </div>
    </main>
  );
}
