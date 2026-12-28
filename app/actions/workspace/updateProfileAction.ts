
"use server";

import prisma from "@/lib/prisma";
import { getCurrentUser } from "@/lib/getCurrentUser";
import { profileSchema } from "@/lib/validations/profile";
import { revalidatePath } from "next/cache";

export type ProfileActionState = {
  success: boolean;
  message: string;
  errors?: Record<string, string[]>;
};

export async function updateProfileAction(
  _prevState: ProfileActionState,
  formData: FormData
): Promise<ProfileActionState> {
  // 1. Authenticate user
  const currentUser = await getCurrentUser();

  if (!currentUser) {
    return {
      success: false,
      message: "You must be logged in to update your profile.",
    };
  }

  // 2. Extract form data
  const experience = formData.get("yearsOfExperience");
  const skillsValue = formData.get("skills");
  const workspaceId = formData.get("workspaceId");

  // 3. Parse skills
  let skills;

  try {
    skills = JSON.parse(
      typeof skillsValue === "string" ? skillsValue : "[]"
    );
  } catch {
    return {
      success: false,
      message: "Invalid skills data.",
    };
  }

  // 4. Prepare profile data
  const rawData = {
    name: formData.get("name"),
    jobTitle: formData.get("jobTitle"),
    bio: formData.get("bio"),
    yearsOfExperience:
      experience === "" || experience === null
        ? undefined
        : Number(experience),
    linkedinUrl: formData.get("linkedinUrl"),
    githubUrl: formData.get("githubUrl"),
    portfolioUrl: formData.get("portfolioUrl"),
    skills,
  };

  // 5. Validate data
  const validatedData = profileSchema.safeParse(rawData);

  if (!validatedData.success) {
    return {
      success: false,
      message: "Please correct the errors below.",
      errors: validatedData.error.flatten().fieldErrors,
    };
  }

  const { skills: userSkills, ...profileData } = validatedData.data;

  // 6. Update profile and skills
  try {
    await prisma.$transaction(async (tx) => {
      // Update user profile
      await tx.user.update({
        where: {
          id: currentUser.userId,
        },
        data: profileData,
      });

      // Find or create skills
      const skillRecords = await Promise.all(
        userSkills.map((skill) =>
          tx.skill.upsert({
            where: {
              name: skill.name,
            },
            update: {},
            create: {
              name: skill.name,
            },
          })
        )
      );

      const skillIds = skillRecords.map((skill) => skill.id);

      // Remove skills no longer selected
      await tx.memberSkill.deleteMany({
        where: {
          userId: currentUser.userId,
          skillId: {
            notIn: skillIds,
          },
        },
      });

      // Create new skills or update proficiency levels
      await Promise.all(
        userSkills.map((skill, index) =>
          tx.memberSkill.upsert({
            where: {
              userId_skillId: {
                userId: currentUser.userId,
                skillId: skillIds[index],
              },
            },
            update: {
              level: skill.level,
            },
            create: {
              userId: currentUser.userId,
              skillId: skillIds[index],
              level: skill.level,
            },
          })
        )
      );
    });

    revalidatePath("/", "layout");

    if (typeof workspaceId === "string" && workspaceId.trim()) {
      revalidatePath(`/workspace/${workspaceId}/profile`);
      revalidatePath(`/workspace/${workspaceId}`, "layout");
    }

    return {
      success: true,
      message: "Profile updated successfully.",
    };
  } catch (error) {
    console.error("Profile update error:", error);

    return {
      success: false,
      message: "Something went wrong while updating your profile.",
    };
  }
}
