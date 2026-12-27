
"use server";

import { z } from "zod";

import { getProjectTeamData } from "@/lib/ai/getProjectTeamData";
import { reviseTaskPlan } from "@/services/workspace/reviseTaskPlan";
import { taskBreakdownSchema } from "@/lib/validations/ai";

import type { SuggestedTask } from "@/types/ai";

const reviseTaskPlanSchema = z.object({
  workspaceId: z.string().min(1),
  projectId: z.string().min(1),

  instruction: z.string().trim().min(1).max(2000),

  currentTasks: taskBreakdownSchema.shape.tasks,
});

export type ReviseTaskPlanActionState = {
  success: boolean;
  message: string;
  tasks: SuggestedTask[];
};

export async function reviseTaskPlanAction(input: {
  workspaceId: string;
  projectId: string;
  instruction: string;
  currentTasks: SuggestedTask[];
}): Promise<ReviseTaskPlanActionState> {
  try {
    // 1. Validate input
    const validation = reviseTaskPlanSchema.safeParse(input);

    if (!validation.success) {
      return {
        success: false,
        message: "Invalid revision request. Please check your message.",
        tasks: [],
      };
    }

    const {
      workspaceId,
      projectId,
      instruction,
      currentTasks,
    } = validation.data;

    // 2. Verify project access and retrieve team information.
    const teamData = await getProjectTeamData({
      workspaceId,
      projectId,
    });

    if (!teamData.success) {
      return {
        success: false,
        message: teamData.message,
        tasks: [],
      };
    }

    const { project, members } = teamData.data;

    if (members.length === 0) {
      return {
        success: false,
        message: "No workspace members are available.",
        tasks: [],
      };
    }

    if (currentTasks.length === 0) {
      return {
        success: false,
        message: "Generate a task plan before requesting revisions.",
        tasks: [],
      };
    }

    // 3. Normalize member workload information.
    const normalizedMembers = members.map((member) => ({
      ...member,
      workload: {
        ...member.workload,
        tasks: member.workload.tasks
          .filter(
            (task) =>
              (task.status === "TODO" ||
                task.status === "IN_PROGRESS") &&
              (task.priority === "LOW" ||
                task.priority === "MEDIUM" ||
                task.priority === "HIGH")
          )
          .map((task) => ({
            ...task,
            status: task.status as "TODO" | "IN_PROGRESS",
            priority: task.priority as "LOW" | "MEDIUM" | "HIGH",
          })),
      },
    }));

    // 4. Ask AI to revise the existing plan.
    const result = await reviseTaskPlan({
      project,
      members: normalizedMembers,
      currentTasks,
      instruction,
    });

    // 5. Return updated suggestions without saving.
    return {
      success: true,
      message: result.message,
      tasks: result.tasks,
    };
  } catch (error) {
    console.error("Revise Task Plan Action Error:", error);

    return {
      success: false,
      message: "Unable to revise the task plan. Please try again.",
      tasks: [],
    };
  }
}
