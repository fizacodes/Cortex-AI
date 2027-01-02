
"use client";

import { type FormEvent, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Loader2, Workflow } from "lucide-react";

import GoogleIcon from "../GoogleIcon";
import { authClient } from "@/lib/auth-client";

type SignInFormProps = {
  callbackURL: string;
};

export default function SignInForm({
  callbackURL,
}: SignInFormProps) {
  const router = useRouter();

  const [error, setError] = useState("");
  const [pendingAction, setPendingAction] = useState<"email" | "google" | null>(
    null
  );

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setPendingAction("email");

    try {
      const formData = new FormData(event.currentTarget);

      const result = await authClient.signIn.email({
        email: String(formData.get("email") || ""),
        password: String(formData.get("password") || ""),
        callbackURL,
      });

      if (result.error) {
        setError(result.error.message || "Unable to sign in.");
        return;
      }

      router.push(callbackURL);
      router.refresh();
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setPendingAction(null);
    }
  }

  async function handleGoogleSignIn() {
    setError("");
    setPendingAction("google");

    try {
      const result = await authClient.signIn.social({
        provider: "google",
        callbackURL,
      });

      if (result.error) {
        setError(result.error.message || "Unable to sign in with Google.");
        setPendingAction(null);
      }
    } catch {
      setError("Unable to sign in with Google. Please try again.");
      setPendingAction(null);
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

          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Welcome back
          </h1>

          <p className="mt-2 text-sm leading-6 text-slate-600">
            Sign in to continue to your workspace.
          </p>

          <button
            type="button"
            disabled={pendingAction !== null}
            onClick={handleGoogleSignIn}
            className="mt-6 flex w-full items-center justify-center gap-3 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 focus:outline-none focus:ring-4 focus:ring-blue-500/10 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {pendingAction === "google" ? (
              <Loader2 size={17} className="animate-spin" />
            ) : (
              <GoogleIcon />
            )}
            {pendingAction === "google"
              ? "Connecting to Google..."
              : "Continue with Google"}
          </button>

          <div className="my-5 flex items-center gap-4">
            <div className="h-px flex-1 bg-slate-200" />
            <span className="text-xs font-medium uppercase tracking-wide text-slate-400">
              or
            </span>
            <div className="h-px flex-1 bg-slate-200" />
          </div>

          <form className="grid gap-4 sm:grid-cols-2" onSubmit={handleSubmit}>
            {error && (
              <p
                role="alert"
                className="rounded-lg border border-rose-200 bg-rose-50 p-3 text-sm text-rose-700 sm:col-span-2"
              >
                {error}
              </p>
            )}

            <div>
              <label
                className="block text-sm font-medium text-slate-700"
                htmlFor="email"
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
                className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
              />
            </div>

            <div>
              <label
                className="block text-sm font-medium text-slate-700"
                htmlFor="password"
              >
                Password
              </label>

              <input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                placeholder="Enter your password"
                required
                className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
              />
            </div>

            <button
              type="submit"
              disabled={pendingAction !== null}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#174B80] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#123F70] focus:outline-none focus:ring-4 focus:ring-[#174B80]/20 disabled:cursor-not-allowed disabled:opacity-60 sm:col-span-2"
            >
              {pendingAction === "email" ? (
                <>
                  <Loader2 size={17} className="animate-spin" />
                  Signing in...
                </>
              ) : (
                <>
                  Sign in
                  <ArrowRight size={17} />
                </>
              )}
            </button>
          </form>

          <p className="mt-5 text-center text-sm text-slate-600">
            Don&apos;t have an account?{" "}
            <Link
              className="font-semibold text-[#0F6CBD] transition hover:text-[#0B2340]"
              href="/auth/signup"
            >
              Create one
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}
