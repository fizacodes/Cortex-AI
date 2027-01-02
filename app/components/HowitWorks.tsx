
import {
  ArrowRight,
  FolderKanban,
  BrainCircuit,
  Users,
  ChartNoAxesCombined,
} from "lucide-react";

const steps = [
  {
    number: "01",
    label: "GET ORGANIZED",
    title: "Create your workspace",
    description:
      "Bring your team together, invite members, and create a shared space for all your projects.",
    icon: FolderKanban,
    color: "#2563EB",
    bg: "#DBEAFE",
  },
  {
    number: "02",
    label: "PLAN SMARTER",
    title: "Let AI build the plan",
    description:
      "Turn project requirements into actionable tasks with AI-powered suggestions.",
    icon: BrainCircuit,
    color: "#059669",
    bg: "#D1FAE5",
  },
  {
    number: "03",
    label: "WORK TOGETHER",
    title: "Put the right people in charge",
    description:
      "Match tasks with team members based on their skills, experience, and workload.",
    icon: Users,
    color: "#D99024",
    bg: "#FEF3C7",
  },
  {
    number: "04",
    label: "MAKE PROGRESS",
    title: "Turn plans into results",
    description:
      "Track task completion, monitor project progress, and keep everyone moving forward.",
    icon: ChartNoAxesCombined,
    color: "#2563EB",
    bg: "#DBEAFE",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="relative overflow-hidden bg-[#F8FAFC] py-12 sm:py-16 lg:py-20">

      {/* Background lighting */}
      <div className="pointer-events-none absolute -left-40 top-0 h-72 w-72 rounded-full bg-blue-100/50 blur-[110px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-72 w-72 rounded-full bg-emerald-100/40 blur-[110px]" />

      <div className="relative mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">

        {/* Heading */}
        <div className="mx-auto mb-12 max-w-3xl text-center">

          <div className="mb-4 inline-flex items-center rounded-full border border-blue-100 bg-white px-4 py-2 shadow-sm">
            <span className="text-[11px] font-bold tracking-[0.15em] text-[#174B80]">
              HOW FLOWSYNC WORKS
            </span>
          </div>

          <h2 className="text-3xl font-bold leading-tight tracking-[-0.045em] text-slate-900 sm:text-4xl lg:text-[49px]">
            From the first idea
            <br className="hidden sm:block" />
            to{" "}
            <span className="bg-gradient-to-r from-[#2563EB] via-[#174B80] to-[#059669] bg-clip-text text-transparent">
              the final result.
            </span>
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-slate-500 sm:text-base">
            A connected workflow that helps your team organize
            projects, plan tasks, collaborate, and achieve more.
          </p>

        </div>

        {/* Desktop timeline */}
        <div className="relative hidden lg:block">

          {/* Connecting line */}
          <div className="absolute left-[12.5%] right-[12.5%] top-[30px] h-[2px] bg-gradient-to-r from-blue-400 via-emerald-400 to-amber-400" />

          <div className="grid grid-cols-4 gap-8">

            {steps.map((step) => {
              const Icon = step.icon;

              return (
                <div key={step.number} className="group relative">

                  {/* Timeline icon */}
                  <div
                    className="relative z-10 mb-7 flex h-[62px] w-[62px] items-center justify-center rounded-full border-[5px] border-[#F8FAFC] shadow-md transition-all duration-300 group-hover:-translate-y-1 group-hover:scale-110"
                    style={{
                      backgroundColor: step.bg,
                      color: step.color,
                    }}
                  >
                    <Icon size={24} strokeWidth={1.8} />
                  </div>

                  {/* Step number */}
                  <p
                    className="mb-2 text-xs font-bold tracking-[0.16em]"
                    style={{ color: step.color }}
                  >
                    STEP {step.number}
                  </p>

                  {/* Heading */}
                  <h3 className="max-w-[230px] text-xl font-bold leading-snug tracking-tight text-slate-900 transition-colors group-hover:text-[#174B80]">
                    {step.title}
                  </h3>

                  {/* Description */}
                  <p className="mt-2 max-w-[245px] text-sm leading-6 text-slate-500">
                    {step.description}
                  </p>

                  {/* Bottom accent */}
                  <div
                    className="mt-5 h-1 w-10 rounded-full transition-all duration-300 group-hover:w-20"
                    style={{ backgroundColor: step.color }}
                  />

                </div>
              );
            })}

          </div>
        </div>

        {/* Mobile and tablet timeline */}
        <div className="relative space-y-8 pl-2 lg:hidden">

          {/* Vertical connecting line */}
          <div className="absolute bottom-6 left-[30px] top-7 w-[2px] bg-gradient-to-b from-blue-400 via-emerald-400 to-amber-400" />

          {steps.map((step) => {
            const Icon = step.icon;

            return (
              <div key={step.number} className="relative flex gap-5">

                <div
                  className="relative z-10 flex h-[58px] w-[58px] shrink-0 items-center justify-center rounded-full border-4 border-[#F8FAFC]"
                  style={{
                    backgroundColor: step.bg,
                    color: step.color,
                  }}
                >
                  <Icon size={23} strokeWidth={1.8} />
                </div>

                <div className="pb-1 pt-1">
                  <p
                    className="mb-2 text-[10px] font-bold tracking-[0.14em]"
                    style={{ color: step.color }}
                  >
                    STEP {step.number} · {step.label}
                  </p>

                  <h3 className="text-lg font-bold text-slate-900">
                    {step.title}
                  </h3>

                  <p className="mt-2 max-w-md text-sm leading-6 text-slate-500">
                    {step.description}
                  </p>
                </div>

              </div>
            );
          })}

        </div>

        {/* Closing line */}
        <div className="mt-10 flex items-center justify-center gap-3 border-t border-slate-200 pt-6">
          <span className="text-sm font-semibold text-slate-700">
            One connected workflow.
          </span>
          <ArrowRight size={16} className="text-[#2563EB]" />
          <span className="text-sm font-semibold text-[#174B80]">
            Better results.
          </span>
        </div>

      </div>
    </section>
  );
}
