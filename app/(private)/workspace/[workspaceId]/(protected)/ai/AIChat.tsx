
"use client";

import { useState, useTransition } from "react";

import {
  Sparkles,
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
    <div className="flex h-full min-h-0 w-full flex-col overflow-hidden bg-slate-50 text-slate-900">


      {/* Main two-panel layout */}
      <div className="flex min-h-0 flex-1 overflow-hidden">

        {/* Left AI conversation sidebar */}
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

        {/* Right Task Plan panel */}
        <main className="flex min-w-0 flex-1 flex-col overflow-hidden bg-slate-50">

          {/* Task plan header */}
          <header className="shrink-0 border-b border-slate-200 bg-white px-5 py-5 sm:px-7">

            <div className="flex flex-wrap items-center justify-between gap-4">

              <div>
                <div className="flex items-center gap-2">
                  <ListChecks size={19} className="text-blue-600" />

                  <h2 className="text-lg font-semibold text-slate-900">
                    Task Plan
                  </h2>
                </div>

                <p className="mt-1 text-xs text-slate-500">
                  Review and manage AI-generated task recommendations.
                </p>
              </div>

              <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-600">
                {generatedTasks.length} Tasks
              </span>
            </div>

            {/* Compact project selector */}
            <div className="mt-5 flex flex-wrap items-center gap-3">

              <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                <FolderKanban size={15} />
                Project
              </div>

              <div className="relative min-w-0 flex-1 sm:max-w-sm">

                <select
                  value={selectedProjectId}
                  onChange={(e) => handleProjectChange(e.target.value)}
                  disabled={isBusy}
                  className="h-10 w-full appearance-none rounded-lg border border-slate-200 bg-white px-3 pr-9 text-sm text-slate-700 outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100 disabled:opacity-50"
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
                  className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
                />
              </div>

              <button
                type="button"
                onClick={handleGenerateTasks}
                disabled={!selectedProjectId || isBusy}
                className="flex h-10 shrink-0 items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 text-xs font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-40"
              >
                {isPending ? (
                  <Loader2 size={15} className="animate-spin" />
                ) : (
                  <RefreshCw size={15} />
                )}

                {isPending ? "Generating..." : "Generate tasks"}
              </button>
            </div>

            {/* Selected project details */}
            {selectedProject && (
              <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-500">
                <span className="font-medium text-slate-700">
                  {selectedProject.name}
                </span>

                <span className="flex items-center gap-1.5">
                  <ListChecks size={13} />
                  {selectedProject._count.tasks} existing tasks
                </span>

                <span className="rounded-md border border-slate-200 bg-slate-50 px-2 py-1">
                  {selectedProject.status}
                </span>
              </div>
            )}

            {selectedProject?.description && (
              <p className="mt-2 line-clamp-2 text-xs leading-5 text-slate-500">
                {selectedProject.description}
              </p>
            )}
          </header>

          {/* Task list - independently scrollable */}
          <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-5 [scrollbar-width:thin] [scrollbar-color:#cbd5e1_transparent] sm:px-7">

            <div className="mx-auto w-full max-w-4xl">

              {/* Error and success messages */}
              {(error || successMessage) && (
                <div className="mb-4 space-y-2">

                  {error && (
                    <div className="flex items-start gap-2 rounded-lg border border-rose-200 bg-rose-50 p-3 text-sm text-rose-700">
                      <AlertCircle size={16} className="mt-0.5 shrink-0" />
                      <p>{error}</p>
                    </div>
                  )}

                  {successMessage && (
                    <div className="flex items-start gap-2 rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-700">
                      <CheckCircle2 size={16} className="mt-0.5 shrink-0" />
                      <p>{successMessage}</p>
                    </div>
                  )}

                </div>
              )}

              {/* No project selected */}
              {!selectedProject && (
                <div className="flex min-h-[400px] flex-col items-center justify-center text-center">

                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-slate-200 bg-white">
                    <FolderKanban size={27} className="text-slate-400" />
                  </div>

                  <h3 className="mt-5 text-lg font-semibold text-slate-900">
                    Select a project
                  </h3>

                  <p className="mt-2 max-w-sm text-sm leading-6 text-slate-500">
                    Choose a project above to let FlowSync AI analyze its
                    requirements, team expertise and current workload.
                  </p>

                  {projects.length === 0 && (
                    <p className="mt-3 text-xs text-slate-500">
                      No projects are available in this workspace.
                    </p>
                  )}
                </div>
              )}

              {/* Project selected, no generated tasks */}
              {selectedProject && generatedTasks.length === 0 && (
                <div className="flex min-h-[400px] flex-col items-center justify-center text-center">

                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-slate-200 bg-white">
                    {isPending ? (
                      <Loader2 size={27} className="animate-spin text-blue-600" />
                    ) : (
                      <Sparkles size={27} className="text-blue-600" />
                    )}
                  </div>

                  <h3 className="mt-5 text-lg font-semibold text-slate-900">
                    {isPending
                      ? "Analyzing your project..."
                      : "Your task plan starts here"}
                  </h3>

                  <p className="mt-2 max-w-sm text-sm leading-6 text-slate-500">
                    {isPending
                      ? "Analyzing requirements, team expertise and workload."
                      : "Generate tasks to receive intelligent task recommendations and member assignments."}
                  </p>
                </div>
              )}

              {/* Generated task recommendations */}
              {generatedTasks.length > 0 && (
                <div className="space-y-4">

                  <div className="mb-5">
                    <h3 className="text-sm font-semibold text-slate-900">
                      Recommended Tasks
                    </h3>

                    <p className="mt-1 text-xs text-slate-500">
                      Review each task and its suggested team member.
                    </p>
                  </div>

                  {generatedTasks.map((task, index) => (
                    <article
                      key={`${task.title}-${index}`}
                      className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition hover:border-blue-200 sm:p-5"
                    >

                      {/* Task title */}
                      <div className="flex items-start justify-between gap-3">

                        <div className="min-w-0">
                          <p className="mb-2 text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                            Task {String(index + 1).padStart(2, "0")}
                          </p>

                          <h4 className="text-sm font-semibold leading-6 text-slate-900 sm:text-base">
                            {task.title}
                          </h4>
                        </div>

                        <span className="shrink-0 rounded-md border border-slate-200 bg-slate-50 px-2 py-1 text-[10px] font-medium text-slate-600">
                          {task.type}
                        </span>
                      </div>

                      {/* Description */}
                      <p className="mt-3 text-sm leading-6 text-slate-600">
                        {task.description}
                      </p>

                      {/* Priority and estimate */}
                      <div className="mt-4 flex flex-wrap items-center gap-2">

                        <span className={`rounded-md border px-2.5 py-1.5 text-[11px] font-medium ${getPriorityStyle(task.priority)}`}>
                          {task.priority} Priority
                        </span>

                        <span className="flex items-center gap-1.5 rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-[11px] text-slate-600">
                          <Clock size={13} />
                          {task.estimatedHours} hours
                        </span>

                      </div>

                      {/* Assignment */}
                      <div className="mt-5 border-t border-slate-100 pt-4">

                        <div className="mb-3 flex items-center gap-2">
                          <Users size={15} className="text-slate-500" />

                          <h5 className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                            Recommended assignment
                          </h5>
                        </div>

                        {task.assigneeId && task.assigneeName ? (
                          <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">

                            <div className="flex items-center gap-3">

                              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-blue-100 bg-blue-50 text-blue-700">
                                <UserRound size={17} />
                              </div>

                              <div className="min-w-0 flex-1">
                                <p className="truncate text-sm font-medium text-slate-900">
                                  {task.assigneeName}
                                </p>

                                <p className="mt-0.5 text-xs text-slate-500">
                                  AI recommended member
                                </p>
                              </div>

                              <CheckCircle2 size={17} className="shrink-0 text-emerald-600" />

                            </div>

                            {task.assignmentReason && (
                              <div className="mt-3 rounded-md bg-white p-3">
                                <p className="mb-1 text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                                  Assignment reasoning
                                </p>

                                <p className="text-xs leading-5 text-slate-600">
                                  {task.assignmentReason}
                                </p>
                              </div>
                            )}

                          </div>
                        ) : (
                          <div className="rounded-lg border border-amber-200 bg-amber-50 p-3">

                            <div className="flex items-center gap-2 text-amber-700">
                              <AlertCircle size={16} />
                              <p className="text-sm font-medium">
                                No suitable member identified
                              </p>
                            </div>

                            <p className="mt-2 text-xs leading-5 text-slate-600">
                              {task.assignmentReason}
                            </p>

                          </div>
                        )}

                      </div>
                    </article>
                  ))}

                  {/* Approval information */}
                  <div className="rounded-xl border border-blue-100 bg-blue-50/70 p-4">
                    <div className="flex items-start gap-3">
                      <BriefcaseBusiness size={19} className="mt-0.5 shrink-0 text-blue-600" />

                      <div>
                        <p className="text-sm font-medium text-slate-800">
                          Awaiting your approval
                        </p>

                        <p className="mt-1 text-xs leading-5 text-slate-600">
                          These recommendations are temporary. Nothing
                          has been saved to your project yet.
                        </p>
                      </div>
                    </div>
                  </div>

                </div>
              )}

            </div>
          </div>

          {/* Fixed approval footer */}
          {generatedTasks.length > 0 && (
            <footer className="shrink-0 border-t border-slate-200 bg-white px-5 py-4 sm:px-7">

              <div className="mx-auto flex w-full max-w-4xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">

                <div className="flex items-center gap-2 text-xs text-slate-600">
                  {hasUnassignedTasks ? (
                    <>
                      <AlertCircle size={15} className="text-amber-600" />
                      Some tasks need an assignee.
                    </>
                  ) : (
                    <>
                      <CheckCircle2 size={15} className="text-emerald-600" />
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
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-green-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-40 sm:w-auto"
                >
                  {isAssigning ? (
                    <>
                      <Loader2 size={17} className="animate-spin" />
                      Assigning Tasks...
                    </>
                  ) : (
                    <>
                      <CheckCircle2 size={17} />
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
