
"use client";

import { useState, useTransition, useRef, useEffect } from "react";
import {
  Bot,
  Sparkles,
  FolderKanban,
  ChevronDown,
  ListChecks,
  Clock,
  UserRound,
  Users,
  CheckCircle2,
  AlertCircle,
  Loader2,
  BriefcaseBusiness,
  Send,
  MessageSquare,
  RefreshCw,
} from "lucide-react";

import { generateTasksAction } from "@/app/actions/workspace/generateTaskAction";
import { assignGeneratedTasksAction } from "@/app/actions/workspace/assignGeneratedTaskAction";
import type { SuggestedTask } from "@/types/ai";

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
        "Hello! Select a project and generate task recommendations. You can review the suggested assignments before saving them.",
    },
  ]);

  const [messageInput, setMessageInput] = useState("");
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const [isPending, startTransition] = useTransition();
  const [isAssigning, startAssignTransition] = useTransition();

  const chatEndRef = useRef<HTMLDivElement>(null);

  const selectedProject = projects.find(
    (project) => project.id === selectedProjectId
  );

  const hasUnassignedTasks = generatedTasks.some(
    (task) => !task.assigneeId
  );

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  function addMessage(role: ChatMessage["role"], content: string) {
    setMessages((previous) => [
      ...previous,
      {
        id: `${Date.now()}-${Math.random()}`,
        role,
        content,
      },
    ]);
  }

  function handleGenerateTasks() {
    if (!selectedProjectId || isPending || isAssigning) return;

    setError("");
    setSuccessMessage("");
    setGeneratedTasks([]);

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
        setSuccessMessage(result.message);

        addMessage(
          "assistant",
          `I've generated ${result.tasks.length} task recommendations for ${selectedProject?.name ?? "your project"}. Review the suggested members and assignment reasons below.`
        );
      } catch {
        const message = "Something went wrong while generating tasks.";
        setError(message);
        addMessage("assistant", message);
      }
    });
  }

  function handleProjectChange(projectId: string) {
    setSelectedProjectId(projectId);
    setGeneratedTasks([]);
    setError("");
    setSuccessMessage("");
    setMessages([
      {
        id: "welcome",
        role: "assistant",
        content:
          "Project changed. Generate new recommendations to get started.",
      },
    ]);
  }

  function handleSendMessage() {
    const message = messageInput.trim();

    if (!message || isPending || isAssigning) return;

    if (generatedTasks.length === 0) {
      setError("Generate task recommendations before requesting changes.");
      return;
    }

    addMessage("user", message);
    setMessageInput("");

    addMessage(
      "assistant",
      "Your change request has been received, but AI assignment updates are not connected yet. The current recommendations have not been changed."
    );
  }

  function handleAssignTasks() {
    if (
      !selectedProjectId ||
      generatedTasks.length === 0 ||
      hasUnassignedTasks ||
      isAssigning ||
      isPending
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
        setSuccessMessage(result.message);
        addMessage("assistant", result.message);
      } catch {
        setError("Unable to assign tasks. Please try again.");
      }
    });
  }

  function getPriorityStyle(priority: string) {
    switch (priority) {
      case "HIGH":
        return "bg-red-50 text-red-700 border-red-100";
      case "MEDIUM":
        return "bg-amber-50 text-amber-700 border-amber-100";
      case "LOW":
        return "bg-green-50 text-green-700 border-green-100";
      default:
        return "bg-slate-50 text-slate-600 border-slate-200";
    }
  }

  return (
    <div className="flex h-full min-h-0 flex-col overflow-hidden bg-slate-50">
      {/* Header */}
      <header className="shrink-0 border-b border-slate-200 bg-white px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
            <Sparkles size={21} />
          </div>

          <div>
            <h1 className="text-lg font-semibold text-slate-900">
              FlowSync AI
            </h1>
            <p className="text-xs text-slate-500">
              Intelligent project and team assistant
            </p>
          </div>
        </div>
      </header>

      {/* Project selector */}
      <div className="shrink-0 border-b border-slate-200 bg-white px-5 py-3 sm:px-8">
        <div className="mx-auto flex w-full max-w-4xl flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 text-sm font-medium text-slate-700">
            <FolderKanban size={17} className="text-blue-600" />
            Project
          </div>

          <div className="relative min-w-0 flex-1">
            <select
              value={selectedProjectId}
              onChange={(e) => handleProjectChange(e.target.value)}
              disabled={isPending || isAssigning}
              className="w-full appearance-none rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 pr-10 text-sm text-slate-800 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 disabled:opacity-60"
            >
              <option value="">Choose a project...</option>
              {projects.map((project) => (
                <option key={project.id} value={project.id}>
                  {project.name}
                </option>
              ))}
            </select>

            <ChevronDown
              size={17}
              className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
            />
          </div>

          <button
            type="button"
            onClick={handleGenerateTasks}
            disabled={!selectedProjectId || isPending || isAssigning}
            className="flex shrink-0 items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isPending ? (
              <Loader2 size={16} className="animate-spin" />
            ) : (
              <RefreshCw size={16} />
            )}
            {isPending ? "Generating..." : "Generate tasks"}
          </button>
        </div>
      </div>

      {/* Independently scrollable chat area */}
      <main className="min-h-0 flex-1 overflow-y-auto px-5 py-6 sm:px-8">
        <div className="mx-auto w-full max-w-4xl space-y-6">
          {/* Welcome / project details */}
          {!selectedProject && (
            <div className="py-12 text-center">
              <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                <Bot size={34} />
              </div>
              <h2 className="text-2xl font-semibold text-slate-900">
                Plan smarter. Work better.
              </h2>
              <p className="mx-auto mt-2 max-w-lg text-sm leading-6 text-slate-500">
                Select a project to let FlowSync AI analyze requirements,
                team expertise, proficiency and current workload.
              </p>
              {projects.length === 0 && (
                <p className="mt-5 text-sm text-slate-500">
                  No projects are available in this workspace yet.
                </p>
              )}
            </div>
          )}

          {selectedProject && (
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-semibold text-slate-900">
                  {selectedProject.name}
                </h2>
                <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700">
                  {selectedProject.status}
                </span>
              </div>

              <p className="mt-2 text-sm leading-6 text-slate-600">
                {selectedProject.description ||
                  "No project description provided."}
              </p>

              {selectedProject.requirements && (
                <div className="mt-3 border-t border-slate-100 pt-3">
                  <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Requirements
                  </p>
                  <p className="text-sm leading-6 text-slate-600">
                    {selectedProject.requirements}
                  </p>
                </div>
              )}

              <div className="mt-4 flex items-center gap-2 text-xs text-slate-500">
                <ListChecks size={15} />
                {selectedProject._count.tasks} existing tasks
              </div>
            </section>
          )}

          {/* Conversation */}
          <section className="space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex gap-3 ${
                  message.role === "user" ? "justify-end" : "justify-start"
                }`}
              >
                {message.role === "assistant" && (
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                    <Bot size={19} />
                  </div>
                )}

                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-6 ${
                    message.role === "user"
                      ? "bg-blue-600 text-white"
                      : "border border-slate-200 bg-white text-slate-700"
                  }`}
                >
                  {message.content}
                </div>

                {message.role === "user" && (
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-slate-200 text-slate-600">
                    <UserRound size={18} />
                  </div>
                )}
              </div>
            ))}
            <div ref={chatEndRef} />
          </section>

          {/* Error */}
          {error && (
            <div className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
              <AlertCircle size={18} className="mt-0.5 shrink-0" />
              {error}
            </div>
          )}

          {/* Success */}
          {successMessage && (
            <div className="flex items-start gap-3 rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-700">
              <CheckCircle2 size={18} className="mt-0.5 shrink-0" />
              {successMessage}
            </div>
          )}

          {/* Generated task recommendations */}
          {generatedTasks.length > 0 && (
            <section className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <Sparkles size={19} className="text-blue-600" />
                    <h3 className="font-semibold text-slate-900">
                      AI Task Recommendations
                    </h3>
                  </div>
                  <p className="mt-1 text-xs text-slate-500">
                    Review the suggested tasks and assignments before saving.
                  </p>
                </div>

                <span className="rounded-full bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700">
                  {generatedTasks.length} Tasks
                </span>
              </div>

              {generatedTasks.map((task, index) => (
                <article
                  key={`${task.title}-${index}`}
                  className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
                >
                  <div className="p-5">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="mb-1 text-xs font-medium text-slate-400">
                          TASK {String(index + 1).padStart(2, "0")}
                        </p>
                        <h4 className="font-semibold leading-6 text-slate-900">
                          {task.title}
                        </h4>
                      </div>

                      <span className="shrink-0 rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">
                        {task.type}
                      </span>
                    </div>

                    <p className="mt-3 text-sm leading-6 text-slate-600">
                      {task.description}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-2">
                      <span
                        className={`rounded-lg border px-2.5 py-1.5 text-xs font-medium ${getPriorityStyle(
                          task.priority
                        )}`}
                      >
                        {task.priority} Priority
                      </span>

                      <span className="flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs text-slate-600">
                        <Clock size={13} />
                        {task.estimatedHours} hours
                      </span>
                    </div>

                    <div className="mt-5 border-t border-slate-100 pt-4">
                      <div className="mb-3 flex items-center gap-2">
                        <Users size={16} className="text-blue-600" />
                        <h5 className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                          Recommended Assignment
                        </h5>
                      </div>

                      {task.assigneeId && task.assigneeName ? (
                        <div className="rounded-xl border border-blue-100 bg-blue-50/40 p-3">
                          <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-100 text-blue-700">
                              <UserRound size={19} />
                            </div>

                            <div className="min-w-0 flex-1">
                              <p className="truncate text-sm font-semibold text-slate-900">
                                {task.assigneeName}
                              </p>
                              <p className="mt-0.5 text-xs text-blue-700">
                                AI recommended member
                              </p>
                            </div>

                            <CheckCircle2
                              size={19}
                              className="shrink-0 text-blue-600"
                            />
                          </div>

                          <div className="mt-3 rounded-lg bg-white p-3">
                            <p className="mb-1 text-xs font-semibold text-slate-500">
                              Why this member?
                            </p>
                            <p className="text-sm leading-6 text-slate-600">
                              {task.assignmentReason}
                            </p>
                          </div>
                        </div>
                      ) : (
                        <div className="rounded-xl border border-amber-200 bg-amber-50 p-3">
                          <div className="flex items-center gap-2 text-amber-700">
                            <AlertCircle size={17} />
                            <p className="text-sm font-medium">
                              No suitable member identified
                            </p>
                          </div>
                          <p className="mt-2 text-xs leading-5 text-amber-700">
                            {task.assignmentReason}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </article>
              ))}

              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <div className="flex items-start gap-3">
                  <BriefcaseBusiness
                    size={19}
                    className="mt-0.5 shrink-0 text-blue-600"
                  />
                  <div>
                    <p className="text-sm font-medium text-slate-800">
                      Recommendations are awaiting approval
                    </p>
                    <p className="mt-1 text-xs leading-5 text-slate-500">
                      These are temporary AI suggestions. Nothing has been
                      saved to your project yet.
                    </p>
                  </div>
                </div>
              </div>
            </section>
          )}
        </div>
      </main>

      {/* Fixed bottom chat composer and assignment action */}
      <footer className="z-10 shrink-0 border-t border-slate-200 bg-white px-5 py-4 sm:px-8">
        <div className="mx-auto w-full max-w-4xl space-y-3">
          <div className="flex items-center gap-2">
            <MessageSquare size={16} className="text-slate-400" />
            <p className="text-xs text-slate-500">
              Ask to change task recommendations or assignments
            </p>
          </div>

          <div className="flex items-end gap-2">
            <textarea
              value={messageInput}
              onChange={(e) => setMessageInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  handleSendMessage();
                }
              }}
              placeholder="e.g. Assign the authentication tasks to Ahmed..."
              rows={2}
              disabled={!generatedTasks.length || isPending || isAssigning}
              className="max-h-28 min-h-12 flex-1 resize-y rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 disabled:cursor-not-allowed disabled:opacity-60"
            />

            <button
              type="button"
              onClick={handleSendMessage}
              disabled={
                !messageInput.trim() ||
                !generatedTasks.length ||
                isPending ||
                isAssigning
              }
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
              aria-label="Send message"
            >
              <Send size={18} />
            </button>
          </div>

          {generatedTasks.length > 0 && (
            <div className="flex flex-col gap-2 border-t border-slate-100 pt-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs text-slate-500">
                {hasUnassignedTasks
                  ? "Some tasks need an assignee before they can be saved."
                  : `${generatedTasks.length} tasks ready for approval.`}
              </p>

              <button
                type="button"
                onClick={handleAssignTasks}
                disabled={
                  isAssigning ||
                  isPending ||
                  generatedTasks.length === 0 ||
                  hasUnassignedTasks
                }
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-green-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
              >
                {isAssigning ? (
                  <>
                    <Loader2 size={17} className="animate-spin" />
                    Assigning Tasks...
                  </>
                ) : (
                  <>
                    <CheckCircle2 size={17} />
                    Assign Tasks to Members
                  </>
                )}
              </button>
            </div>
          )}
        </div>
      </footer>
    </div>
  );
}
