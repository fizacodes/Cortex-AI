
"use client";

import { useActionState, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Plus,
} from "lucide-react";

import { createWorkspace } from "@/app/actions/workspace/createWorkspaceAction";
import type { WorkspaceActionState } from "@/types/response";

type CreateWorkspaceData = {
  workspaceId: string;
};

const initialState: WorkspaceActionState<CreateWorkspaceData> = {
  success: false,
  message: "",
  errors: {},
};

export default function CreateWorkspacePage() {
  const router = useRouter();

  const [state, formAction, isPending] = useActionState(
    createWorkspace,
    initialState
  );

  // Redirect to initial profile completion
  useEffect(() => {
    const workspaceId = state.data?.workspaceId;

    if (state.success && workspaceId) {
      const timer = setTimeout(() => {
        router.push(`/workspace/profile?workspaceId=${workspaceId}`);
      }, 2000);

      return () => clearTimeout(timer);
    }
  }, [state.success, state.data?.workspaceId, router]);

  return (
    <main className="min-h-screen bg-slate-50 flex items-center justify-center px-6 py-12">
      <div className="w-full max-w-xl">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#174B80] text-white shadow-sm">
            <Plus size={30} />
          </div>

          <h1 className="text-3xl font-bold text-slate-900">
            Create Your Workspace
          </h1>

          <p className="mt-3 text-slate-600">
            Set up your workspace and bring your team together.
          </p>
        </div>

        {/* Form Card */}
        <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
          {/* Success / Error Alert */}
          {state.message && (
            <div
              role={state.success ? "status" : "alert"}
              className={`mb-6 flex items-start gap-3 rounded-xl border p-4 ${
                state.success
                  ? "border-green-200 bg-green-50 text-green-700"
                  : "border-red-200 bg-red-50 text-red-700"
              }`}
            >
              {state.success ? (
                <CheckCircle2 size={20} className="mt-0.5 shrink-0" />
              ) : (
                <AlertCircle size={20} className="mt-0.5 shrink-0" />
              )}

              <div>
                <p className="font-medium">{state.message}</p>

                {state.success && (
                  <p className="mt-1 text-sm">
                    Redirecting you to profile completion...
                  </p>
                )}
              </div>
            </div>
          )}

          <form action={formAction} className="space-y-6">
            {/* Workspace Name */}
            <div>
              <label
                htmlFor="name"
                className="mb-2 block text-sm font-medium text-slate-700"
              >
                Workspace Name
                <span className="ml-1 text-red-500">*</span>
              </label>

              <input
                id="name"
                name="name"
                type="text"
                placeholder="e.g. Development Team"
                required
                minLength={3}
                maxLength={50}
                disabled={isPending || state.success}
                className="w-full rounded-xl border border-slate-300 px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-[#174B80] focus:ring-2 focus:ring-[#174B80]/15 disabled:bg-slate-50"
              />

              {state.errors.name?.map((error, index) => (
                <p key={index} className="mt-2 text-sm text-red-600">
                  {error}
                </p>
              ))}
            </div>

            {/* Description */}
            <div>
              <label
                htmlFor="description"
                className="mb-2 block text-sm font-medium text-slate-700"
              >
                Description
                <span className="ml-2 font-normal text-slate-400">
                  (Optional)
                </span>
              </label>

              <textarea
                id="description"
                name="description"
                rows={4}
                maxLength={300}
                placeholder="What is this workspace for?"
                disabled={isPending || state.success}
                className="w-full resize-none rounded-xl border border-slate-300 px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-[#174B80] focus:ring-2 focus:ring-[#174B80]/15 disabled:bg-slate-50"
              />

              {state.errors.description?.map((error, index) => (
                <p key={index} className="mt-2 text-sm text-red-600">
                  {error}
                </p>
              ))}
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isPending || state.success}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#174B80] px-5 py-3 font-medium text-white transition hover:bg-[#123F70] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isPending ? (
                <>
                  <Loader2 size={18} className="animate-spin" />
                  Creating Workspace...
                </>
              ) : state.success ? (
                <>
                  Workspace Created
                  <CheckCircle2 size={18} />
                </>
              ) : (
                <>
                  Create Workspace
                  <ArrowRight size={18} />
                </>
              )}
            </button>
          </form>
        </div>

        <p className="mt-6 text-center text-sm text-slate-500">
          You can invite your team members after creating your workspace.
        </p>
      </div>
    </main>
  );
}
