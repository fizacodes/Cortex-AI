
import { notFound } from "next/navigation";

import prisma from "@/lib/prisma";
import { getWorkspaceAccess } from "@/lib/getWorkspaceAccess";

import ProfileView from "./ProfileView";

type ProfilePageProps = {
  params: Promise<{
    workspaceId: string;
  }>;
};

export default async function ProfilePage({
  params,
}: ProfilePageProps) {
  const { workspaceId } = await params;

  // 1. Verify workspace access
  const access = await getWorkspaceAccess(workspaceId);

  if (!access) {
    notFound();
  }

  // 2. Fetch user profile
  const profile = await prisma.user.findUnique({
    where: {
      id: access.userId,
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
      },
    },
  });

  if (!profile) {
    notFound();
  }

  // 3. Render profile
  return <ProfileView profile={profile} workspaceId={workspaceId} />;
}
