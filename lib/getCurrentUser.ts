
import "server-only";

import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import prisma from "@/lib/prisma";

export async function getCurrentUser() {
  // 1. Get authenticated user
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session?.user || !session.user.emailVerified) {
    return null;
  }

  // 2. Fetch profile information
  const user = await prisma.user.findUnique({
    where: {
      id: session.user.id,
    },
    select: {
      id: true,
      jobTitle: true,
      yearsOfExperience: true,

      skills: {
        select: {
          id: true,
        },
      },
    },
  });

  if (!user) {
    return null;
  }

  // 3. Check profile completion
  const isProfileComplete =
    Boolean(user.jobTitle?.trim()) &&
    user.yearsOfExperience !== null &&
    user.skills.length > 0;

  // 4. Return user information
  return {
    userId: user.id,
    isProfileComplete,
  };
}
