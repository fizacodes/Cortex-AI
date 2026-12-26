import "server-only";

import groq from "@/lib/ai/groq";
import { taskBreakdownPrompt } from "@/lib/ai/TaskBreakdownPrompt";
import { taskBreakdownSchema } from "@/lib/validations/ai";

import type { AiTeamMember } from "@/types/ai";

type GenerateTasksParams = {
  project: {
    id: string;
    name: string;
    description: string | null;
    requirements: string | null;
    status: string;
    priority: string;
    startDate: Date | null;
    dueDate: Date | null;
  };

  members: AiTeamMember[];
};

export async function generateTasks({
  project,
  members,
}: GenerateTasksParams) {
  const response = await groq.chat.completions.create({
    model: "openai/gpt-oss-20b",

    messages: [
      {
        role: "system",
        content: taskBreakdownPrompt,
      },
      {
        role: "user",
        content: JSON.stringify({
          project,
          members,
        }),
      },
    ],

    response_format: {
      type: "json_schema",
      json_schema: {
        name: "task_breakdown",
        strict: true,
        schema: {
          type: "object",
          properties: {
            tasks: {
              type: "array",
              items: {
                type: "object",
                properties: {
                  title: { type: "string" },
                  description: { type: "string" },
                  type: {
                    type: "string",
                    enum: [
                      "TASK",
                      "BUG",
                      "FEATURE",
                      "IMPROVEMENT",
                      "OTHER",
                    ],
                  },
                  priority: {
                    type: "string",
                    enum: ["LOW", "MEDIUM", "HIGH"],
                  },
                  estimatedHours: { type: "number" },
                  assigneeId: {
                    type: ["string", "null"],
                  },
                  assigneeName: {
                    type: ["string", "null"],
                  },
                  assignmentReason: { type: "string" },
                },
                required: [
                  "title",
                  "description",
                  "type",
                  "priority",
                  "estimatedHours",
                  "assigneeId",
                  "assigneeName",
                  "assignmentReason",
                ],
                additionalProperties: false,
              },
            },
          },
          required: ["tasks"],
          additionalProperties: false,
        },
      },
    },
  });

  const content = response.choices[0]?.message?.content;

  if (!content) {
    throw new Error("AI did not return a task breakdown.");
  }

  const parsed = JSON.parse(content);

  const validated = taskBreakdownSchema.parse(parsed);

  // Never trust AI-generated member IDs.
  const validMemberIds = new Set(
    members.map((member) => member.id)
  );

  const validatedTasks = validated.tasks.map((task) => {
    if (
      task.assigneeId &&
      !validMemberIds.has(task.assigneeId)
    ) {
      throw new Error(
        "AI returned an invalid workspace member."
      );
    }

    const assignedMember = members.find(
      (member) => member.id === task.assigneeId
    );

    return {
      ...task,
      assigneeName: assignedMember?.name ?? null,
    };
  });

  return validatedTasks;
}