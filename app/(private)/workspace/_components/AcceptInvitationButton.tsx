
"use client";

import { useActionState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";

import {
  acceptInvitationAction,
  type AcceptInvitationState,
} from "@/app/actions/workspace/acceptInvitationAction";

type Props = {
  token: string;
};

const initialState: AcceptInvitationState = {
  success: false,
  message: "",
};

export default function AcceptInvitationButton({ token }: Props) {
  const router = useRouter();

  const [state, formAction, isPending] = useActionState(
    acceptInvitationAction,
    initialState
  );

  useEffect(() => {
    if (state.success && state.workspaceId) {
      router.replace(`/workspace/${state.workspaceId}`);
    }
  }, [state.success, state.workspaceId, router]);

  return (
    <form action={formAction} className="space-y-3">
      <input type="hidden" name="token" value={token} />

      {state.message && !state.success && (
        <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700">
          {state.message}
        </p>
      )}

      <button
        type="submit"
        disabled={isPending}
        className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isPending ? "Accepting Invitation..." : "Accept Invitation"}
        {!isPending && <ArrowRight size={17} />}
      </button>
    </form>
  );
}
