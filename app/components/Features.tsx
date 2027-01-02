
"use client";

import { useState } from "react";
import { Plus, Minus, ArrowUpRight } from "lucide-react";

const faqs = [
  {
    question: "What exactly is Cortex AI?",
    answer:
      "Cortex AI brings project planning, task management, team collaboration, and progress tracking into one intelligent workspace.",
  },
  {
    question: "How does AI task planning work?",
    answer:
      "Cortex AI analyzes your project requirements and generates structured tasks with priorities, descriptions, and estimated effort.",
  },
  {
    question: "How are tasks assigned to team members?",
    answer:
      "AI evaluates team skills, experience, and current workload to recommend suitable members. Administrators can review suggestions before assigning tasks.",
  },
  {
    question: "Can I manage multiple projects and teams?",
    answer:
      "Yes. Organize multiple projects, invite team members, distribute responsibilities, and monitor progress from a shared workspace.",
  },
];

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="bg-white py-14 sm:py-16 lg:py-[76px]"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">

        <div className="grid gap-9 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">

          {/* Heading */}
          <div>
            <div className="mb-5 flex items-center gap-2">
              <span className="h-[2px] w-6 bg-[#2563EB]" />
              <span className="text-[10px] font-bold tracking-[0.18em] text-[#2563EB]">
                FAQ / SUPPORT
              </span>
            </div>

            <h2 className="max-w-sm text-[38px] font-semibold leading-[1.12] tracking-[-0.05em] text-[#142D48] sm:text-[44px]">
              A few things
              <br />
              you might
              <span className="text-[#3478D4]"> wonder.</span>
            </h2>

            <p className="mt-4 max-w-[290px] text-[13px] leading-6 text-slate-500">
              Quick answers to help you understand how Cortex AI
              makes teamwork and project management easier.
            </p>

            <a
              href="#contact"
              className="mt-6 inline-flex items-center gap-2 text-[12px] font-semibold text-[#174B80] transition-colors hover:text-[#2563EB]"
            >
              Have another question?
              <ArrowUpRight size={15} />
            </a>
          </div>

          {/* Questions */}
          <div className="lg:pt-2">

            <div className="mb-3 flex items-center justify-between border-b border-slate-200 pb-3">
              <span className="text-[10px] font-bold tracking-[0.16em] text-slate-400">
                GENERAL QUESTIONS
              </span>
              <span className="text-[10px] font-medium text-slate-400">
                04 ANSWERS
              </span>
            </div>

            {faqs.map((faq, index) => {
              const isOpen = activeIndex === index;

              return (
                <div
                  key={faq.question}
                  className={`border-b transition-colors duration-300 ${
                    isOpen
                      ? "border-[#2563EB]/40"
                      : "border-slate-200"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex(isOpen ? null : index)
                    }
                    aria-expanded={isOpen}
                    className="flex w-full items-center gap-4 py-[17px] text-left"
                  >
                    <span
                      className={`text-[11px] font-semibold tabular-nums ${
                        isOpen ? "text-[#2563EB]" : "text-slate-300"
                      }`}
                    >
                      0{index + 1}
                    </span>

                    <span
                      className={`flex-1 text-[13px] font-semibold sm:text-sm ${
                        isOpen ? "text-[#174B80]" : "text-slate-700"
                      }`}
                    >
                      {faq.question}
                    </span>

                    <span
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-all ${
                        isOpen
                          ? "bg-[#174B80] text-white"
                          : "bg-[#F1F5F9] text-slate-500"
                      }`}
                    >
                      {isOpen ? (
                        <Minus size={14} />
                      ) : (
                        <Plus size={14} />
                      )}
                    </span>
                  </button>

                  <div
                    className={`grid transition-all duration-300 ease-in-out ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="max-w-xl pb-5 pl-9 text-[12px] leading-[1.8] text-slate-500 sm:text-[13px]">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}

          </div>
        </div>
      </div>
    </section>
  );
}
