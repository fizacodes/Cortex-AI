
import "server-only";

import prisma from "@/lib/prisma";
import { getWorkspaceAccess } from "@/lib/getWorkspaceAccess";

export async function getWorkspaceMembers(workspaceId: string) {
  // Check workspace access
  const access = await getWorkspaceAccess(workspaceId);

  if (!access) {
    return null;
  }

  // Fetch workspace members
  const members = await prisma.workspaceMember.findMany({
    where: {
      workspaceId,
    },
    select: {
      user: {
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
      },
      role: true,
    },
    orderBy: {
      joinedAt: "asc",
    },
  });

  return members.map((member) => ({
    ...member.user,
    role: member.role,
  }));
}
