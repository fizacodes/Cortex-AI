
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Sparkles,
  Zap,
} from "lucide-react";

export default function Hero() {
  return (
    <section className="relative isolate flex min-h-screen overflow-hidden bg-[#10365F] text-white">

      {/* Background decorations */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-40 -top-48 h-[500px] w-[500px] rounded-full bg-blue-400/20 blur-[120px]" />

        <div className="absolute -right-32 top-10 h-[450px] w-[450px] rounded-full bg-cyan-400/15 blur-[120px]" />

        <div className="absolute bottom-[-250px] left-1/2 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-indigo-400/10 blur-[100px]" />

        <div className="absolute inset-0 opacity-[0.035] [background-image:linear-gradient(rgba(255,255,255,0.5)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.5)_1px,transparent_1px)] [background-size:60px_60px]" />
      </div>

      {/* Hero content */}
      <div className="mx-auto flex w-full max-w-7xl flex-col items-center justify-center px-6 pb-16 pt-24 text-center sm:px-10 lg:px-12 lg:pt-20">

        {/* Announcement */}
        <div className="mb-8 inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.08] px-4 py-2.5 shadow-lg shadow-blue-950/10 backdrop-blur-md">
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-400/15 text-emerald-300">
            <Sparkles size={13} />
          </span>

          <span className="text-xs font-medium tracking-wide text-blue-50 sm:text-sm">
            Introducing smarter team management
          </span>

          <ArrowUpRight size={14} className="text-cyan-300" />
        </div>

        {/* Main heading */}
        <h1 className="max-w-5xl text-[46px] font-bold leading-[1.08] tracking-[-0.055em] sm:text-6xl md:text-7xl lg:text-[82px]">
          Bring your team.
          <br />

          <span className="bg-gradient-to-r from-[#A5D8FF] via-[#C4B5FD] to-[#6EE7D8] bg-clip-text text-transparent">
            Ideas and work
          </span>

          <br />

          Together.
        </h1>

        {/* Description */}
        <p className="mt-7 max-w-2xl text-base leading-8 text-blue-100/80 sm:text-lg">
          Manage projects, organize your team, and keep every
          task moving forward. Let AI simplify planning and
          help your team work smarter.
        </p>

        {/* CTA buttons */}
        <div className="mt-9 flex w-full flex-col items-center justify-center gap-4 sm:w-auto sm:flex-row">

          <Link
            href="/auth/signup"
            className="group flex w-full items-center justify-center gap-3 rounded-xl bg-white px-8 py-4 text-sm font-semibold text-[#174B80] shadow-xl shadow-blue-950/20 transition-all duration-200 hover:-translate-y-1 hover:bg-[#EAF5FF] sm:w-auto"
          >
            Get started for free

            <ArrowRight
              size={17}
              className="transition-transform duration-200 group-hover:translate-x-1"
            />
          </Link>

          <Link
            href="/sign-in"
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/[0.07] px-8 py-4 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-200 hover:-translate-y-1 hover:border-white/40 hover:bg-white/[0.14] sm:w-auto"
          >
            Explore your workspace

            <ArrowUpRight size={16} />
          </Link>

        </div>

        {/* Supporting text */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-xs font-medium text-blue-100/65 sm:text-sm">

          <span className="flex items-center gap-2">
            <Zap size={14} className="text-amber-300" />
            AI-powered planning
          </span>

          <span className="hidden h-1 w-1 rounded-full bg-blue-200/40 sm:block" />

          <span className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-emerald-300" />
            Connected teamwork
          </span>

          <span className="hidden h-1 w-1 rounded-full bg-blue-200/40 sm:block" />

          <span className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-violet-300" />
            Clear project progress
          </span>

        </div>

      </div>
    </section>
  );
}
