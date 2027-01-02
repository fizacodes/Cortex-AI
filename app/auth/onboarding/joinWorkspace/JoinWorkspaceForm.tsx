
"use client";

import { useActionState, useRef, useState } from "react";
import type { FormEvent } from "react";
import Link from "next/link";
import { ArrowLeft, Link2, Loader2, Users } from "lucide-react";
import { acceptInvitationAction } from "@/app/actions/workspace/acceptInvitationAction";

const initialState = {
  success: false,
  message: "",
};

export default function JoinWorkspaceForm() {
  const [state, formAction, isPending] = useActionState(
    acceptInvitationAction,
    initialState
  );

  const [invitationUrl, setInvitationUrl] = useState("");
  const [urlError, setUrlError] = useState("");

  const tokenRef = useRef<HTMLInputElement>(null);

 
function handleSubmit(event: FormEvent<HTMLFormElement>) {
  setUrlError("");

  try {
    const url = new URL(invitationUrl.trim());

    const segments = url.pathname.split("/").filter(Boolean);

    // Invitation links use /workspace/invite/[token].
    if (
      segments.length !== 3 ||
      segments[0] !== "workspace" ||
      segments[1] !== "invite" ||
      !segments[2]
    ) {
      throw new Error("Invalid invitation link");
    }

    if (tokenRef.current) {
      tokenRef.current.value = segments[2];
    }
  } catch {
    event.preventDefault();
    setUrlError("Please enter a valid invitation link.");
  }
}

  return (
    <main className="min-h-screen bg-slate-50 flex items-center justify-center px-6 py-12">
      <div className="w-full max-w-lg">

        <Link
          href="/auth/onboarding"
          className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-slate-600 transition hover:text-[#174B80]"
        >
          <ArrowLeft size={16} />
          Back to onboarding
        </Link>

        <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">

          <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-[#174B80] text-white shadow-sm">
            <Users size={28} />
          </div>

          <h1 className="text-2xl font-bold text-slate-900">
            Join a Workspace
          </h1>

          <p className="mt-2 text-sm leading-6 text-slate-600">
            Paste the invitation link shared by your workspace administrator
            to join their team.
          </p>

          <form
            action={formAction}
            onSubmit={handleSubmit}
            className="mt-8 space-y-5"
          >
            <div>
              <label
                htmlFor="invitationUrl"
                className="mb-2 block text-sm font-medium text-slate-700"
              >
                Invitation Link
              </label>

              <div className="relative">
                <Link2
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-[#174B80]"
                />

                <input
                  id="invitationUrl"
                  type="url"
                  required
                  value={invitationUrl}
                  onChange={(e) => setInvitationUrl(e.target.value)}
                  placeholder="Paste your invitation link"
                  className="w-full rounded-xl border border-slate-300 bg-white py-3 pl-10 pr-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-[#174B80] focus:ring-2 focus:ring-[#174B80]/15"
                />
              </div>

              {urlError && (
                <p className="mt-2 text-sm text-red-600">
                  {urlError}
                </p>
              )}
            </div>

            <input
              ref={tokenRef}
              type="hidden"
              name="token"
              defaultValue=""
            />

            {state.message && (
              <div
                className={`rounded-lg p-3 text-sm ${
                  state.success
                    ? "bg-green-50 text-green-700"
                    : "bg-red-50 text-red-600"
                }`}
              >
                {state.message}
              </div>
            )}

            <button
              type="submit"
              disabled={isPending}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#174B80] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#123F70] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isPending ? (
                <>
                  <Loader2 size={18} className="animate-spin" />
                  Joining workspace...
                </>
              ) : (
                "Join Workspace"
              )}
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}
