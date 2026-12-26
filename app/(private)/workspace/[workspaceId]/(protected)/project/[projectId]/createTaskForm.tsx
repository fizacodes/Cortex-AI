
"use client";

import { useActionState } from "react";

import {
  createTaskAction,
  type CreateTaskActionState,
} from "@/app/actions/workspace/createTaskAction";

type CreateTaskFormProps = {
  workspaceId: string;
  projectId: string;
  members: {
    id: string;
    name: string;
    email: string;
    imageUrl: string | null;
    jobTitle: string | null;
    role: "ADMIN" | "MEMBER";
  }[];
};

const initialState: CreateTaskActionState = {
  success: false,
  message: "",
  errors: {},
};

export default function CreateTaskForm({
  workspaceId,
  projectId,
  members,
}: CreateTaskFormProps) {
  const action = createTaskAction.bind(
    null,
    workspaceId,
    projectId
  );

  const [state, formAction, isPending] = useActionState(
    action,
    initialState
  );

  return (
    <form action={formAction} className="space-y-5">

      {/* Task Title */}
      <div>
        <label className="mb-2 block text-sm font-medium text-slate-700">
          Task Title
        </label>

        <input
          type="text"
          name="title"
          required
          placeholder="e.g. Build authentication system"
          className="w-full rounded-lg border border-slate-200 px-4 py-3 outline-none transition focus:border-blue-500"
        />

        {state.errors.title?.[0] && (
          <p className="mt-1 text-sm text-red-500">
            {state.errors.title[0]}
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
          placeholder="Describe what needs to be completed..."
          className="w-full resize-none rounded-lg border border-slate-200 px-4 py-3 outline-none transition focus:border-blue-500"
        />

        {state.errors.description?.[0] && (
          <p className="mt-1 text-sm text-red-500">
            {state.errors.description[0]}
          </p>
        )}
      </div>

      {/* Task Type and Priority */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">
            Task Type
          </label>

          <select
            name="type"
            defaultValue="TASK"
            className="w-full rounded-lg border border-slate-200 bg-white px-4 py-3 outline-none focus:border-blue-500"
          >
            <option value="TASK">Task</option>
            <option value="BUG">Bug</option>
            <option value="FEATURE">Feature</option>
            <option value="IMPROVEMENT">Improvement</option>
            <option value="OTHER">Other</option>
          </select>

          {state.errors.type?.[0] && (
            <p className="mt-1 text-sm text-red-500">
              {state.errors.type[0]}
            </p>
          )}
        </div>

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
      </div>

      {/* Assign Member */}
      <div>
        <label className="mb-2 block text-sm font-medium text-slate-700">
          Assign To
        </label>

        <select
          name="assigneeId"
          defaultValue=""
          className="w-full rounded-lg border border-slate-200 bg-white px-4 py-3 outline-none focus:border-blue-500"
        >
          <option value="">Unassigned</option>

          {members.map((member) => (
            <option key={member.id} value={member.id}>
              {member.name} ({member.role})
            </option>
          ))}
        </select>

        {state.errors.assigneeId?.[0] && (
          <p className="mt-1 text-sm text-red-500">
            {state.errors.assigneeId[0]}
          </p>
        )}

        <p className="mt-1 text-xs text-slate-400">
          Select a workspace member responsible for this task.
        </p>
      </div>

      {/* Due Date and Estimated Hours */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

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

        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">
            Estimated Hours
          </label>

          <input
            type="number"
            name="estimatedHours"
            min="0.1"
            step="0.5"
            placeholder="e.g. 5"
            className="w-full rounded-lg border border-slate-200 px-4 py-3 outline-none focus:border-blue-500"
          />

          {state.errors.estimatedHours?.[0] && (
            <p className="mt-1 text-sm text-red-500">
              {state.errors.estimatedHours[0]}
            </p>
          )}
        </div>
      </div>

      {/* Form Message */}
      {state.message && (
        <p
          className={`rounded-lg p-3 text-sm ${
            state.success
              ? "bg-green-50 text-green-700"
              : "bg-red-50 text-red-600"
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
        {isPending ? "Creating Task..." : "Create Task"}
      </button>
    </form>
  );
}
