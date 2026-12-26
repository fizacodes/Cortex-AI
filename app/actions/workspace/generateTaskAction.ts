
"use server";

import { z } from "zod";

import { getProjectTeamData } from "@/lib/ai/getProjectTeamData";
import { generateTasks } from "@/services/workspace/generateTask";

const generateTasksSchema = z.object({
  workspaceId: z.string().min(1, "Workspace ID is required."),
  projectId: z.string().min(1, "Project ID is required."),
});

export type GenerateTasksActionState = {
  success: boolean;
  message: string;
  tasks: Awaited<ReturnType<typeof generateTasks>> | [];
};

export async function generateTasksAction(
  input: {
    workspaceId: string;
    projectId: string;
  }
): Promise<GenerateTasksActionState> {
  try {
    // 1. Validate input
    const validation = generateTasksSchema.safeParse(input);

    if (!validation.success) {
      return {
        success: false,
        message: "Invalid project information.",
        tasks: [],
      };
    }

    const { workspaceId, projectId } = validation.data;

    // 2. Fetch project, team members, skills and workload
    // This service also verifies workspace access and admin role.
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

    // 3. Validate project information
    if (!project.description && !project.requirements) {
      return {
        success: false,
        message: "Add project description or requirements before generating tasks.",
        tasks: [],
      };
    }

    if (members.length === 0) {
      return {
        success: false,
        message: "No workspace members are available for task assignment.",
        tasks: [],
      };
    }

    // 4. Generate tasks and member recommendations
    const tasks = await generateTasks({
      project,
      members: members.map((member) => ({
        ...member,
        workload: {
          ...member.workload,
          tasks: member.workload.tasks
            .filter(
              (task) =>
                (task.status === "TODO" || task.status === "IN_PROGRESS") &&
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
      })),
    });

    if (tasks.length === 0) {
      return {
        success: false,
        message: "AI could not generate any tasks. Please try again.",
        tasks: [],
      };
    }

    // 5. Return suggestions without saving anything
    return {
      success: true,
      message: "Tasks and member recommendations generated successfully.",
      tasks,
    };
  } catch (error) {
    console.error("Generate Tasks Action Error:", error);

    return {
      success: false,
      message: "Unable to generate task recommendations. Please try again.",
      tasks: [],
    };
  }
}
