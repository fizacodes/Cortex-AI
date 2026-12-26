import { z } from "zod";

export const taskBreakdownSchema = z.object({
  tasks: z.array(
    z.object({
      title: z.string().min(3).max(150),
      description: z.string().min(5).max(2000),

      type: z.enum([
        "TASK",
        "BUG",
        "FEATURE",
        "IMPROVEMENT",
        "OTHER",
      ]),

      priority: z.enum(["LOW", "MEDIUM", "HIGH"]),

      estimatedHours: z.number().positive().max(1000),

      assigneeId: z.string().nullable(),
      assigneeName: z.string().nullable(),

      assignmentReason: z.string().min(5).max(1000),
    })
  ).min(1).max(20),
});