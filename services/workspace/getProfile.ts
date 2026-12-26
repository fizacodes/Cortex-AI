
import "server-only";

import prisma from "@/lib/prisma";
import { getCurrentUser } from "@/lib/getCurrentUser";

export async function getProfile() {
  // 1. Get authenticated user
  const currentUser = await getCurrentUser();

  if (!currentUser) {
    return null;
  }

  // 2. Fetch profile information and skills
  const profile = await prisma.user.findUnique({
    where: {
      id: currentUser.userId,
    },
    select: {
      id: true,
      name: true,
      email: true,
      imageUrl: true,
      bio: true,
      jobTitle: true,
      yearsOfExperience: true,
      linkedinUrl: true,
      githubUrl: true,
      portfolioUrl: true,

      skills: {
        select: {
          id: true,
          level: true,
          skill: {
            select: {
              id: true,
              name: true,
            },
          },
        },
        orderBy: {
          skill: {
            name: "asc",
          },
        },
      },
    },
  });

  return profile;
}
