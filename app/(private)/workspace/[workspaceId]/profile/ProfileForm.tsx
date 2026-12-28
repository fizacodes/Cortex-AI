
"use client";

import { useEffect, useState, useActionState } from "react";
import { useRouter } from "next/navigation";
import {
  updateProfileAction,
  type ProfileActionState,
} from "@/app/actions/workspace/updateProfileAction";
import {
  ArrowUpRight,
  Code2,
  Link2,
  Plus,
  Save,
  Trash2,
  UserRound,
  X,
} from "lucide-react";

type SkillLevel =
  | "BEGINNER"
  | "INTERMEDIATE"
  | "ADVANCED"
  | "EXPERT";

type ProfileSkill = {
  name: string;
  level: SkillLevel;
};

type ProfileFormProps = {
  workspaceId: string;
  profile: {
    name: string;
    email: string;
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
  onCancel: () => void;
};

const initialState: ProfileActionState = {
  success: false,
  message: "",
  errors: {},
};

const inputClass =
  "w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-[#0F6CBD] focus:ring-2 focus:ring-blue-100";

const selectClass =
  "w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-[#0F6CBD] focus:ring-2 focus:ring-blue-100";

function FormSectionHeading({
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
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#0F6CBD]">
        <Icon size={20} />
      </div>
      <div>
        <h2 className="text-lg font-semibold tracking-tight text-slate-900">
          {title}
        </h2>
        <p className="mt-0.5 text-sm text-slate-600">{description}</p>
      </div>
    </div>
  );
}

export default function ProfileForm({
  workspaceId,
  profile,
  onCancel,
}: ProfileFormProps) {
  const router = useRouter();
  const [state, formAction, isPending] = useActionState(
    updateProfileAction,
    initialState
  );

  useEffect(() => {
    if (!state.success) return;

    router.refresh();
    onCancel();
  }, [state.success, router, onCancel]);

  // Convert database skills into editable form data
  const [skills, setSkills] = useState<ProfileSkill[]>(
    () =>
      profile.skills.map((item) => ({
        name: item.skill.name,
        level: item.level as SkillLevel,
      }))
  );

  const [newSkill, setNewSkill] = useState("");

  // Add skill
  function handleAddSkill() {
    const name = newSkill.trim();

    if (!name || skills.length >= 20) return;

    const alreadyExists = skills.some(
      (skill) => skill.name.toLowerCase() === name.toLowerCase()
    );

    if (alreadyExists) return;

    setSkills((prev) => [
      ...prev,
      {
        name,
        level: "INTERMEDIATE",
      },
    ]);

    setNewSkill("");
  }

  // Remove skill
  function handleRemoveSkill(index: number) {
    setSkills((prev) => prev.filter((_, i) => i !== index));
  }

  // Change proficiency level
  function handleLevelChange(index: number, level: SkillLevel) {
    setSkills((prev) =>
      prev.map((skill, i) =>
        i === index ? { ...skill, level } : skill
      )
    );
  }

  return (
    <form action={formAction} className="space-y-6">
      <input type="hidden" name="workspaceId" value={workspaceId} />

      {/* Personal Information */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <FormSectionHeading
          icon={UserRound}
          title="Personal Information"
          description="Update your basic profile details."
        />

        <div className="mt-6 grid gap-5 sm:grid-cols-2">

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Full Name
            </label>

            <input
              name="name"
              defaultValue={profile.name}
              required
              className={inputClass}
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Email Address
            </label>

            <input
              value={profile.email}
              disabled
              className={`${inputClass} cursor-not-allowed bg-slate-100/80 text-slate-500`}
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Job Title
            </label>

            <input
              name="jobTitle"
              defaultValue={profile.jobTitle ?? ""}
              placeholder="e.g. Full Stack Developer"
              className={inputClass}
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Years of Experience
            </label>

            <input
              name="yearsOfExperience"
              type="number"
              min="0"
              max="50"
              defaultValue={profile.yearsOfExperience ?? ""}
              placeholder="e.g. 2"
              className={inputClass}
            />
          </div>

          <div className="sm:col-span-2">
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Bio
            </label>

            <textarea
              name="bio"
              rows={4}
              defaultValue={profile.bio ?? ""}
              placeholder="Tell your team a little about yourself..."
              className={`${inputClass} resize-none`}
            />
          </div>
        </div>
      </section>

      {/* Skills and Expertise */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <FormSectionHeading
          icon={Code2}
          title="Skills & Expertise"
          description="Add your technical skills and select your proficiency level."
        />

        {/* Send skills to server action */}
        <input
          type="hidden"
          name="skills"
          value={JSON.stringify(skills)}
        />

        {/* Add Skill */}
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <input
            value={newSkill}
            onChange={(e) => setNewSkill(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                handleAddSkill();
              }
            }}
            placeholder="e.g. React, Next.js, Python"
            className={inputClass}
          />

          <button
            type="button"
            onClick={handleAddSkill}
            disabled={!newSkill.trim() || skills.length >= 20}
            className="flex shrink-0 items-center justify-center gap-2 rounded-lg bg-[#0F6CBD] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#0B5CAD] focus:outline-none focus:ring-2 focus:ring-blue-200 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Plus size={17} />
            Add Skill
          </button>
        </div>

        {/* Skills List */}
        <div className="mt-6 space-y-3">
          {skills.length === 0 ? (
            <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 py-8 text-center">
              <p className="text-sm font-medium text-slate-600">
                No skills added yet.
              </p>

              <p className="mt-1 text-xs text-slate-400">
                Add your skills to showcase your expertise.
              </p>
            </div>
          ) : (
            skills.map((skill, index) => (
              <div
                key={`${skill.name}-${index}`}
                className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 transition hover:border-blue-200 sm:flex-row sm:items-center"
              >
                <p className="min-w-0 flex-1 text-sm font-semibold text-slate-900">
                  {skill.name}
                </p>

                <div className="flex items-center gap-3">
                  <select
                    value={skill.level}
                    onChange={(e) =>
                      handleLevelChange(
                        index,
                        e.target.value as SkillLevel
                      )
                    }
                    className={`${selectClass} min-w-0 sm:w-44`}
                    aria-label={`Proficiency level for ${skill.name}`}
                  >
                    <option value="BEGINNER">Beginner</option>
                    <option value="INTERMEDIATE">Intermediate</option>
                    <option value="ADVANCED">Advanced</option>
                    <option value="EXPERT">Expert</option>
                  </select>

                  <button
                    type="button"
                    onClick={() => handleRemoveSkill(index)}
                    aria-label={`Remove ${skill.name}`}
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-rose-200 bg-rose-50 text-rose-600 transition hover:border-rose-300 hover:bg-rose-100 focus:outline-none focus:ring-4 focus:ring-rose-100"
                  >
                    <Trash2 size={17} />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        <p className="mt-3 text-xs text-slate-400">
          You can add up to 20 skills.
        </p>
      </section>

      {/* Social Links */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <FormSectionHeading
          icon={Link2}
          title="Social Links"
          description="Add links to your professional profiles and portfolio."
        />

        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          {[
            {
              label: "LinkedIn URL",
              name: "linkedinUrl",
              value: profile.linkedinUrl,
            },
            {
              label: "GitHub URL",
              name: "githubUrl",
              value: profile.githubUrl,
            },
            {
              label: "Portfolio URL",
              name: "portfolioUrl",
              value: profile.portfolioUrl,
            },
          ].map((field) => (
            <div key={field.name}>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                {field.label}
              </label>

              <input
                name={field.name}
                type="url"
                defaultValue={field.value ?? ""}
                placeholder="https://"
                className={inputClass}
              />
            </div>
          ))}
        </div>
      </section>

      {/* Messages */}
      {state.message && (
        <p
          className={`rounded-xl border px-4 py-3 text-sm font-medium ${
            state.success
              ? "border-emerald-200 bg-emerald-50 text-emerald-800"
              : "border-rose-200 bg-rose-50 text-rose-800"
          }`}
        >
          {state.message}
        </p>
      )}

      {state.errors && Object.keys(state.errors).length > 0 && (
        <div className="space-y-1 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800">
          {Object.entries(state.errors).map(([field, messages]) => (
            <p key={field}>
              {field}: {messages?.[0]}
            </p>
          ))}
        </div>
      )}

      {/* Buttons */}
      <div className="flex flex-col-reverse justify-end gap-3 border-t border-slate-200 pt-5 sm:flex-row">
        <button
          type="button"
          onClick={onCancel}
          className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-slate-50 focus:outline-none focus:ring-4 focus:ring-slate-100"
        >
          <X size={16} />
          Cancel
        </button>

        <button
          type="submit"
          disabled={isPending}
          className="flex items-center justify-center gap-2 rounded-lg bg-[#0F6CBD] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#0B5CAD] focus:outline-none focus:ring-2 focus:ring-blue-200 disabled:cursor-not-allowed disabled:opacity-60"
        >
          <Save size={16} />
          {isPending ? "Saving..." : "Save Changes"}
          {!isPending && <ArrowUpRight size={16} />}
        </button>
      </div>
    </form>
  );
}
