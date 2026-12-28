
"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import {
  Pencil,
  ArrowLeft,
  BriefcaseBusiness,
  Mail,
  Globe,
  UserRound,
  Clock3,
  AlertCircle,
  X,
  Code2,
  ExternalLink,
  Award,
  Link2,
} from "lucide-react";

import ProfileForm from "./ProfileForm";

type ProfileViewProps = {
  workspaceId: string;
  profile: {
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
  };
};

const labelClass = "text-xs font-medium text-slate-500";
const valueClass = "mt-1.5 text-sm font-medium text-slate-800";

function SectionHeading({
  icon: Icon,
  title,
  description,
}: {
  icon: React.ElementType;
  title: string;
  description: string;
}) {
  return (
    <div className="flex items-center gap-3">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-[#0F6CBD]">
        <Icon size={19} strokeWidth={1.8} />
      </div>

      <div>
        <h2 className="text-[15px] font-semibold tracking-tight text-slate-900">
          {title}
        </h2>
        <p className="mt-0.5 text-xs text-slate-500">
          {description}
        </p>
      </div>
    </div>
  );
}

function InfoItem({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ElementType;
  label: string;
  value: string;
}) {
  return (
    <div className="flex min-w-0 items-start gap-3">
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#0F6CBD]">
        <Icon size={17} strokeWidth={1.8} />
      </div>

      <div className="min-w-0">
        <p className={labelClass}>{label}</p>
        <p className={`${valueClass} break-words`}>{value}</p>
      </div>
    </div>
  );
}

export default function ProfileView({ profile, workspaceId }: ProfileViewProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [showRequiredToast, setShowRequiredToast] = useState(false);
  const handleCancelEdit = useCallback(() => setIsEditing(false), []);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);

    if (params.get("required") !== "true") return;

    setShowRequiredToast(true);

    params.delete("required");

    const query = params.toString();

    window.history.replaceState(
      window.history.state,
      "",
      `${window.location.pathname}${query ? `?${query}` : ""}${window.location.hash}`
    );

    const timer = window.setTimeout(() => {
      setShowRequiredToast(false);
    }, 4000);

    return () => window.clearTimeout(timer);
  }, []);

  const initials = profile.name
    .trim()
    .split(/\s+/)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const socialLinks = [
    {
      label: "LinkedIn",
      url: profile.linkedinUrl,
      icon: Globe,
    },
    {
      label: "GitHub",
      url: profile.githubUrl,
      icon: Code2,
    },
    {
      label: "Portfolio",
      url: profile.portfolioUrl,
      icon: Link2,
    },
  ].filter((link) => link.url);

  const getLevel = (level: string) =>
    level
      .replace(/_/g, " ")
      .toLowerCase()
      .replace(/\b\w/g, (char) => char.toUpperCase());

  if (isEditing) {
    return (
      <div className="mx-auto w-full max-w-6xl space-y-6">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <button
            type="button"
            onClick={handleCancelEdit}
            className="mb-4 inline-flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-sm font-medium text-[#0F6CBD] transition hover:bg-blue-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <ArrowLeft size={16} />
            Back to Profile
          </button>

          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            WORKSPACE / PROFILE
          </p>

          <h1 className="mt-1.5 text-2xl font-semibold tracking-tight text-slate-900">
            Edit Profile
          </h1>

          <p className="mt-1 text-sm text-slate-600">
            Update your professional information and skills.
          </p>
        </div>

        <ProfileForm
          profile={profile}
          workspaceId={workspaceId}
          onCancel={handleCancelEdit}
        />
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-6xl space-y-6 pb-8">

      {/* Required Profile Notification */}
      {showRequiredToast && (
        <div
          role="alert"
          className="fixed right-5 top-5 z-50 flex w-[calc(100%-2.5rem)] max-w-sm items-start gap-3 rounded-xl border border-amber-200 bg-white p-4 shadow-lg"
        >
          <AlertCircle
            size={19}
            className="mt-0.5 shrink-0 text-amber-600"
          />

          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold text-slate-900">
              Complete your profile
            </p>
            <p className="mt-1 text-xs leading-5 text-slate-600">
              Please complete your profile to access workspace features.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowRequiredToast(false)}
            aria-label="Close notification"
            className="text-slate-400 transition hover:text-slate-700"
          >
            <X size={17} />
          </button>
        </div>
      )}

      {/* Page Heading */}
      <div>
        <p className="text-xs font-medium text-slate-500">
          Workspace / Profile
        </p>

        <h1 className="mt-2 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
          My Profile
        </h1>

        <p className="mt-1.5 text-sm text-slate-500">
          Your professional identity and expertise.
        </p>
      </div>

      {/* Profile Header */}
      <section className="rounded-2xl border border-[#0B2340] bg-[#0B2340] p-5 shadow-md sm:p-7">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">

          <div className="relative flex min-w-0 items-center gap-4 sm:gap-5">

            {/* Avatar */}
            <div className="flex h-[76px] w-[76px] shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-white/40 bg-white/15 text-2xl font-semibold text-white shadow-inner sm:h-[88px] sm:w-[88px] sm:text-3xl">
              {profile.imageUrl ? (
                <Image
                  src={profile.imageUrl}
                  alt={`${profile.name}'s profile picture`}
                  width={88}
                  height={88}
                  className="h-full w-full object-cover"
                />
              ) : (
                initials || "U"
              )}
            </div>

            {/* Identity */}
            <div className="min-w-0">
              <h2 className="break-words text-xl font-semibold tracking-tight text-white sm:text-2xl">
                {profile.name}
              </h2>

              <p className="mt-1 text-sm font-medium text-blue-100">
                {profile.jobTitle || "Professional"}
              </p>

              <div className="mt-2 flex min-w-0 items-center gap-2 text-xs text-blue-100">
                <Mail size={14} className="shrink-0" />
                <span className="break-all">{profile.email}</span>
              </div>
            </div>
          </div>

          {/* Edit */}
          <button
            type="button"
            onClick={() => setIsEditing(true)}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-[#0B2340] transition hover:bg-blue-50 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-[#0B2340]"
          >
            <Pencil size={15} />
            Edit Profile
          </button>
        </div>
      </section>

      {/* Content Grid */}
      <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-3">

        {/* Main Content */}
        <div className="min-w-0 space-y-5 lg:col-span-2">

          {/* About */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <SectionHeading
              icon={UserRound}
              title="About"
              description="Personal introduction"
            />

            <div className="mt-5 border-t border-slate-100 pt-4">
              <p className="whitespace-pre-wrap break-words text-sm leading-7 text-slate-600">
                {profile.bio || "No introduction added yet."}
              </p>
            </div>
          </section>

          {/* Professional Information */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <SectionHeading
              icon={BriefcaseBusiness}
              title="Professional Information"
              description="Your professional background"
            />

            <div className="mt-5 grid grid-cols-1 gap-x-6 gap-y-6 border-t border-slate-100 pt-5 sm:grid-cols-2">
              <InfoItem
                icon={BriefcaseBusiness}
                label="Job Title"
                value={profile.jobTitle || "Not specified"}
              />

              <InfoItem
                icon={Clock3}
                label="Years of Experience"
                value={
                  profile.yearsOfExperience !== null
                    ? `${profile.yearsOfExperience} ${
                        profile.yearsOfExperience === 1 ? "year" : "years"
                      }`
                    : "Not specified"
                }
              />

              <InfoItem
                icon={Mail}
                label="Email Address"
                value={profile.email}
              />
            </div>
          </section>

          {/* Skills */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <div className="flex items-center justify-between gap-3">
              <SectionHeading
                icon={Code2}
                title="Technical Skills"
                description="Your areas of expertise"
              />

              <span className="shrink-0 rounded-lg bg-blue-50 px-2.5 py-1 text-xs font-semibold text-[#0F6CBD]">
                {profile.skills.length}
              </span>
            </div>

            <div className="mt-5 border-t border-slate-100 pt-5">
              {profile.skills.length === 0 ? (
                <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 px-4 py-8 text-center">
                  <Award className="mx-auto text-slate-400" size={25} />

                  <p className="mt-2 text-sm font-medium text-slate-700">
                    No skills added yet
                  </p>

                  <p className="mt-1 text-xs text-slate-500">
                    Add your skills to showcase your expertise.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {profile.skills.map((item) => (
                    <div
                      key={item.id}
                      className="flex min-w-0 items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-3.5 transition hover:border-blue-200 hover:bg-slate-50"
                    >
                      <div className="flex min-w-0 items-center gap-2.5">
                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#0F6CBD]">
                          <Code2 size={15} />
                        </div>

                        <span className="break-words text-sm font-medium text-slate-800">
                          {item.skill.name}
                        </span>
                      </div>

                      <span className="shrink-0 rounded-md bg-blue-50 px-2 py-1 text-[10px] font-semibold text-[#0F6CBD] sm:text-xs">
                        {getLevel(item.level)}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </section>
        </div>

        {/* Right Sidebar */}
        <aside className="min-w-0 space-y-5">

          {/* Social Links */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <SectionHeading
              icon={Globe}
              title="Social & Links"
              description="Your professional presence"
            />

            <div className="mt-5 border-t border-slate-100 pt-4">
              {socialLinks.length === 0 ? (
                <div className="py-5 text-center">
                  <Link2 className="mx-auto text-slate-400" size={24} />

                  <p className="mt-2 text-sm font-medium text-slate-700">
                    No links added
                  </p>

                  <p className="mt-1 text-xs text-slate-500">
                    Add your social profiles and portfolio.
                  </p>
                </div>
              ) : (
                <div className="space-y-2">
                  {socialLinks.map((link) => {
                    const Icon = link.icon;

                    return (
                      <a
                        key={link.label}
                        href={link.url!}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-3 transition hover:border-blue-200 hover:bg-slate-50"
                      >
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#0F6CBD]">
                          <Icon size={17} />
                        </div>

                        <span className="flex-1 text-sm font-medium text-slate-700 group-hover:text-[#0F6CBD]">
                          {link.label}
                        </span>

                        <ExternalLink
                          size={14}
                          className="text-slate-400"
                        />
                      </a>
                    );
                  })}
                </div>
              )}
            </div>
          </section>

          {/* Account */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <SectionHeading
              icon={UserRound}
              title="Account"
              description="Account information"
            />

            <div className="mt-5 border-t border-slate-100 pt-4">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-sm font-medium text-slate-800">
                    Personal Account
                  </p>

                  <span className="flex items-center gap-1.5 text-xs font-medium text-emerald-700">
                    <span className="h-2 w-2 rounded-full bg-emerald-500" />
                    Active
                  </span>
                </div>

                <p className="mt-2 text-xs leading-5 text-slate-500">
                  Your profile represents your professional identity within the workspace.
                </p>
              </div>
            </div>
          </section>
        </aside>
      </div>
    </div>
  );
}
