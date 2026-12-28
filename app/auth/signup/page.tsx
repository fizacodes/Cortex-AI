
import { Suspense } from "react";
import SignupPage from "./SignupPage";

export default function Page() {
  return (
    <Suspense
      fallback={
        <main className="flex min-h-screen items-center justify-center bg-slate-50 px-5 py-12">
          <div className="w-full max-w-md animate-pulse rounded-2xl border border-slate-200 bg-white p-9 shadow-sm">
            <div className="h-6 w-48 rounded bg-slate-200" />
            <div className="mt-3 h-4 w-64 rounded bg-slate-100" />
            <div className="mt-8 space-y-4">
              <div className="h-11 rounded-lg bg-slate-100" />
              <div className="h-11 rounded-lg bg-slate-100" />
              <div className="h-11 rounded-lg bg-slate-100" />
            </div>
          </div>
        </main>
      }
    >
      <SignupPage />
    </Suspense>
  );
}
