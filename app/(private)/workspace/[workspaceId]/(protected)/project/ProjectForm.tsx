
"use client";

import { useActionState } from "react";
import {
  CreateProjectActionState,
  createProjectAction,
} from "@/app/actions/workspace/createProjectAction";

type CreateProjectFormProps = {
  workspaceId: string;
};

const initialState: CreateProjectActionState = {
  success: false,
  message: "",
  errors: {},
};

export default function CreateProjectForm({
  workspaceId,
}: CreateProjectFormProps) {
  const action = createProjectAction.bind(null, workspaceId);

  const [state, formAction, isPending] = useActionState(
    action,
    initialState
  );

  const inputClass =
    "w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-medium text-slate-900 placeholder:text-slate-400 outline-none transition-all focus:border-[#2463A6] focus:ring-2 focus:ring-[#2463A6]/15";

  const labelClass =
    "mb-2 block text-sm font-semibold text-slate-800";

  const errorClass = "mt-1.5 text-xs font-medium text-red-600";

  return (
    <form action={formAction} className="space-y-5">

      {/* Project Name */}
      <div>
        <label className={labelClass}>
          Project Name <span className="text-red-500">*</span>
        </label>

        <input
          type="text"
          name="name"
          required
          placeholder="Enter project name"
          className={inputClass}
        />

        {state.errors.name?.[0] && (
          <p className={errorClass}>{state.errors.name[0]}</p>
        )}
      </div>

      {/* Description */}
      <div>
        <label className={labelClass}>Project Description</label>

        <textarea
          name="description"
          rows={3}
          placeholder="What is this project about?"
          className={`${inputClass} resize-none`}
        />

        {state.errors.description?.[0] && (
          <p className={errorClass}>{state.errors.description[0]}</p>
        )}
      </div>

      {/* Requirements */}
      <div>
        <label className={labelClass}>Project Requirements</label>

        <textarea
          name="requirements"
          rows={4}
          placeholder="Describe the required skills, technologies, and project goals..."
          className={`${inputClass} resize-none`}
        />

        {state.errors.requirements?.[0] && (
          <p className={errorClass}>{state.errors.requirements[0]}</p>
        )}
      </div>

      {/* Priority */}
      <div>
        <label className={labelClass}>Project Priority</label>

        <select
          name="priority"
          defaultValue="MEDIUM"
          className={`${inputClass} cursor-pointer`}
        >
          <option value="LOW">Low</option>
          <option value="MEDIUM">Medium</option>
          <option value="HIGH">High</option>
        </select>

        {state.errors.priority?.[0] && (
          <p className={errorClass}>{state.errors.priority[0]}</p>
        )}
      </div>

      {/* Project Timeline */}
      <div>
        <p className="mb-3 text-sm font-semibold text-slate-800">
          Project Timeline
        </p>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className={labelClass}>Start Date</label>

            <input
              type="date"
              name="startDate"
              className={inputClass}
            />

            {state.errors.startDate?.[0] && (
              <p className={errorClass}>
                {state.errors.startDate[0]}
              </p>
            )}
          </div>

          <div>
            <label className={labelClass}>Due Date</label>

            <input
              type="date"
              name="dueDate"
              className={inputClass}
            />

            {state.errors.dueDate?.[0] && (
              <p className={errorClass}>
                {state.errors.dueDate[0]}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Form Message */}
      {state.message && (
        <div
          className={`rounded-xl px-4 py-3 text-sm font-medium ${
            state.success
              ? "border border-emerald-200 bg-emerald-50 text-emerald-700"
              : "border border-red-200 bg-red-50 text-red-700"
          }`}
        >
          {state.message}
        </div>
      )}

      {/* Submit */}
      <button
        type="submit"
        disabled={isPending}
        className="w-full rounded-xl bg-gradient-to-r from-[#2463A6] to-[#174B80] px-5 py-3.5 text-sm font-semibold text-white shadow-md shadow-[#174B80]/15 transition-all hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[#174B80]/20 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
      >
        {isPending ? "Creating Project..." : "Create Project"}
      </button>
    </form>
  );
}
