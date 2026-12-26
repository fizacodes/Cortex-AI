
"use client";

import { useState } from "react";
import { Plus, X } from "lucide-react";

import CreateTaskForm from "./createTaskForm";

type CreateTaskDialogProps = {
  workspaceId: string;
  projectId: string;
  members: {
    id: string;
    name: string;
    email: string;
    imageUrl: string | null;
    jobTitle: string | null;
    role: "ADMIN" | "MEMBER";
  }[];
};

export default function CreateTaskDialog({
  workspaceId,
  projectId,
  members,
}: CreateTaskDialogProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Open Dialog Button */}
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700"
      >
        <Plus size={18} />
        Create Task
      </button>

      {/* Dialog */}
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/30 p-4"
          onClick={() => setIsOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="create-task-title"
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl sm:p-8"
            onClick={(event) => event.stopPropagation()}
          >
            {/* Dialog Header */}
            <div className="mb-6 flex items-start justify-between">
              <div>
                <h2
                  id="create-task-title"
                  className="text-xl font-semibold text-slate-900"
                >
                  Create New Task
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  Add a task to this project and assign it to a workspace member.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close dialog"
                className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
              >
                <X size={20} />
              </button>
            </div>

            {/* Existing Task Form */}
            <CreateTaskForm
              workspaceId={workspaceId}
              projectId={projectId}
              members={members}
            />
          </div>
        </div>
      )}
    </>
  );
}
