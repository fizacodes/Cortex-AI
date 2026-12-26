
import Link from "next/link";
import { headers } from "next/headers";
import {
  ArrowRight,
  CheckCircle2,
  Users,
  Mail,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

import { auth } from "@/lib/auth";
import { getInvitation } from "@/services/workspace/getInvitation";
import AcceptInvitationButton from "../../_components/AcceptInvitationButton";

type InvitationPageProps = {
  params: Promise<{
    token: string;
  }>;
};


export default async function InvitationPage({
  params,
}: InvitationPageProps) {
  const { token } = await params;

  // 1. Get invitation
  const result = await getInvitation(token);

  if (!result.success) {
    return (
      <main className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
        <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
          <h1 className="text-xl font-semibold text-slate-900">
            Invitation unavailable
          </h1>
          <p className="mt-3 text-sm text-slate-500">
            {result.message}
          </p>
          <Link
            href="/"
            className="mt-6 inline-flex text-sm font-semibold text-blue-600 hover:text-blue-700"
          >
            Back to home
          </Link>
        </div>
      </main>
    );
  }

  const { invitation } = result;

  // 2. Get authenticated user
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  // Keep the public invitation URL through authentication redirects.
  const callbackURL = `/workspace/invite/${encodeURIComponent(token)}`;

  const signUpURL = `/sign-up?callbackURL=${encodeURIComponent(callbackURL)}`;
  const signInURL = `/sign-in?callbackURL=${encodeURIComponent(callbackURL)}`;

  // 4. Check authentication and email
  const isAuthenticated = !!session?.user;

  const isEmailVerified =
    isAuthenticated && session.user.emailVerified;

  const isEmailMatching =
    isAuthenticated &&
    session.user.email.toLowerCase() ===
      invitation.email.toLowerCase();

  const canAccept =
    isAuthenticated && isEmailVerified && isEmailMatching;

  return (
    <main className="min-h-screen bg-slate-50 flex items-center justify-center px-5 py-12">

      <div className="w-full max-w-lg">

        {/* Brand */}
        <div className="mb-8 flex justify-center">
          <Link
            href="/"
            className="flex items-center gap-2.5"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white shadow-md shadow-blue-600/20">
              <Sparkles size={21} />
            </div>

            <span className="text-xl font-bold tracking-tight text-slate-900">
              Cortex AI
            </span>
          </Link>
        </div>

        {/* Invitation Card */}
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl shadow-slate-200/50">

          {/* Header */}
          <div className="border-b border-slate-100 px-8 pb-7 pt-9 text-center">

            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
              <Users size={30} />
            </div>

            <div className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
              <CheckCircle2 size={13} />
              Workspace invitation
            </div>

            <h1 className="text-2xl font-bold tracking-tight text-slate-900">
              You're invited!
            </h1>

            <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-slate-500">
              <span className="font-semibold text-slate-800">
                {invitation.inviterName}
              </span>{" "}
              has invited you to join their workspace.
              Collaborate with your team and manage projects together.
            </p>
          </div>

          {/* Workspace Details */}
          <div className="px-8 py-7">

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">

              <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-slate-400">
                Workspace details
              </p>

              <div className="flex items-center gap-3">

                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-lg font-bold text-white">
                  {invitation.workspaceName.charAt(0).toUpperCase()}
                </div>

                <div className="min-w-0 flex-1">
                  <h2 className="truncate font-semibold text-slate-900">
                    {invitation.workspaceName}
                  </h2>
                  <p className="mt-1 text-xs text-slate-500">
                    Team workspace
                  </p>
                </div>

                <span className="rounded-lg bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700">
                  {invitation.role}
                </span>
              </div>

              <div className="my-5 h-px bg-slate-200" />

              <div className="flex items-center gap-3">
                <Mail size={17} className="shrink-0 text-slate-400" />
                <div className="min-w-0">
                  <p className="text-xs text-slate-400">
                    Invited email
                  </p>
                  <p className="truncate text-sm font-medium text-slate-700">
                    {invitation.email}
                  </p>
                </div>
              </div>
            </div>

            {/* Authentication States */}

            {!isAuthenticated && (
              <div className="mt-7 space-y-4">

                <div className="text-center">
                  <h3 className="font-semibold text-slate-900">
                    Join your team
                  </h3>
                  <p className="mt-1 text-sm text-slate-500">
                    Create an account or sign in to accept this invitation.
                  </p>
                </div>

                <Link
                  href={signUpURL}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700"
                >
                  Sign Up to Accept Invitation
                  <ArrowRight size={17} />
                </Link>

                <p className="text-center text-sm text-slate-500">
                  Already have an account?{" "}
                  <Link
                    href={signInURL}
                    className="font-semibold text-blue-600 hover:text-blue-700"
                  >
                    Sign In
                  </Link>
                </p>
              </div>
            )}

            {isAuthenticated && !isEmailVerified && (
              <div className="mt-7 rounded-xl border border-amber-200 bg-amber-50 p-4">
                <p className="font-semibold text-amber-900">
                  Email verification required
                </p>
                <p className="mt-1 text-sm text-amber-800">
                  Please verify your account email before accepting this invitation.
                </p>
              </div>
            )}

            {isAuthenticated && isEmailVerified && !isEmailMatching && (
              <div className="mt-7 rounded-xl border border-red-200 bg-red-50 p-4">
                <p className="font-semibold text-red-900">
                  Account email doesn't match
                </p>
                <p className="mt-1 text-sm text-red-800">
                  This invitation was sent to {invitation.email}.
                  You're currently signed in as {session.user.email}.
                </p>
                <Link
                  href={signInURL}
                  className="mt-3 inline-flex text-sm font-semibold text-red-700 hover:underline"
                >
                  Sign in with another account
                  <ArrowRight size={15} className="ml-1" />
                </Link>
              </div>
            )}

            {canAccept && (
              <div className="mt-7 space-y-4">
                <div className="rounded-xl border border-green-200 bg-green-50 p-4">
                  <div className="flex items-center gap-2 text-green-800">
                    <ShieldCheck size={19} />
                    <p className="text-sm font-semibold">
                      You're ready to join!
                    </p>
                  </div>
                  <p className="mt-1 text-sm text-green-700">
                    Your account matches the invited email address.
                  </p>
                </div>

              {canAccept && (
  <div className="mt-7 space-y-4">
    <div className="rounded-xl border border-green-200 bg-green-50 p-4">
      <div className="flex items-center gap-2 text-green-800">
        <ShieldCheck size={19} />
        <p className="text-sm font-semibold">
          You're ready to join!
        </p>
      </div>

      <p className="mt-1 text-sm text-green-700">
        Your account matches the invited email address.
      </p>
    </div>

    <AcceptInvitationButton token={token} />
  </div>
)}
              </div>
            )}

            {/* Footer */}
            <div className="mt-7 flex items-center justify-center gap-2 border-t border-slate-100 pt-5 text-xs text-slate-400">
              <ShieldCheck size={15} />
              Secure invitation powered by Cortex AI
            </div>

          </div>
        </div>

        <p className="mt-6 text-center text-xs text-slate-400">
          By joining, you'll become a member of this workspace.
        </p>

      </div>
    </main>
  );
}
