
"use client";

import {
  Send,
  Loader2,
  MessageSquare,
  UserRound,
  ArrowLeft,
  MessagesSquare,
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
    <div className="flex h-full min-h-0 w-full min-w-0 flex-1 flex-col overflow-hidden border-r border-slate-200 bg-white">

      {/* Back Navigation */}
      <div className="shrink-0 px-5 py-4">
        <Link
          href={`/workspace/${workspaceId}`}
          className="group inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-[#174B80]"
        >
          <ArrowLeft
            size={16}
            className="transition-transform group-hover:-translate-x-1"
          />
          Back to Dashboard
        </Link>
      </div>

      {/* Header */}
      <header className="shrink-0 border-b border-slate-200 px-5 pb-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EAF2FC] text-[#174B80]">
            <MessagesSquare size={20} />
          </div>

          <div className="min-w-0">
            <h2 className="text-base font-bold text-slate-900">
              Task Assistant
            </h2>

            <p className="mt-0.5 text-xs text-slate-500">
              Refine your project task plan
            </p>
          </div>
        </div>
      </header>

      {/* Messages */}
      <div className="min-h-0 min-w-0 flex-1 overflow-x-hidden overflow-y-auto overscroll-contain bg-[#F8FAFD] px-4 py-5">

        {messages.length === 0 ? (
          <div className="flex h-full min-h-48 flex-col items-center justify-center px-4 text-center">
            <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-[#EAF2FC] text-[#174B80]">
              <MessageSquare size={22} />
            </div>

            <h3 className="text-sm font-semibold text-slate-800">
              Start a conversation
            </h3>

            <p className="mt-1.5 max-w-[220px] text-xs leading-5 text-slate-500">
              Ask for changes to your generated task plan.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex min-w-0 items-start gap-2 ${
                  message.role === "user"
                    ? "justify-end"
                    : "justify-start"
                }`}
              >
                {message.role === "assistant" && (
                  <div className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#EAF2FC] text-[#174B80]">
                    <MessageSquare size={14} />
                  </div>
                )}

                <div
                  className={`max-w-[85%] min-w-0 rounded-xl px-3.5 py-2.5 text-[13px] leading-5 ${
                    message.role === "user"
                      ? "rounded-br-sm bg-gradient-to-br from-[#2463A6] to-[#174B80] text-white"
                      : "rounded-bl-sm border border-slate-200 bg-white text-slate-700"
                  }`}
                >
                  <p className="whitespace-pre-wrap break-words">
                    {message.content}
                  </p>
                </div>

                {message.role === "user" && (
                  <div className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#EAF2FC] text-[#174B80]">
                    <UserRound size={14} />
                  </div>
                )}
              </div>
            ))}

            {isRevising && (
              <div className="flex items-center gap-2 pl-9 text-xs text-slate-500">
                <Loader2
                  size={14}
                  className="animate-spin text-[#2463A6]"
                />
                Updating task recommendations...
              </div>
            )}
          </div>
        )}
      </div>

      {/* Message Input */}
      <footer className="shrink-0 border-t border-slate-200 bg-white p-4">
        <div className="rounded-xl border border-slate-300 bg-white transition focus-within:border-[#2463A6] focus-within:ring-2 focus-within:ring-[#2463A6]/10">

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
                ? "Add, edit or reassign tasks..."
                : "Generate a task plan to start chatting..."
            }
            rows={3}
            className="max-h-32 min-h-[68px] w-full resize-none rounded-t-xl bg-transparent px-3 py-3 text-sm leading-5 text-slate-900 outline-none placeholder:text-slate-400 disabled:cursor-not-allowed disabled:opacity-60"
          />

          <div className="flex items-center justify-between border-t border-slate-100 px-2 py-2">
            <span className="px-1 text-[10px] text-slate-400">
              Shift + Enter for new line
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
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gradient-to-r from-[#2463A6] to-[#174B80] text-white transition hover:brightness-110 active:scale-95 disabled:cursor-not-allowed disabled:opacity-40"
            >
              {isRevising ? (
                <Loader2 size={16} className="animate-spin" />
              ) : (
                <Send size={15} />
              )}
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
