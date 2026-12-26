
"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import {
  UserPlus,
  X,
  Mail,
  Send,
  Loader2,
  CheckCircle2,
} from "lucide-react";

import { sendInvitationAction } from "@/app/actions/workspace/sendInvitationAction";
import type { WorkspaceActionState } from "@/types/response";

type InviteMemberProps = {
  workspaceId: string;
};

const initialState: WorkspaceActionState = {
  success: false,
  message: "",
  errors: {},
};

export default function InviteMember({
  workspaceId,
}: InviteMemberProps) {
  const [isInviteModalOpen, setIsInviteModalOpen] = useState(false);

  const formRef = useRef<HTMLFormElement>(null);

  const [state, formAction, isPending] = useActionState(
    sendInvitationAction,
    initialState
  );

  // Close modal and reset form after successful invitation
  useEffect(() => {
    if (state.success) {
      formRef.current?.reset();
      setIsInviteModalOpen(false);
    }
  }, [state.success]);

  return (
    <>
      {/* Add Member Button */}
      <button
        type="button"
        onClick={() => setIsInviteModalOpen(true)}
        className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700"
      >
        <UserPlus size={17} />
        Add Member
      </button>

      {/* Invitation Modal */}
      {isInviteModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
          onClick={(event) => {
            if (event.target === event.currentTarget && !isPending) {
              setIsInviteModalOpen(false);
            }
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="invite-modal-title"
            className="w-full max-w-md rounded-2xl border border-gray-200 bg-white p-6 shadow-xl dark:border-gray-700 dark:bg-gray-900"
          >
            {/* Header */}
            <div className="mb-6 flex items-start justify-between">
              <div>
                <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-500/10">
                  <UserPlus size={21} />
                </div>

                <h2
                  id="invite-modal-title"
                  className="text-lg font-semibold text-gray-900 dark:text-white"
                >
                  Invite Team Member
                </h2>

                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                  Invite someone to collaborate in your workspace.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setIsInviteModalOpen(false)}
                disabled={isPending}
                aria-label="Close modal"
                className="rounded-lg p-2 text-gray-500 transition hover:bg-gray-100 disabled:opacity-50 dark:hover:bg-gray-800"
              >
                <X size={19} />
              </button>
            </div>

            {/* Form */}
            <form
              ref={formRef}
              action={formAction}
              className="space-y-5"
            >
              <input
                type="hidden"
                name="workspaceId"
                value={workspaceId}
              />

              {/* Email */}
              <div>
                <label
                  htmlFor="invite-email"
                  className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300"
                >
                  Email Address
                </label>

                <div className="relative">
                  <Mail
                    size={18}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                  />

                  <input
                    id="invite-email"
                    name="email"
                    type="email"
                    required
                    placeholder="colleague@example.com"
                    disabled={isPending}
                    className="w-full rounded-lg border border-gray-200 bg-white py-3 pl-10 pr-4 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 disabled:opacity-60 dark:border-gray-700 dark:bg-gray-950 dark:text-white"
                  />
                </div>
              </div>

              {/* Role */}
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
                  Workspace Role
                </label>

                <div className="rounded-lg border border-gray-200 bg-gray-50 p-3 dark:border-gray-700 dark:bg-gray-800">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-900 dark:text-white">
                      Member
                    </span>

                    <span className="rounded-full bg-blue-100 px-2.5 py-1 text-xs font-medium text-blue-700 dark:bg-blue-500/10 dark:text-blue-400">
                      Default
                    </span>
                  </div>

                  <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                    Can collaborate on workspace projects and tasks.
                  </p>
                </div>
              </div>

              {/* Response */}
              {state.message && (
                <div
                  role={state.success ? "status" : "alert"}
                  className={`flex items-start gap-2 rounded-lg p-3 text-sm ${
                    state.success
                      ? "bg-green-50 text-green-700 dark:bg-green-500/10 dark:text-green-400"
                      : "bg-red-50 text-red-600 dark:bg-red-500/10 dark:text-red-400"
                  }`}
                >
                  {state.success ? (
                    <CheckCircle2 size={17} className="mt-0.5 shrink-0" />
                  ) : (
                    <X size={17} className="mt-0.5 shrink-0" />
                  )}

                  {state.message}
                </div>
              )}

              {/* Footer */}
              <div className="flex justify-end gap-3 border-t border-gray-100 pt-5 dark:border-gray-800">
                <button
                  type="button"
                  onClick={() => setIsInviteModalOpen(false)}
                  disabled={isPending}
                  className="rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-50 disabled:opacity-50 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={isPending}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isPending ? (
                    <>
                      <Loader2 size={16} className="animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send size={16} />
                      Send Invitation
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
