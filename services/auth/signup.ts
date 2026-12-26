
import { auth } from "@/lib/auth";
import prisma from "@/lib/prisma";
import type { ActionState } from "@/types/response";

type SignupInput = {
  name: string;
  email: string;
  password: string;
  callbackURL?: string;
};

export async function signupService(
  data: SignupInput
): Promise<ActionState> {
  try {
    // 1. Check whether the account already exists
    const existingUser = await prisma.user.findUnique({
      where: {
        email: data.email,
      },
    });

    if (existingUser) {
      return {
        success: false,
        message: "An account with this email already exists.",
        email: data.email,
        errors: {},
      };
    }

    // 2. Register user through Better Auth
    await auth.api.signUpEmail({
      body: {
        name: data.name,
        email: data.email,
        password: data.password,
        callbackURL: data.callbackURL || "/auth/onboarding",
      },
    });

    // 3. Return success
    return {
      success: true,
      message: "Account created. Please verify your email.",
      email: data.email,
      errors: {},
    };

  } catch (error) {
    console.error("Signup service error:", error);

    return {
      success: false,
      message: "Unable to create your account. Please try again.",
      email: data.email,
      errors: {},
    };
  }
}
