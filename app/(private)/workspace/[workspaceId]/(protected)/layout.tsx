
import { notFound, redirect } from "next/navigation";
import { getWorkspaceAccess } from "@/lib/getWorkspaceAccess";

type ProtectedLayoutProps = {
  children: React.ReactNode;
  params: Promise<{
    workspaceId: string;
  }>;
};

export default async function ProtectedLayout({
  children,
  params,
}: ProtectedLayoutProps) {
  const { workspaceId } = await params;

  // 1. Check workspace access
  const access = await getWorkspaceAccess(workspaceId);

  if (!access) {
    notFound();
  }

  // 2. Require profile completion
  if (!access.isProfileComplete) {
    redirect(
      `/workspace/${workspaceId}/profile?required=true`
    );
  }

  // 3. Allow access
  return children;
}
