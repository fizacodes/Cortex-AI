import type { Priority, TaskType } from "@/app/generated/prisma/client";

export type AiTeamMember = {
  id: string;
  name: string;
  jobTitle: string | null;
  bio: string | null;
  yearsOfExperience: number | null;

  skills: {
    id: string;
    name: string;
    level: "BEGINNER" | "INTERMEDIATE" | "ADVANCED" | "EXPERT";
  }[];

 workload: {
  totalActiveTasks: number;
  todoTasks: number;
  inProgressTasks: number;
  totalEstimatedHours: number;

  tasks: {
    id: string;
    title: string;
    status: "TODO" | "IN_PROGRESS";
    priority: "LOW" | "MEDIUM" | "HIGH";
    estimatedHours: number | null;
    projectName: string;
  }[];
};
};

export type SuggestedTask = {
  title: string;
  description: string;
  type: TaskType;
  priority: Priority;
  estimatedHours: number;

  assigneeId: string | null;
  assigneeName: string | null;
  assignmentReason: string;
};

export type TaskBreakdownResponse = {
  success: boolean;
  message: string;
  tasks: SuggestedTask[];
};