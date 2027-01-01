import { Suspense } from "react";
import SignInForm from "./SignupForm";

export default function SignInPage() {
  return (
    <Suspense
      fallback={
        <main className="flex min-h-screen items-center justify-center bg-slate-50">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-slate-200 border-t-[#0F6CBD]" />
        </main>
      }
    >
      <SignInForm />
    </Suspense>
  );
}