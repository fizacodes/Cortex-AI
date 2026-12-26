
"use client";

import { useActionState } from "react";
import { useSearchParams } from "next/navigation";

import { signupAction } from "@/app/actions/auth/signupAction";
import type { ActionState } from "@/types/response";

const initialState: ActionState = {
  success: false,
  message: "",
  email: "",
  errors: {},
};

export default function SignupPage() {
  const searchParams = useSearchParams();

  const callbackURL =
    searchParams.get("callbackURL") || "/auth/onboarding";

  const [state, formAction, isPending] = useActionState(
    signupAction,
    initialState
  );

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="w-full max-w-md space-y-6">

        <div>
          <h1 className="text-3xl font-bold">
            Create your account
          </h1>
          <p className="text-gray-500 mt-2">
            Sign up to get started with Cortex AI.
          </p>
        </div>

        <form action={formAction} className="space-y-5">

          {/* Preserve callback URL */}
          <input
            type="hidden"
            name="callbackURL"
            value={callbackURL}
          />

          {/* Success Message */}
          {state.success && (
            <div className="rounded-lg bg-green-50 border border-green-200 p-4">
              <p className="text-green-700 font-medium">
                Account created successfully!
              </p>
              <p className="text-green-700 text-sm mt-1">
                We've sent a verification link to {state.email}.
                Please check your inbox and verify your email to continue.
              </p>
            </div>
          )}

          {/* General Error */}
          {state.message && !state.success && (
            <p className="text-sm text-red-500">
              {state.message}
            </p>
          )}

          {/* Name */}
          <div>
            <label htmlFor="name">Full Name</label>
            <input
              id="name"
              name="name"
              type="text"
              placeholder="Enter your full name"
              required
              className="w-full border rounded-lg p-3 mt-1"
            />

            {state.errors.name?.map((error, index) => (
              <p key={index} className="text-red-500 text-sm mt-1">
                {error}
              </p>
            ))}
          </div>

          {/* Email */}
          <div>
            <label htmlFor="email">Email Address</label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="Enter your email"
              required
              className="w-full border rounded-lg p-3 mt-1"
            />

            {state.errors.email?.map((error, index) => (
              <p key={index} className="text-red-500 text-sm mt-1">
                {error}
              </p>
            ))}
          </div>

          {/* Password */}
          <div>
            <label htmlFor="password">Password</label>
            <input
              id="password"
              name="password"
              type="password"
              placeholder="Create a password"
              required
              className="w-full border rounded-lg p-3 mt-1"
            />

            {state.errors.password?.map((error, index) => (
              <p key={index} className="text-red-500 text-sm mt-1">
                {error}
              </p>
            ))}
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={isPending || state.success}
            className="w-full bg-blue-600 text-white rounded-lg p-3 disabled:opacity-50"
          >
            {isPending ? "Creating account..." : "Create Account"}
          </button>

        </form>
      </div>
    </div>
  );
}
