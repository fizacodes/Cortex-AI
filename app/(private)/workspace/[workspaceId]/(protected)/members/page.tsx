
import { notFound } from "next/navigation";

import { getWorkspaceMembers } from "@/services/workspace/getWorkspaceMember";
import { getWorkspaceAccess } from "@/lib/getWorkspaceAccess";

import MembersPageClient from "./MembersPageClient";

type MembersPageProps = {
  params: Promise<{
    workspaceId: string;
  }>;
};

export default async function MembersPage({
  params,
}: MembersPageProps) {
  const { workspaceId } = await params;

  const [members, access] = await Promise.all([
    getWorkspaceMembers(workspaceId),
    getWorkspaceAccess(workspaceId),
  ]);

  if (!members || !access) {
    notFound();
  }

  return (
    <MembersPageClient
      workspaceId={workspaceId}
      members={members}
      isAdmin={access.role === "ADMIN"}
    />
  );
}
