
"use client";

import { useActionState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowRight, Loader2, Workflow } from "lucide-react";

import { signupAction } from "@/app/actions/auth/signupAction";
import type { ActionState } from "@/types/response";

const initialState: ActionState = {
  success: false,
  message: "",
  email: "",
  errors: {},
};

export default function SignupPage() {
  const searchParams = useSearchParams();

  const callbackURL =
    searchParams.get("callbackURL") || "/auth/onboarding";

  const [state, formAction, isPending] = useActionState(
    signupAction,
    initialState
  );

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-5 py-12">
      <div className="w-full max-w-md overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl shadow-slate-200/60">
        <div className="h-2 bg-gradient-to-r from-[#061521] via-[#0B2340] to-[#0F6CBD]" />

        <div className="p-7 sm:p-9">
          <div className="mb-8 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600 text-white shadow-sm">
              <Workflow size={22} />
            </div>
            <span className="text-lg font-bold tracking-tight text-slate-900">
              Cortex AI
            </span>
          </div>

          <div>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900">
              Create your account
            </h1>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Sign up to get started with Cortex AI.
            </p>
          </div>

          <form action={formAction} className="mt-8 space-y-5">
            <input
              type="hidden"
              name="callbackURL"
              value={callbackURL}
            />

            {state.success && (
              <div
                role="status"
                className="rounded-lg border border-emerald-200 bg-emerald-50 p-4"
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
                className="rounded-lg border border-rose-200 bg-rose-50 p-3 text-sm text-rose-700"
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
                className="mt-2 w-full rounded-lg border border-slate-200 bg-white px-3.5 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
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
                className="mt-2 w-full rounded-lg border border-slate-200 bg-white px-3.5 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
              />
              {state.errors.email?.length ? (
                <p id="email-error" className="mt-1.5 text-sm text-rose-700">
                  {state.errors.email.join(" ")}
                </p>
              ) : null}
            </div>

            <div>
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
                className="mt-2 w-full rounded-lg border border-slate-200 bg-white px-3.5 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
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
              disabled={isPending || state.success}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#0F6CBD] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#0B2340] focus:outline-none focus:ring-4 focus:ring-blue-500/20 disabled:cursor-not-allowed disabled:opacity-60"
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

          <p className="mt-7 text-center text-sm text-slate-600">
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
