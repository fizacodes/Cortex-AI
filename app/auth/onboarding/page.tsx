
import Link from "next/link";
import { ArrowRight, Plus, Users } from "lucide-react";

export default function OnboardingPage() {
  return (
    <main className="min-h-screen bg-slate-50 flex items-center justify-center px-6 py-12">
      <div className="w-full max-w-4xl">

        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl font-bold text-slate-900">
            Welcome to Cortex AI
          </h1>

          <p className="mt-3 text-slate-600">
            Get started by creating a new workspace or joining an existing one.
          </p>
        </div>

        {/* Options */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {/* Create Workspace */}
          <Link
            href="/workspace/create-workspace"
            className="group rounded-2xl border border-slate-200 bg-white p-8 shadow-sm transition hover:border-[#174B80] hover:shadow-lg hover:shadow-[#174B80]/10 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#174B80]/20"
          >
            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-[#174B80] text-white">
              <Plus size={28} />
            </div>

            <h2 className="text-xl font-semibold text-slate-900">
              Create a Workspace
            </h2>

            <p className="mt-3 text-sm leading-6 text-slate-600">
              Start a new workspace, organize your projects, and invite
              your team members to collaborate.
            </p>

            <div className="mt-8 flex items-center gap-2 font-semibold text-[#174B80] transition-colors group-hover:text-[#123F70]">
              Create workspace
              <ArrowRight
                size={18}
                className="transition-transform group-hover:translate-x-1"
              />
            </div>
          </Link>

          {/* Join Workspace */}
          <Link
            href="/auth/onboarding/joinWorkspace"
            className="group rounded-2xl border border-slate-200 bg-white p-8 shadow-sm transition hover:border-[#174B80] hover:shadow-lg hover:shadow-[#174B80]/10 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#174B80]/20"
          >
            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-[#174B80] text-white">
              <Users size={28} />
            </div>

            <h2 className="text-xl font-semibold text-slate-900">
              Join a Workspace
            </h2>

            <p className="mt-3 text-sm leading-6 text-slate-600">
              Have an invitation? Join your team's workspace and start
              collaborating on projects and tasks.
            </p>

            <div className="mt-8 flex items-center gap-2 font-semibold text-[#174B80] transition-colors group-hover:text-[#123F70]">
              Join workspace
              <ArrowRight
                size={18}
                className="transition-transform group-hover:translate-x-1"
              />
            </div>
          </Link>

        </div>
      </div>
    </main>
  );
}
