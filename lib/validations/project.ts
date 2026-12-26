
import { z } from "zod";

const optionalText = (maxLength: number) =>
  z
    .string()
    .trim()
    .max(maxLength)
    .transform((value) => value || undefined)
    .optional();

const optionalDate = z.preprocess(
  (value) => value === "" ? undefined : value,
  z.coerce.date().optional()
);

export const projectSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(3, "Project name must be at least 3 characters.")
      .max(100, "Project name cannot exceed 100 characters."),

    description: optionalText(1000),

    requirements: optionalText(3000),

    priority: z.enum(["LOW", "MEDIUM", "HIGH"]),

    startDate: optionalDate,

    dueDate: optionalDate,
  })
  .refine(
    (data) =>
      !data.startDate ||
      !data.dueDate ||
      data.dueDate >= data.startDate,
    {
      message: "Due date cannot be before the start date.",
      path: ["dueDate"],
    }
  );

export type ProjectInput = z.infer<typeof projectSchema>;