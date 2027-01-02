
"use client";

import { useState, useTransition } from "react";

import {
  ClipboardList,
  FolderKanban,
  ChevronDown,
  Clock,
  UserRound,
  Users,
  CheckCircle2,
  AlertCircle,
  Loader2,
  RefreshCw,
  BriefcaseBusiness,
  ListChecks,
  CalendarCheck,
  MessageSquareText,
} from "lucide-react";

import { generateTasksAction } from "@/app/actions/workspace/generateTaskAction";
import { reviseTaskPlanAction } from "@/app/actions/workspace/reviseTaskPlanAction";
import { assignGeneratedTasksAction } from "@/app/actions/workspace/assignGeneratedTaskAction";

import type { SuggestedTask } from "@/types/ai";

import AISidebar from "./AiSidebar";

type Project = {
  id: string;
  name: string;
  description: string | null;
  requirements: string | null;
  status: string;
  priority: string;
  _count: {
    tasks: number;
  };
};

type AIChatProps = {
  projects: Project[];
  workspaceId: string;
};

type ChatMessage = {
  id: string;
  role: "assistant" | "user";
  content: string;
};

type MobileView = "chat" | "plan";

export default function AIChat({
  projects,
  workspaceId,
}: AIChatProps) {
  const [selectedProjectId, setSelectedProjectId] = useState("");
  const [generatedTasks, setGeneratedTasks] = useState<SuggestedTask[]>([]);

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "assistant",
      content:
        "Hello! Select a project and generate task recommendations. I'll analyze your project requirements, team expertise, and current workload. You can ask me to modify the recommendations before approving the final plan.",
    },
  ]);

  const [messageInput, setMessageInput] = useState("");
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [hasGeneratedPlan, setHasGeneratedPlan] = useState(false);

  const [mobileView, setMobileView] = useState<MobileView>("plan");

  const [isPending, startTransition] = useTransition();
  const [isRevising, startRevisionTransition] = useTransition();
  const [isAssigning, startAssignTransition] = useTransition();

  const selectedProject = projects.find(
    (project) => project.id === selectedProjectId
  );

  const isBusy = isPending || isRevising || isAssigning;

  const hasUnassignedTasks = generatedTasks.some(
    (task) => !task.assigneeId
  );

  function addMessage(
    role: ChatMessage["role"],
    content: string
  ) {
    setMessages((previous) => [
      ...previous,
      {
        id: `${Date.now()}-${Math.random()}`,
        role,
        content,
      },
    ]);
  }

  function handleProjectChange(projectId: string) {
    if (isBusy) return;

    setSelectedProjectId(projectId);
    setGeneratedTasks([]);
    setHasGeneratedPlan(false);
    setMessageInput("");
    setError("");
    setSuccessMessage("");

    setMessages([
      {
        id: `welcome-${Date.now()}`,
        role: "assistant",
        content: projectId
          ? "Project changed. Generate task recommendations to get started."
          : "Select a project and generate task recommendations to get started.",
      },
    ]);
  }

  function handleGenerateTasks() {
    if (!selectedProjectId || isBusy) return;

    setError("");
    setSuccessMessage("");
    setGeneratedTasks([]);
    setHasGeneratedPlan(false);

    startTransition(async () => {
      try {
        const result = await generateTasksAction({
          workspaceId,
          projectId: selectedProjectId,
        });

        if (!result.success) {
          setError(result.message);
          addMessage("assistant", result.message);
          return;
        }

        setGeneratedTasks(result.tasks);
        setHasGeneratedPlan(true);
        setSuccessMessage(result.message);

        addMessage(
          "assistant",
          `I've generated ${result.tasks.length} task recommendations for ${
            selectedProject?.name ?? "your project"
          }. Review the suggested assignments in the Task Plan panel. You can ask me to make changes before approving them.`
        );

        setMobileView("plan");
      } catch (error) {
        console.error("Generate Tasks Error:", error);

        const message =
          "Something went wrong while generating tasks.";

        setError(message);
        addMessage("assistant", message);
      }
    });
  }

  function handleSendMessage() {
    const message = messageInput.trim();

    if (!message || isBusy) return;

    if (!selectedProjectId || !hasGeneratedPlan) {
      setError(
        "Generate task recommendations before requesting changes."
      );
      return;
    }

    setError("");
    setSuccessMessage("");

    const currentTasks = generatedTasks;

    addMessage("user", message);
    setMessageInput("");

    startRevisionTransition(async () => {
      try {
        const result = await reviseTaskPlanAction({
          workspaceId,
          projectId: selectedProjectId,
          instruction: message,
          currentTasks,
        });

        if (!result.success) {
          setError(result.message);
          addMessage("assistant", result.message);
          return;
        }

        setGeneratedTasks(result.tasks);
        setSuccessMessage(result.message);

        addMessage("assistant", result.message);
      } catch (error) {
        console.error("AI Revision Error:", error);

        const errorMessage =
          "Unable to revise the task plan. Please try again.";

        setError(errorMessage);
        addMessage("assistant", errorMessage);
      }
    });
  }

  function handleAssignTasks() {
    if (
      !selectedProjectId ||
      generatedTasks.length === 0 ||
      hasUnassignedTasks ||
      isBusy
    ) {
      return;
    }

    setError("");
    setSuccessMessage("");

    startAssignTransition(async () => {
      try {
        const result = await assignGeneratedTasksAction({
          workspaceId,
          projectId: selectedProjectId,
          tasks: generatedTasks,
        });

        if (!result.success) {
          setError(result.message);
          addMessage("assistant", result.message);
          return;
        }

        setGeneratedTasks([]);
        setHasGeneratedPlan(false);

        setSuccessMessage(result.message);

        addMessage(
          "assistant",
          `${result.message} Your approved task assignments have been saved.`
        );
      } catch (error) {
        console.error("Assign Tasks Error:", error);

        const errorMessage =
          "Unable to assign tasks. Please try again.";

        setError(errorMessage);
        addMessage("assistant", errorMessage);
      }
    });
  }

  function getPriorityStyle(priority: string) {
    switch (priority) {
      case "HIGH":
        return "border-rose-200 bg-rose-50 text-rose-700";

      case "MEDIUM":
        return "border-amber-200 bg-amber-50 text-amber-700";

      case "LOW":
        return "border-emerald-200 bg-emerald-50 text-emerald-700";

      default:
        return "border-slate-200 bg-slate-50 text-slate-600";
    }
  }

  return (
    // IMPORTANT: Use parent height, not 100dvh.
    <div className="relative flex h-full min-h-0 w-full min-w-0 flex-col overflow-hidden bg-[#F4F7FB] text-slate-900">

      {/* Mobile Navigation */}
      <div className="shrink-0 border-b border-slate-200 bg-white px-3 py-2.5 xl:hidden">
        <div className="grid grid-cols-2 gap-2 rounded-xl bg-slate-100 p-1">

          <button
            type="button"
            onClick={() => setMobileView("chat")}
            className={`flex min-h-10 items-center justify-center gap-2 rounded-lg px-3 text-xs font-bold transition ${
              mobileView === "chat"
                ? "bg-white text-[#174B80] shadow-sm"
                : "text-slate-500 hover:text-slate-800"
            }`}
          >
            <MessageSquareText size={16} />
            AI Assistant
          </button>

          <button
            type="button"
            onClick={() => setMobileView("plan")}
            className={`flex min-h-10 items-center justify-center gap-2 rounded-lg px-3 text-xs font-bold transition ${
              mobileView === "plan"
                ? "bg-white text-[#174B80] shadow-sm"
                : "text-slate-500 hover:text-slate-800"
            }`}
          >
            <ListChecks size={16} />
            Task Plan

            {generatedTasks.length > 0 && (
              <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-[#EAF2FC] px-1.5 text-[10px] text-[#174B80]">
                {generatedTasks.length}
              </span>
            )}
          </button>

        </div>
      </div>

      {/* Main Layout */}
      <div className="flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden xl:flex-row">

        {/* AI Conversation Sidebar */}
        <aside
          className={`min-h-0 min-w-0 flex-col overflow-hidden bg-white ${
            mobileView === "chat" ? "flex flex-1" : "hidden"
          } xl:flex xl:h-full xl:w-[340px] xl:flex-none 2xl:w-[370px]`}
        >
          <AISidebar
            workspaceId={workspaceId}
            messages={messages}
            messageInput={messageInput}
            setMessageInput={setMessageInput}
            onSendMessage={handleSendMessage}
            hasGeneratedPlan={hasGeneratedPlan}
            isBusy={isBusy}
            isRevising={isRevising}
          />
        </aside>

        {/* Task Plan Panel */}
        <main
          className={`min-h-0 min-w-0 flex-1 flex-col overflow-hidden bg-[#F4F7FB] ${
            mobileView === "plan" ? "flex" : "hidden"
          } xl:flex`}
        >

          {/* Task Plan Header */}
          <header className="shrink-0 border-b border-slate-300 bg-white px-4 py-4 sm:px-6 sm:py-5 xl:px-7">

            <div className="flex flex-wrap items-center justify-between gap-3">

              <div className="flex min-w-0 items-center gap-2.5">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#EAF2FC] text-[#174B80]">
                  <ListChecks size={19} />
                </div>

                <div className="min-w-0">
                  <h2 className="text-lg font-bold text-slate-950">
                    Task Plan
                  </h2>

                  <p className="mt-0.5 text-xs font-medium text-slate-500">
                    Review and manage your project task recommendations.
                  </p>
                </div>
              </div>

              <span className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-[#C9D9EC] bg-[#F0F6FD] px-3 py-2 text-xs font-bold text-[#174B80]">
                <ClipboardList size={15} />
                {generatedTasks.length} Tasks
              </span>

            </div>

            {/* Project Selector */}
            <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">

              <div className="flex shrink-0 items-center gap-2 text-xs font-bold text-slate-600">
                <FolderKanban size={16} className="text-[#2463A6]" />
                Project
              </div>

              <div className="relative min-w-0 flex-1 sm:max-w-sm">
                <select
                  value={selectedProjectId}
                  onChange={(e) => handleProjectChange(e.target.value)}
                  disabled={isBusy}
                  className="h-11 w-full appearance-none rounded-xl border border-slate-300 bg-white px-3 pr-10 text-sm font-semibold text-slate-800 outline-none transition hover:border-[#9BB8D9] focus:border-[#2463A6] focus:ring-2 focus:ring-[#2463A6]/15 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <option value="">Choose a project...</option>

                  {projects.map((project) => (
                    <option key={project.id} value={project.id}>
                      {project.name}
                    </option>
                  ))}
                </select>

                <ChevronDown
                  size={16}
                  className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-500"
                />
              </div>

              <button
                type="button"
                onClick={handleGenerateTasks}
                disabled={!selectedProjectId || isBusy}
                className="flex h-11 w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#2463A6] to-[#174B80] px-5 text-xs font-bold text-white shadow-sm transition hover:brightness-110 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-40 sm:w-auto"
              >
                {isPending ? (
                  <Loader2 size={15} className="animate-spin" />
                ) : (
                  <RefreshCw size={15} />
                )}

                {isPending ? "Generating..." : "Generate Tasks"}
              </button>

            </div>

            {/* Selected Project Details */}
            {selectedProject && (
              <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-slate-100 pt-3 text-xs text-slate-600">

                <span className="font-bold text-slate-800">
                  {selectedProject.name}
                </span>

                <span className="flex items-center gap-1.5">
                  <ListChecks size={14} className="text-[#2463A6]" />
                  {selectedProject._count.tasks} existing tasks
                </span>

                <span className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 font-semibold text-slate-600">
                  {selectedProject.status.replaceAll("_", " ")}
                </span>

                <span
                  className={`rounded-md border px-2.5 py-1 font-semibold ${getPriorityStyle(
                    selectedProject.priority
                  )}`}
                >
                  {selectedProject.priority} Priority
                </span>

              </div>
            )}

            {selectedProject?.description && (
              <p className="mt-3 line-clamp-2 text-xs leading-5 text-slate-600">
                {selectedProject.description}
              </p>
            )}

          </header>

          {/* Task Recommendations - Independent Scroll */}
          <div className="min-h-0 min-w-0 flex-1 overflow-x-hidden overflow-y-auto overscroll-contain px-3 py-4 sm:px-5 sm:py-5 xl:px-7">

            <div className="mx-auto w-full max-w-4xl">

              {/* Error and Success Messages */}
              {(error || successMessage) && (
                <div className="mb-5 space-y-2">

                  {error && (
                    <div
                      role="alert"
                      className="flex items-start gap-3 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm font-medium text-rose-700"
                    >
                      <AlertCircle size={17} className="mt-0.5 shrink-0" />
                      <p className="min-w-0 break-words">{error}</p>
                    </div>
                  )}

                  {successMessage && (
                    <div
                      role="status"
                      className="flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm font-medium text-emerald-700"
                    >
                      <CheckCircle2 size={17} className="mt-0.5 shrink-0" />
                      <p className="min-w-0 break-words">{successMessage}</p>
                    </div>
                  )}

                </div>
              )}

              {/* No Project Selected */}
              {!selectedProject && (
                <div className="flex min-h-[320px] flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white px-5 py-8 text-center sm:min-h-[400px] sm:px-6">

                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#EAF2FC] text-[#174B80]">
                    <FolderKanban size={28} />
                  </div>

                  <h3 className="mt-5 text-lg font-bold text-slate-950">
                    Select a project
                  </h3>

                  <p className="mt-2 max-w-sm text-sm leading-6 text-slate-600">
                    Choose a project above to analyze its requirements, team
                    expertise and current workload.
                  </p>

                  {projects.length === 0 && (
                    <p className="mt-3 rounded-lg bg-amber-50 px-3 py-2 text-xs font-semibold text-amber-700">
                      No projects are available in this workspace.
                    </p>
                  )}

                </div>
              )}

              {/* Project Selected, No Generated Tasks */}
              {selectedProject && generatedTasks.length === 0 && (
                <div className="flex min-h-[320px] flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white px-5 py-8 text-center shadow-sm sm:min-h-[400px] sm:px-6">

                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#EAF2FC] text-[#174B80]">
                    {isPending ? (
                      <Loader2 size={27} className="animate-spin" />
                    ) : (
                      <ClipboardList size={27} />
                    )}
                  </div>

                  <h3 className="mt-5 text-lg font-bold text-slate-950">
                    {isPending
                      ? "Analyzing your project..."
                      : "Your task plan starts here"}
                  </h3>

                  <p className="mt-2 max-w-sm text-sm leading-6 text-slate-600">
                    {isPending
                      ? "Analyzing requirements, team expertise and workload."
                      : "Generate tasks to receive task recommendations and suggested member assignments."}
                  </p>

                  {!isPending && (
                    <button
                      type="button"
                      onClick={handleGenerateTasks}
                      disabled={isBusy}
                      className="mt-5 flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#2463A6] to-[#174B80] px-5 py-2.5 text-sm font-bold text-white shadow-sm transition hover:brightness-110 disabled:opacity-50"
                    >
                      <RefreshCw size={15} />
                      Generate Task Plan
                    </button>
                  )}

                </div>
              )}

              {/* Generated Task Recommendations */}
              {generatedTasks.length > 0 && (
                <div className="space-y-4">

                  <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
                    <div>
                      <h3 className="text-base font-bold text-slate-950">
                        Recommended Tasks
                      </h3>

                      <p className="mt-1 text-xs font-medium text-slate-600">
                        Review each task and its suggested team member.
                      </p>
                    </div>

                    <span className="rounded-lg bg-white px-3 py-2 text-xs font-bold text-slate-700 shadow-sm ring-1 ring-slate-200">
                      {generatedTasks.length} recommendations
                    </span>
                  </div>

                  {generatedTasks.map((task, index) => (
                    <article
                      key={`${task.title}-${index}`}
                      className="group min-w-0 overflow-hidden rounded-xl border border-slate-300 bg-white shadow-sm transition hover:border-[#9BB8D9] hover:shadow-md"
                    >
                      <div className="p-4 sm:p-5">

                        {/* Task Title */}
                        <div className="flex min-w-0 items-start justify-between gap-3">
                          <div className="min-w-0">
                            <p className="mb-2 text-[10px] font-bold uppercase tracking-wider text-[#2463A6]">
                              Task {String(index + 1).padStart(2, "0")}
                            </p>

                            <h4 className="break-words text-sm font-bold leading-6 text-slate-950 transition group-hover:text-[#174B80] sm:text-base">
                              {task.title}
                            </h4>
                          </div>

                          <span className="shrink-0 rounded-lg border border-[#C9D9EC] bg-[#F0F6FD] px-2.5 py-1.5 text-[10px] font-bold text-[#174B80]">
                            {task.type}
                          </span>
                        </div>

                        {/* Description */}
                        <p className="mt-3 break-words text-sm leading-6 text-slate-600">
                          {task.description}
                        </p>

                        {/* Priority and Estimate */}
                        <div className="mt-4 flex flex-wrap items-center gap-2">

                          <span
                            className={`rounded-lg border px-2.5 py-1.5 text-[11px] font-bold ${getPriorityStyle(
                              task.priority
                            )}`}
                          >
                            {task.priority} Priority
                          </span>

                          <span className="flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-[11px] font-semibold text-slate-600">
                            <Clock size={13} className="text-[#2463A6]" />
                            {task.estimatedHours} hours
                          </span>

                        </div>

                        {/* Assignment */}
                        <div className="mt-5 border-t border-slate-200 pt-4">

                          <div className="mb-3 flex items-center gap-2">
                            <Users size={16} className="text-[#2463A6]" />

                            <h5 className="text-[11px] font-bold uppercase tracking-wider text-slate-600">
                              Recommended Assignment
                            </h5>
                          </div>

                          {task.assigneeId && task.assigneeName ? (
                            <div className="rounded-xl border border-[#C9D9EC] bg-[#F5F9FE] p-3">

                              <div className="flex min-w-0 items-center gap-3">
                                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#C9D9EC] bg-white text-[#174B80]">
                                  <UserRound size={18} />
                                </div>

                                <div className="min-w-0 flex-1">
                                  <p className="truncate text-sm font-bold text-slate-900">
                                    {task.assigneeName}
                                  </p>

                                  <p className="mt-0.5 text-xs font-medium text-slate-500">
                                    Suggested team member
                                  </p>
                                </div>

                                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                                  <CheckCircle2 size={17} />
                                </span>
                              </div>

                              {task.assignmentReason && (
                                <div className="mt-3 rounded-lg border border-slate-200 bg-white p-3">

                                  <p className="mb-1 text-[10px] font-bold uppercase tracking-wider text-slate-500">
                                    Assignment Reason
                                  </p>

                                  <p className="break-words text-xs leading-5 text-slate-600">
                                    {task.assignmentReason}
                                  </p>

                                </div>
                              )}

                            </div>
                          ) : (
                            <div className="rounded-xl border border-amber-200 bg-amber-50 p-3">

                              <div className="flex items-center gap-2 text-amber-700">
                                <AlertCircle size={16} />

                                <p className="text-sm font-bold">
                                  No suitable member identified
                                </p>
                              </div>

                              <p className="mt-2 break-words text-xs leading-5 text-slate-600">
                                {task.assignmentReason}
                              </p>

                            </div>
                          )}

                        </div>

                      </div>
                    </article>
                  ))}

                  {/* Approval Information */}
                  <div className="rounded-xl border border-[#C9D9EC] bg-gradient-to-r from-[#EDF4FC] to-white p-4">

                    <div className="flex items-start gap-3">

                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EAF2FC] text-[#174B80]">
                        <BriefcaseBusiness size={19} />
                      </div>

                      <div className="min-w-0">
                        <p className="text-sm font-bold text-slate-900">
                          Awaiting your approval
                        </p>

                        <p className="mt-1 text-xs leading-5 text-slate-600">
                          These recommendations are temporary. Nothing has
                          been saved to your project yet. Review the
                          assignments before confirming.
                        </p>
                      </div>

                    </div>

                  </div>

                </div>
              )}

            </div>
          </div>

          {/* Approval Footer */}
          {generatedTasks.length > 0 && (
            <footer className="shrink-0 border-t border-slate-300 bg-white px-3 py-3 sm:px-5 sm:py-4 xl:px-7">

              <div className="mx-auto flex w-full max-w-4xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">

                <div className="flex items-center gap-2 text-xs font-semibold text-slate-600">

                  {hasUnassignedTasks ? (
                    <>
                      <AlertCircle
                        size={16}
                        className="shrink-0 text-amber-600"
                      />
                      Some tasks need an assignee.
                    </>
                  ) : (
                    <>
                      <CheckCircle2
                        size={16}
                        className="shrink-0 text-emerald-600"
                      />
                      {generatedTasks.length} tasks ready for approval.
                    </>
                  )}

                </div>

                <button
                  type="button"
                  onClick={handleAssignTasks}
                  disabled={
                    isBusy ||
                    generatedTasks.length === 0 ||
                    hasUnassignedTasks
                  }
                  className="flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#2463A6] to-[#174B80] px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:brightness-110 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-40 sm:w-auto sm:px-6"
                >
                  {isAssigning ? (
                    <>
                      <Loader2 size={17} className="animate-spin" />
                      Assigning Tasks...
                    </>
                  ) : (
                    <>
                      <CalendarCheck size={17} />
                      Approve and Assign Tasks
                    </>
                  )}
                </button>

              </div>

            </footer>
          )}

        </main>
      </div>
    </div>
  );
}
