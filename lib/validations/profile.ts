import { z } from "zod";

export const profileSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters"),

  jobTitle: z.string().trim().min(2, "Job title is required"),

  bio: z.string().trim().max(300, "Bio cannot exceed 300 characters"),

  yearsOfExperience: z
    .number()
    .int()
    .min(0, "Experience cannot be negative")
    .max(50, "Invalid experience"),

  linkedinUrl: z
    .string()
    .trim()
    .url("Enter a valid LinkedIn URL")
    .or(z.literal("")),

  githubUrl: z
    .string()
    .trim()
    .url("Enter a valid GitHub URL")
    .or(z.literal("")),

  portfolioUrl: z
    .string()
    .trim()
    .url("Enter a valid portfolio URL")
    .or(z.literal("")),

  skills: z
    .array(
      z.object({
        name: z.string().trim().min(1, "Skill name is required").max(50),
        level: z.enum([
          "BEGINNER",
          "INTERMEDIATE",
          "ADVANCED",
          "EXPERT",
        ]),
      })
    )
    .max(20, "You can add up to 20 skills")
    .refine(
      (skills) =>
        new Set(skills.map((skill) => skill.name.toLowerCase())).size ===
        skills.length,
      "Duplicate skills are not allowed"
    ),
});