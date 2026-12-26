
"use client";

import { useActionState } from "react";
import { CreateProjectActionState ,createProjectAction } from "@/app/actions/workspace/createProjectAction";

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

  return (
    <form action={formAction} className="space-y-5">
      {/* Project Name */}
      <div>
        <label className="mb-2 block text-sm font-medium text-slate-700">
          Project Name
        </label>

        <input
          type="text"
          name="name"
          required
          placeholder="Enter project name"
          className="w-full rounded-lg border border-slate-200 px-4 py-3 outline-none focus:border-blue-500"
        />

        {state.errors.name?.[0] && (
          <p className="mt-1 text-sm text-red-500">
            {state.errors.name[0]}
          </p>
        )}
      </div>

      {/* Description */}
      <div>
        <label className="mb-2 block text-sm font-medium text-slate-700">
          Description
        </label>

        <textarea
          name="description"
          rows={3}
          placeholder="Describe your project"
          className="w-full resize-none rounded-lg border border-slate-200 px-4 py-3 outline-none focus:border-blue-500"
        />

        {state.errors.description?.[0] && (
          <p className="mt-1 text-sm text-red-500">
            {state.errors.description[0]}
          </p>
        )}
      </div>

      {/* Requirements */}
      <div>
        <label className="mb-2 block text-sm font-medium text-slate-700">
          Project Requirements
        </label>

        <textarea
          name="requirements"
          rows={4}
          placeholder="Describe the skills, technologies, and requirements..."
          className="w-full resize-none rounded-lg border border-slate-200 px-4 py-3 outline-none focus:border-blue-500"
        />

        {state.errors.requirements?.[0] && (
          <p className="mt-1 text-sm text-red-500">
            {state.errors.requirements[0]}
          </p>
        )}
      </div>

      {/* Priority */}
      <div>
        <label className="mb-2 block text-sm font-medium text-slate-700">
          Priority
        </label>

        <select
          name="priority"
          defaultValue="MEDIUM"
          className="w-full rounded-lg border border-slate-200 bg-white px-4 py-3 outline-none focus:border-blue-500"
        >
          <option value="LOW">Low</option>
          <option value="MEDIUM">Medium</option>
          <option value="HIGH">High</option>
        </select>

        {state.errors.priority?.[0] && (
          <p className="mt-1 text-sm text-red-500">
            {state.errors.priority[0]}
          </p>
        )}
      </div>

      {/* Dates */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">
            Start Date
          </label>

          <input
            type="date"
            name="startDate"
            className="w-full rounded-lg border border-slate-200 px-4 py-3 outline-none focus:border-blue-500"
          />

          {state.errors.startDate?.[0] && (
            <p className="mt-1 text-sm text-red-500">
              {state.errors.startDate[0]}
            </p>
          )}
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">
            Due Date
          </label>

          <input
            type="date"
            name="dueDate"
            className="w-full rounded-lg border border-slate-200 px-4 py-3 outline-none focus:border-blue-500"
          />

          {state.errors.dueDate?.[0] && (
            <p className="mt-1 text-sm text-red-500">
              {state.errors.dueDate[0]}
            </p>
          )}
        </div>
      </div>

      {/* Form Message */}
      {state.message && (
        <p
          className={`text-sm ${
            state.success ? "text-green-600" : "text-red-500"
          }`}
        >
          {state.message}
        </p>
      )}

      {/* Submit */}
      <button
        type="submit"
        disabled={isPending}
        className="w-full rounded-lg bg-blue-600 px-5 py-3 font-medium text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isPending ? "Creating Project..." : "Create Project"}
      </button>
    </form>
  );
}
