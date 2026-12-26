
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { AlertCircle, X } from "lucide-react";

export default function ProfileRequiredToast() {
  const router = useRouter();
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);

      // Remove the query parameter
      router.replace(window.location.pathname);
    }, 4000);

    return () => clearTimeout(timer);
  }, [router]);

  if (!visible) return null;

  return (
    <div className="fixed right-6 top-6 z-50 w-[360px] rounded-xl border border-amber-200 bg-white p-4 shadow-xl">
      <div className="flex items-start gap-3">
        <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-500" />

        <div className="flex-1">
          <h3 className="text-sm font-semibold text-slate-900">
            Complete your profile
          </h3>

          <p className="mt-1 text-sm text-slate-600">
            Please complete your profile to access workspace
            features and collaborate with your team.
          </p>
        </div>

        <button
          onClick={() => setVisible(false)}
          className="text-slate-400 transition hover:text-slate-700"
          aria-label="Close notification"
        >
          <X size={18} />
        </button>
      </div>
    </div>
  );
}
