
import Link from "next/link";
import { ArrowUpRight, Workflow } from "lucide-react";

export default function Navbar() {
  return (
    <header className="absolute inset-x-0 top-0 z-50">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-10">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/20 bg-[#174B80] text-white">
            <Workflow size={23} strokeWidth={2} />
          </div>

          <span className="text-xl font-bold tracking-tight text-white">
            Cortex<span className="text-blue-200">AI</span>
          </span>
        </Link>

        {/* Navigation Links */}
        <div className="hidden items-center gap-8 md:flex">
        

          <Link
            href="/#how-it-works"
            className="text-sm font-medium text-blue-100 transition hover:text-white"
          >
            How it works
          </Link>

          <Link
            href="/#faq"
            className="text-sm font-medium text-blue-100 transition hover:text-white"
          >
            FAQ
          </Link>

          <Link
            href="/#contact"
            className="text-sm font-medium text-blue-100 transition hover:text-white"
          >
            Contact
          </Link>
        </div>

        {/* Authentication */}
        <div className="flex items-center gap-3">
          <Link
            href="/auth/signin"
            className="hidden rounded-xl px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10 sm:block"
          >
            Sign in
          </Link>

          <Link
            href="/auth/signup"
            className="group flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-bold text-[#174B80] shadow-lg shadow-blue-950/10 transition hover:-translate-y-0.5 hover:bg-blue-50"
          >
            Get started
            <ArrowUpRight
              size={16}
              className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </Link>
        </div>

      </nav>
    </header>
  );
}
