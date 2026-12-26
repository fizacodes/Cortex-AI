
import Link from "next/link";
import { Users, Plus, ArrowRight, Sparkles } from "lucide-react";

export default function WorkspaceSetupPage() {
  return (
    <main className="min-h-screen bg-[#F5F7FA] flex items-center justify-center px-4 py-12">

      <div className="w-full max-w-4xl">

        {/* Brand */}
        <Link href="/" className="flex items-center justify-center gap-2 mb-12">
          <div className="h-10 w-10 rounded-xl bg-[#0F6CBD] flex items-center justify-center text-white font-bold text-xl">
            F
          </div>
          <span className="text-2xl font-bold text-[#061521]">
            FlowSync
          </span>
        </Link>

        {/* Heading */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 bg-blue-50 text-[#0F6CBD] px-3 py-1.5 rounded-full text-xs font-medium mb-4">
            <Sparkles size={14} />
            Let's get started
          </div>

          <h1 className="text-3xl sm:text-4xl font-bold text-[#061521]">
            Set up your workspace
          </h1>

          <p className="text-gray-500 mt-3 max-w-lg mx-auto text-sm sm:text-base">
            Create a new workspace for your team or join an existing one
            to start collaborating.
          </p>
        </div>

        {/* Options */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {/* Create Workspace */}
          <div className="bg-white border border-gray-200 rounded-2xl p-7 sm:p-9 hover:border-[#0F6CBD] hover:shadow-lg transition">

            <div className="w-14 h-14 rounded-xl bg-blue-50 flex items-center justify-center text-[#0F6CBD] mb-6">
              <Plus size={28} />
            </div>

            <h2 className="text-xl font-bold text-[#061521]">
              Create a workspace
            </h2>

            <p className="text-gray-500 text-sm leading-6 mt-3 min-h-12">
              Start a new workspace, invite your teammates, and manage
              projects together.
            </p>

            <ul className="space-y-3 mt-6 mb-8 text-sm text-gray-600">
              <li className="flex items-center gap-2">
                <span className="text-[#0F6CBD]">✓</span>
                Create your own team workspace
              </li>
              <li className="flex items-center gap-2">
                <span className="text-[#0F6CBD]">✓</span>
                Become the workspace admin
              </li>
              <li className="flex items-center gap-2">
                <span className="text-[#0F6CBD]">✓</span>
                Invite your team members
              </li>
            </ul>

            <Link
              href="/create-workspace"
              className="w-full flex items-center justify-center gap-2 bg-[#0F6CBD] hover:bg-[#0B559A] text-white rounded-lg py-3 text-sm font-medium transition"
            >
              Create workspace
              <ArrowRight size={17} />
            </Link>
          </div>

          {/* Join Workspace */}
          <div className="bg-white border border-gray-200 rounded-2xl p-7 sm:p-9 hover:border-[#0F6CBD] hover:shadow-lg transition">

            <div className="w-14 h-14 rounded-xl bg-cyan-50 flex items-center justify-center text-cyan-600 mb-6">
              <Users size={28} />
            </div>

            <h2 className="text-xl font-bold text-[#061521]">
              Join a workspace
            </h2>

            <p className="text-gray-500 text-sm leading-6 mt-3 min-h-12">
              Have an invitation from your team? Join their workspace
              and start collaborating.
            </p>

            <ul className="space-y-3 mt-6 mb-8 text-sm text-gray-600">
              <li className="flex items-center gap-2">
                <span className="text-cyan-600">✓</span>
                Join an existing team
              </li>
              <li className="flex items-center gap-2">
                <span className="text-cyan-600">✓</span>
                Access shared projects
              </li>
              <li className="flex items-center gap-2">
                <span className="text-cyan-600">✓</span>
                Collaborate with teammates
              </li>
            </ul>

            <Link
              href="/join-workspace"
              className="w-full flex items-center justify-center gap-2 border border-gray-300 hover:border-[#0F6CBD] hover:bg-blue-50 text-[#061521] rounded-lg py-3 text-sm font-medium transition"
            >
              Join workspace
              <ArrowRight size={17} />
            </Link>
          </div>

        </div>

        <p className="text-center text-sm text-gray-400 mt-8">
          You can create or join a workspace to continue using FlowSync.
        </p>

      </div>
    </main>
  );
}
