
"use client";

import {
  Bot,
  Send,
  Loader2,
  MessageSquare,
  Sparkles,
  UserRound,
  ArrowLeft,
} from "lucide-react";
import Link from "next/link";

type ChatMessage = {
  id: string;
  role: "assistant" | "user";
  content: string;
};

type AISidebarProps = {
  workspaceId: string;
  messages: ChatMessage[];
  messageInput: string;
  setMessageInput: (value: string) => void;
  onSendMessage: () => void;
  hasGeneratedPlan: boolean;
  isBusy: boolean;
  isRevising: boolean;
};

export default function AISidebar({
  workspaceId,
  messages,
  messageInput,
  setMessageInput,
  onSendMessage,
  hasGeneratedPlan,
  isBusy,
  isRevising,
}: AISidebarProps) {
  return (
    <aside className="flex h-full min-h-0 w-full flex-col overflow-hidden border-r border-slate-200 bg-white lg:w-[40%] lg:min-w-[340px] lg:max-w-[520px]">

      {/* Back to Dashboard */}
      <div className="shrink-0 px-5 pt-4">
        <Link
          href={`/workspace/${workspaceId}`}
          className="flex w-fit items-center gap-2 rounded-lg px-2 py-2 text-sm font-medium text-slate-500 transition hover:bg-slate-100 hover:text-slate-900"
        >
          <ArrowLeft size={16} />
          Back to Dashboard
        </Link>
      </div>

      {/* Sidebar Header */}
      <header className="shrink-0 border-b border-slate-200 px-5 py-5">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-blue-100 bg-blue-50 text-blue-600">
            <Sparkles size={20} />
          </div>

          <div>
            <h2 className="text-base font-semibold text-slate-900">
              AI Assistant
            </h2>
            <p className="mt-0.5 text-xs text-slate-500">
              Your intelligent project companion
            </p>
          </div>
        </div>

        <div className="mt-5 flex items-center gap-2">
          <MessageSquare size={15} className="text-slate-400" />

          <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Conversation
          </span>

          <span className="ml-auto rounded-full border border-slate-200 bg-slate-50 px-2 py-0.5 text-[10px] text-slate-600">
            {messages.length} messages
          </span>
        </div>
      </header>

      {/* Independently Scrollable Conversation */}
      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-5 [scrollbar-width:thin] [scrollbar-color:#cbd5e1_transparent]">
        <div className="space-y-5">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex items-start gap-2.5 ${
                message.role === "user"
                  ? "justify-end"
                  : "justify-start"
              }`}
            >
              {message.role === "assistant" && (
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-blue-100 bg-blue-50 text-blue-600">
                  <Bot size={17} />
                </div>
              )}

              <div
                className={`max-w-[88%] rounded-2xl px-4 py-3 text-[13px] leading-6 ${
                  message.role === "user"
                    ? "rounded-br-sm bg-blue-600 text-white"
                    : "rounded-bl-sm border border-slate-200 bg-slate-100 text-slate-700"
                }`}
              >
                <p className="whitespace-pre-wrap break-words">
                  {message.content}
                </p>
              </div>

              {message.role === "user" && (
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-100 text-blue-700">
                  <UserRound size={16} />
                </div>
              )}
            </div>
          ))}

          {isRevising && (
            <div className="flex items-center gap-2 pl-10 text-xs text-slate-500">
              <Loader2 size={15} className="animate-spin" />
              Revising your task recommendations...
            </div>
          )}
        </div>
      </div>

      {/* Fixed Message Composer */}
      <footer className="shrink-0 border-t border-slate-200 bg-white p-4">
        <div className="mb-3">
          <p className="text-xs text-slate-500">
            Ask FlowSync AI to modify your task plan.
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-slate-50 p-2 transition focus-within:border-blue-400 focus-within:ring-2 focus-within:ring-blue-100">
          <textarea
            value={messageInput}
            onChange={(e) => setMessageInput(e.target.value)}
            onKeyDown={(e) => {
              if (
                e.key === "Enter" &&
                !e.shiftKey &&
                !isBusy
              ) {
                e.preventDefault();
                onSendMessage();
              }
            }}
            disabled={!hasGeneratedPlan || isBusy}
            placeholder={
              hasGeneratedPlan
                ? "Ask AI to add, edit or reassign tasks..."
                : "Generate a task plan to start chatting..."
            }
            rows={3}
            className="max-h-32 min-h-[65px] w-full resize-none bg-transparent px-2 py-2 text-sm leading-6 text-slate-900 outline-none placeholder:text-slate-400 disabled:cursor-not-allowed"
          />

          <div className="flex items-center justify-between border-t border-slate-200 pt-2">
            <span className="px-2 text-[10px] text-slate-500">
              Enter to send · Shift + Enter for new line
            </span>

            <button
              type="button"
              onClick={onSendMessage}
              disabled={
                !messageInput.trim() ||
                !hasGeneratedPlan ||
                isBusy
              }
              aria-label="Send message"
              className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600 text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-30"
            >
              {isRevising ? (
                <Loader2 size={17} className="animate-spin" />
              ) : (
                <Send size={16} />
              )}
            </button>
          </div>
        </div>

        <p className="mt-3 text-center text-[10px] text-slate-500">
          FlowSync AI can make mistakes. Review suggestions before approval.
        </p>
      </footer>
    </aside>
  );
}
