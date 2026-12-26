
"use server";

import { signupService } from "@/services/auth/signup";
import { signUpSchema } from "@/lib/validations/auth";
import type { ActionState } from "@/types/response";

export async function signupAction(
  prevState: ActionState,
  formData: FormData
): Promise<ActionState> {

  // 1. Extract form data
  const data = {
    name: String(formData.get("name") ?? "").trim(),
    email: String(formData.get("email") ?? "").trim(),
    password: String(formData.get("password") ?? ""),
  };

  // 2. Validate form data
  const validation = signUpSchema.safeParse(data);

  if (!validation.success) {
    const errors = Object.fromEntries(
      Object.entries(validation.error.flatten().fieldErrors)
        .filter(([, messages]) => messages && messages.length > 0)
    ) as Record<string, string[]>;

    return {
      success: false,
      message: "Please correct the errors below.",
      email: data.email,
      errors,
    };
  }

  // 3. Read and validate callback URL
  const requestedCallbackURL = String(
    formData.get("callbackURL") ?? ""
  );

  const isInvitationCallback = /^\/invite\/[a-f0-9]{64}$/i.test(
    requestedCallbackURL
  );

  const callbackURL = isInvitationCallback
    ? requestedCallbackURL
    : "/auth/onboarding";

  // 4. Call signup service
  return await signupService({
    ...validation.data,
    callbackURL,
  });
}
