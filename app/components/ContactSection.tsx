
import Link from "next/link";
import {
  ArrowUpRight,
  Mail,
  FolderKanban,
} from "lucide-react";

export default function ContactFooter() {
  return (
    <footer
      id="contact"
      className="relative overflow-hidden bg-[#174B80] text-white"
    >
      {/* Background lighting */}
      <div className="pointer-events-none absolute -right-32 -top-32 h-72 w-72 rounded-full bg-blue-400/20 blur-[100px]" />
      <div className="pointer-events-none absolute -bottom-40 -left-32 h-72 w-72 rounded-full bg-emerald-400/10 blur-[100px]" />

      <div className="relative mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">

        {/* Contact area */}
        <div className="flex flex-col justify-between gap-5 border-b border-white/15 py-9 sm:flex-row sm:items-center">

          <div className="max-w-xl">
            <p className="mb-2 text-[10px] font-bold tracking-[0.16em] text-blue-200">
              LET'S CONNECT
            </p>

            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Let's make great things{" "}
              <span className="text-blue-200">happen together.</span>
            </h2>

            <p className="mt-2 text-xs leading-6 text-blue-100/75 sm:text-sm">
              Have questions about FlowSync? We'd love to hear from you.
            </p>
          </div>

          <a
            href="mailto:hello@yourdomain.com"
            className="group inline-flex w-fit shrink-0 items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-[#174B80] transition-all hover:-translate-y-0.5 hover:bg-blue-50"
          >
            <Mail size={16} />
            Get in touch
            <ArrowUpRight
              size={16}
              className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </a>

        </div>

        {/* Footer links */}
        <div className="grid grid-cols-2 gap-8 py-8 sm:grid-cols-4 sm:gap-6">

          {/* Brand */}
          <div className="col-span-2 sm:col-span-1">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white text-[#174B80]">
                <FolderKanban size={19} />
              </div>

              <span className="text-lg font-bold">
                FlowSync
              </span>
            </Link>

            <p className="mt-3 max-w-[210px] text-xs leading-6 text-blue-100/70">
              Bringing projects, people, and progress together.
            </p>
          </div>

          {/* Explore */}
          <div>
            <h3 className="mb-3 text-[11px] font-bold tracking-wider text-white">
              EXPLORE
            </h3>

            <ul className="space-y-2.5 text-xs text-blue-100/70">
              <li>
                <Link href="#features" className="transition hover:text-white">
                  Features
                </Link>
              </li>
              <li>
                <Link href="#how-it-works" className="transition hover:text-white">
                  How it works
                </Link>
              </li>
              <li>
                <Link href="/sign-up" className="transition hover:text-white">
                  Get started
                </Link>
              </li>
            </ul>
          </div>

          {/* Account */}
          <div>
            <h3 className="mb-3 text-[11px] font-bold tracking-wider text-white">
              ACCOUNT
            </h3>

            <ul className="space-y-2.5 text-xs text-blue-100/70">
              <li>
                <Link href="/sign-in" className="transition hover:text-white">
                  Sign in
                </Link>
              </li>
              <li>
                <Link href="/sign-up" className="transition hover:text-white">
                  Create account
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-3 text-[11px] font-bold tracking-wider text-white">
              CONTACT
            </h3>

            <a
              href="mailto:hello@yourdomain.com"
              className="inline-flex items-center gap-2 text-xs text-blue-100/70 transition hover:text-white"
            >
              <Mail size={14} />
              Email us
              <ArrowUpRight size={12} />
            </a>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="flex flex-col gap-2 border-t border-white/15 py-4 sm:flex-row sm:items-center sm:justify-between">

          <p className="text-[11px] text-blue-100/60">
            © {new Date().getFullYear()} FlowSync. All rights reserved.
          </p>

          <p className="text-[11px] font-medium text-blue-100/70">
            Plan better. Work smarter. Achieve more.
          </p>

        </div>

      </div>
    </footer>
  );
}
