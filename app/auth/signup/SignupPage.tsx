
"use client";

import { useActionState, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowRight, Loader2, Workflow } from "lucide-react";

import GoogleIcon from "../GoogleIcon";
import { signupAction } from "@/app/actions/auth/signupAction";
import { authClient } from "@/lib/auth-client";
import type { ActionState } from "@/types/response";

const initialState: ActionState = {
  success: false,
  message: "",
  email: "",
  errors: {},
};

export default function SignupPage() {
  const searchParams = useSearchParams();
  const [googleError, setGoogleError] = useState("");
  const [isGooglePending, setIsGooglePending] = useState(false);

  const callbackURL =
    searchParams.get("callbackURL") || "/workspace";

  const [state, formAction, isPending] = useActionState(
    signupAction,
    initialState
  );

  async function handleGoogleSignUp() {
    setGoogleError("");
    setIsGooglePending(true);

    try {
      const result = await authClient.signIn.social({
        provider: "google",
        callbackURL,
      });

      if (result.error) {
        setGoogleError(
          result.error.message || "Unable to sign up with Google."
        );
        setIsGooglePending(false);
      }
    } catch {
      setGoogleError("Unable to sign up with Google. Please try again.");
      setIsGooglePending(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-5 py-8">
      <div className="w-full max-w-xl rounded-2xl border border-slate-200 bg-white shadow-lg shadow-slate-200/60">
        <div className="p-6 sm:p-8">
          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#174B80] text-white shadow-sm">
              <Workflow size={22} />
            </div>
            <span className="text-lg font-bold tracking-tight text-slate-900">
              Cortex AI
            </span>
          </div>

          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">
              Create your account
            </h1>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Sign up to get started with Cortex AI.
            </p>
          </div>

          <button
            type="button"
            disabled={isPending || state.success || isGooglePending}
            onClick={handleGoogleSignUp}
            className="mt-6 flex w-full items-center justify-center gap-3 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 focus:outline-none focus:ring-4 focus:ring-blue-500/10 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isGooglePending ? (
              <Loader2 size={17} className="animate-spin" />
            ) : (
              <GoogleIcon />
            )}
            {isGooglePending
              ? "Connecting to Google..."
              : "Continue with Google"}
          </button>

          {googleError && (
            <p
              role="alert"
              className="mt-3 rounded-lg border border-rose-200 bg-rose-50 p-3 text-sm text-rose-700"
            >
              {googleError}
            </p>
          )}

          <div className="my-5 flex items-center gap-4">
            <div className="h-px flex-1 bg-slate-200" />
            <span className="text-xs font-medium uppercase tracking-wide text-slate-400">
              or
            </span>
            <div className="h-px flex-1 bg-slate-200" />
          </div>

          <form action={formAction} className="grid gap-4 sm:grid-cols-2">
            <input
              type="hidden"
              name="callbackURL"
              value={callbackURL}
            />

            {state.success && (
              <div
                role="status"
                className="rounded-lg border border-emerald-200 bg-emerald-50 p-4 sm:col-span-2"
              >
                <p className="font-medium text-emerald-800">
                  Account created successfully
                </p>
                <p className="mt-1 text-sm leading-5 text-emerald-700">
                  We&apos;ve sent a verification link to {state.email}.
                  Check your inbox to verify your email and continue.
                </p>
              </div>
            )}

            {state.message && !state.success && (
              <p
                role="alert"
                className="rounded-lg border border-rose-200 bg-rose-50 p-3 text-sm text-rose-700 sm:col-span-2"
              >
                {state.message}
              </p>
            )}

            <div>
              <label
                htmlFor="name"
                className="block text-sm font-medium text-slate-700"
              >
                Full name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                autoComplete="name"
                placeholder="Your name"
                required
                aria-invalid={Boolean(state.errors.name?.length)}
                aria-describedby={
                  state.errors.name?.length ? "name-error" : undefined
                }
                className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
              />
              {state.errors.name?.length ? (
                <p id="name-error" className="mt-1.5 text-sm text-rose-700">
                  {state.errors.name.join(" ")}
                </p>
              ) : null}
            </div>

            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-slate-700"
              >
                Email address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                required
                aria-invalid={Boolean(state.errors.email?.length)}
                aria-describedby={
                  state.errors.email?.length ? "email-error" : undefined
                }
                className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
              />
              {state.errors.email?.length ? (
                <p id="email-error" className="mt-1.5 text-sm text-rose-700">
                  {state.errors.email.join(" ")}
                </p>
              ) : null}
            </div>

            <div className="sm:col-span-2">
              <label
                htmlFor="password"
                className="block text-sm font-medium text-slate-700"
              >
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="new-password"
                placeholder="At least 8 characters"
                minLength={8}
                required
                aria-invalid={Boolean(state.errors.password?.length)}
                aria-describedby={
                  state.errors.password?.length
                    ? "password-error"
                    : "password-hint"
                }
                className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
              />
              {state.errors.password?.length ? (
                <p id="password-error" className="mt-1.5 text-sm text-rose-700">
                  {state.errors.password.join(" ")}
                </p>
              ) : (
                <p id="password-hint" className="mt-1.5 text-xs text-slate-500">
                  Use at least 8 characters.
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={isPending || state.success || isGooglePending}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#174B80] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#123F70] focus:outline-none focus:ring-4 focus:ring-[#174B80]/20 disabled:cursor-not-allowed disabled:opacity-60 sm:col-span-2"
            >
              {isPending ? (
                <>
                  <Loader2 size={17} className="animate-spin" />
                  Creating account...
                </>
              ) : (
                <>
                  Create account
                  <ArrowRight size={17} />
                </>
              )}
            </button>
          </form>

          <p className="mt-5 text-center text-sm text-slate-600">
            Already have an account?{" "}
            <Link
              className="font-semibold text-[#0F6CBD] transition hover:text-[#0B2340]"
              href="/auth/signin"
            >
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}
