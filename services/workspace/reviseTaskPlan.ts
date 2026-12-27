
import "server-only";

import groq from "@/lib/ai/groq";
import { taskBreakdownSchema } from "@/lib/validations/ai";

import type {
  AiTeamMember,
  SuggestedTask,
} from "@/types/ai";

import  { z } from "zod";

const revisionSchema = taskBreakdownSchema.extend({
  message: z.string().min(1).max(2000),
});

type ReviseTaskPlanParams = {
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
  currentTasks: SuggestedTask[];
  instruction: string;
};

export async function reviseTaskPlan({
  project,
  members,
  currentTasks,
  instruction,
}: ReviseTaskPlanParams) {
  const systemPrompt = `
You are FlowSync AI, an intelligent conversational
project planning and team assignment assistant.

Your job is to modify an existing temporary task
assignment plan according to the administrator's
instructions.

You will receive:
1. Project information.
2. Workspace team members.
3. Their expertise, skills and workload.
4. The current task assignment plan.
5. The administrator's latest message.

YOUR RESPONSIBILITY:

Understand the administrator's request and return
the COMPLETE updated task plan.

REVISION RULES:

1. Preserve all existing tasks unless the administrator
   explicitly requests a change or removal.

2. If the administrator requests a new task, add it
   without unnecessarily changing existing tasks.

3. If the administrator requests task removal,
   remove the appropriate task.

4. If the administrator requests a change to a task,
   update its title, description, type, priority or
   estimated hours as requested.

5. If the administrator requests reassignment,
   select the most suitable available workspace member.

6. Consider relevant skills and proficiency levels,
   professional experience and current workload.

7. When redistributing tasks, consider the workload
   created by the complete updated plan.

8. Never invent member IDs or member names.

9. Every assigned member must belong to the supplied team.

10. If nobody is suitable, use null for assigneeId
    and assigneeName.

11. Never remove or modify unrelated tasks.

12. Never create duplicate tasks.

13. If the request is ambiguous, do not make a destructive
    assumption. Preserve the existing plan and explain
    the ambiguity in your response message.

14. Return the complete updated plan, not just the
    tasks that changed.

TASK RULES:

- Use only TASK, BUG, FEATURE, IMPROVEMENT, OTHER.
- Use only LOW, MEDIUM, HIGH priorities.
- Estimated hours must be positive and realistic.
- Each task needs a meaningful description.
- Each assigned task needs a specific assignment reason.

TEAM SKILL LEVEL ORDER:

BEGINNER < INTERMEDIATE < ADVANCED < EXPERT

IMPORTANT:

- Follow the administrator's latest instruction.
- Use the current task plan as the starting point.
- Do not invent project requirements.
- Do not invent team members.
- Do not save anything to the database.
- Return valid JSON only.
- Include a short conversational response in "message".
- Include every task in the final updated plan.
`;

  const response = await groq.chat.completions.create({
    model: "openai/gpt-oss-20b",

    messages: [
      {
        role: "system",
        content: systemPrompt,
      },
      {
        role: "user",
        content: JSON.stringify({
          project,
          members,
          currentTasks,
          instruction,
        }),
      },
    ],

    response_format: {
      type: "json_schema",
      json_schema: {
        name: "task_plan_revision",
        strict: true,
        schema: {
          type: "object",
          properties: {
            message: {
              type: "string",
            },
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
                  estimatedHours: {
                    type: "number",
                  },
                  assigneeId: {
                    type: ["string", "null"],
                  },
                  assigneeName: {
                    type: ["string", "null"],
                  },
                  assignmentReason: {
                    type: "string",
                  },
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
          required: ["message", "tasks"],
          additionalProperties: false,
        },
      },
    },
  });

  const content = response.choices[0]?.message?.content;

  if (!content) {
    throw new Error("AI did not return an updated task plan.");
  }

  const parsed = JSON.parse(content);

  const validated = revisionSchema.parse(parsed);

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

  return {
    message: validated.message,
    tasks: validatedTasks,
  };
}
