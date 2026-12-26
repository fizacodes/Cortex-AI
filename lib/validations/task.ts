
import { z } from "zod";

export const createTaskSchema = z.object({
  title: z
    .string()
    .trim()
    .min(1, "Task title is required")
    .max(100, "Title cannot exceed 100 characters"),

  description: z.preprocess(
    (value) =>
      typeof value === "string" && value.trim() === ""
        ? undefined
        : value,
    z.string().trim().max(1000, "Description cannot exceed 1000 characters").optional()
  ),

  type: z.enum([
    "TASK",
    "BUG",
    "FEATURE",
    "IMPROVEMENT",
    "OTHER",
  ]),

  priority: z.enum([
    "LOW",
    "MEDIUM",
    "HIGH",
  ]),

  assigneeId: z.preprocess(
    (value) =>
      typeof value === "string" && value.trim() === ""
        ? undefined
        : value,
    z.string().optional()
  ),

  dueDate: z.preprocess(
    (value) =>
      typeof value === "string" && value.trim() === ""
        ? undefined
        : value,
    z.iso.date("Invalid due date").optional()
  ),

  estimatedHours: z.preprocess(
    (value) =>
      typeof value === "string" && value.trim() === ""
        ? undefined
        : value,
    z.coerce
      .number()
      .positive("Estimated hours must be greater than zero")
      .max(10000, "Estimated hours are too large")
      .optional()
  ),
});

export type CreateTaskInput = z.infer<typeof createTaskSchema>;
