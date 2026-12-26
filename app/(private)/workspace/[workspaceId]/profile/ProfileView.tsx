
"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import {
  Pencil,
  BriefcaseBusiness,
  Mail,
  Globe,
  UserRound,
  Clock3,
  AlertCircle,
  X,
} from "lucide-react";

import ProfileForm from "./ProfileForm";

type ProfileViewProps = {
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

export default function ProfileView({
  profile,
}: ProfileViewProps) {
  const [isEditing, setIsEditing] = useState(false);

  const router = useRouter();
  const searchParams = useSearchParams();

  // Check whether profile completion is required
  const showRequiredToast = searchParams.get("required") === "true";

  // Dismiss toast and remove query parameter
  const dismissToast = () => {
    const params = new URLSearchParams(searchParams.toString());

    params.delete("required");

    const query = params.toString();

    router.replace(
      query
        ? `${window.location.pathname}?${query}`
        : window.location.pathname
    );
  };

  // Automatically dismiss toast after 4 seconds
  useEffect(() => {
    if (!showRequiredToast) return;

    const timer = setTimeout(() => {
      dismissToast();
    }, 4000);

    return () => clearTimeout(timer);
  }, [showRequiredToast]);

  // Show edit form
  if (isEditing) {
    return (
      <div className="mx-auto max-w-6xl space-y-6">
        <div>
          <p className="text-sm font-medium text-blue-600">
            Workspace / Profile
          </p>

          <h1 className="mt-2 text-2xl font-semibold tracking-tight text-slate-900">
            Edit Profile
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Update your personal and professional information.
          </p>
        </div>

        <ProfileForm
          profile={profile}
          onCancel={() => setIsEditing(false)}
        />
      </div>
    );
  }

  // Generate initials
  const initials = profile.name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  // Social links
  const socialLinks = [
    {
      label: "LinkedIn",
      url: profile.linkedinUrl,
    },
    {
      label: "GitHub",
      url: profile.githubUrl,
    },
    {
      label: "Portfolio",
      url: profile.portfolioUrl,
    },
  ].filter((link) => link.url);

  return (
    <div className="mx-auto max-w-6xl space-y-6">

      {/* Profile Required Toast */}
      {showRequiredToast && (
        <div
          role="alert"
          className="fixed right-6 top-6 z-50 w-[calc(100%-3rem)] max-w-sm animate-in slide-in-from-top-3 fade-in duration-300 rounded-xl border border-amber-200 bg-white p-4 shadow-xl"
        >
          <div className="flex items-start gap-3">
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-500" />

            <div className="flex-1">
              <h3 className="text-sm font-semibold text-slate-900">
                Complete your profile
              </h3>

              <p className="mt-1 text-sm leading-5 text-slate-600">
                Please complete your profile to access workspace
                features and collaborate with your team.
              </p>
            </div>

            <button
              type="button"
              onClick={dismissToast}
              className="text-slate-400 transition hover:text-slate-700"
              aria-label="Close notification"
            >
              <X size={18} />
            </button>
          </div>
        </div>
      )}

      {/* Page Heading */}
      <div>
        <p className="text-sm font-medium text-blue-600">
          Workspace / Profile
        </p>

        <h1 className="mt-2 text-2xl font-semibold tracking-tight text-slate-900">
          My Profile
        </h1>

        <p className="mt-1 text-sm text-slate-500">
          Manage your professional identity and skills.
        </p>
      </div>

      {/* Profile Header */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
        <div className="h-28 bg-gradient-to-r from-[#061521] via-[#0B2340] to-[#0F6CBD]" />

        <div className="px-6 pb-6">
          <div className="-mt-12 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex items-end gap-4">
              <div className="flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-2xl border-4 border-white bg-blue-100 text-2xl font-semibold text-blue-700 shadow-sm">
                {profile.imageUrl ? (
                  <Image
                    src={profile.imageUrl}
                    alt={profile.name}
                    width={96}
                    height={96}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  initials
                )}
              </div>

              <div className="pb-1">
                <h2 className="text-xl font-semibold text-slate-900">
                  {profile.name}
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  {profile.jobTitle || "Add your professional title"}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsEditing(true)}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#0F6CBD] px-4 py-2.5 text-sm font-medium text-white transition hover:bg-[#0B2340]"
            >
              <Pencil size={15} />
              Edit Profile
            </button>
          </div>
        </div>
      </div>

      {/* Profile Content */}
      <div className="grid gap-6 lg:grid-cols-3">

        {/* Main Information */}
        <div className="space-y-6 lg:col-span-2">

          {/* About */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6">
            <h3 className="text-base font-semibold text-slate-900">
              About
            </h3>

            <p className="mt-4 text-sm leading-7 text-slate-600">
              {profile.bio || "You haven't added a bio yet."}
            </p>
          </section>

          {/* Professional Information */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6">
            <h3 className="text-base font-semibold text-slate-900">
              Professional Information
            </h3>

            <div className="mt-5 grid gap-5 sm:grid-cols-2">

              {/* Job Title */}
              <div className="flex items-start gap-3">
                <div className="rounded-lg bg-blue-50 p-2.5 text-blue-600">
                  <BriefcaseBusiness size={18} />
                </div>

                <div>
                  <p className="text-xs text-slate-500">
                    Job Title
                  </p>

                  <p className="mt-1 text-sm font-medium text-slate-800">
                    {profile.jobTitle || "Not specified"}
                  </p>
                </div>
              </div>

              {/* Experience */}
              <div className="flex items-start gap-3">
                <div className="rounded-lg bg-blue-50 p-2.5 text-blue-600">
                  <Clock3 size={18} />
                </div>

                <div>
                  <p className="text-xs text-slate-500">
                    Experience
                  </p>

                  <p className="mt-1 text-sm font-medium text-slate-800">
                    {profile.yearsOfExperience !== null
                      ? `${profile.yearsOfExperience} years`
                      : "Not specified"}
                  </p>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-3 sm:col-span-2">
                <div className="rounded-lg bg-blue-50 p-2.5 text-blue-600">
                  <Mail size={18} />
                </div>

                <div>
                  <p className="text-xs text-slate-500">
                    Email
                  </p>

                  <p className="mt-1 text-sm font-medium text-slate-800">
                    {profile.email}
                  </p>
                </div>
              </div>

            </div>
          </section>

          {/* Skills */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-semibold text-slate-900">
                Technical Skills
              </h3>

              <span className="text-xs text-slate-500">
                {profile.skills.length} skills
              </span>
            </div>

            {profile.skills.length === 0 ? (
              <p className="mt-5 text-sm text-slate-500">
                No skills added yet.
              </p>
            ) : (
              <div className="mt-5 space-y-4">
                {profile.skills.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between gap-3"
                  >
                    <p className="text-sm font-medium text-slate-800">
                      {item.skill.name}
                    </p>

                    <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700">
                      {item.level.replace("_", " ")}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </section>

        </div>

        {/* Sidebar */}
        <div className="space-y-6">

          {/* Social Links */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6">
            <h3 className="text-base font-semibold text-slate-900">
              Social & Links
            </h3>

            {socialLinks.length === 0 ? (
              <p className="mt-4 text-sm text-slate-500">
                No social links added yet.
              </p>
            ) : (
              <div className="mt-5 space-y-4">
                {socialLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.url!}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-sm text-slate-600 transition hover:text-blue-600"
                  >
                    {link.label}

                    <Globe
                      size={13}
                      className="ml-auto text-slate-400"
                    />
                  </a>
                ))}
              </div>
            )}
          </section>

          {/* Account */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6">
            <h3 className="text-base font-semibold text-slate-900">
              Account
            </h3>

            <div className="mt-4 flex items-center gap-3">
              <div className="rounded-lg bg-slate-100 p-2.5 text-slate-600">
                <UserRound size={18} />
              </div>

              <div>
                <p className="text-sm font-medium text-slate-800">
                  Personal Account
                </p>

                <p className="text-xs text-slate-500">
                  Workspace member profile
                </p>
              </div>
            </div>
          </section>

        </div>
      </div>
    </div>
  );
}
