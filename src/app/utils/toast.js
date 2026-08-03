"use client";

import toast from "react-hot-toast";
import { CheckCircle2, X, XCircle } from "lucide-react";

const toastBaseClass =
  "pointer-events-auto flex w-full max-w-[380px] items-start gap-3 rounded-xl border bg-white p-4 shadow-[0_12px_40px_rgba(29,41,57,0.12)]";

function ToastContent({ t, icon, iconBg, title, message, borderColor }) {
  return (
    <div
      className={`${toastBaseClass} ${borderColor} ${
        t.visible ? "animate-enter" : "animate-leave"
      }`}
    >
      <div
        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${iconBg}`}
      >
        {icon}
      </div>
      <div className="min-w-0 flex-1 pt-0.5">
        <p className="text-sm font-semibold leading-5 text-[#1D2939]">{title}</p>
        <p className="mt-1 text-sm leading-5 text-[#475467]">{message}</p>
      </div>
      <button
        type="button"
        onClick={() => toast.dismiss(t.id)}
        className="shrink-0 rounded-md p-1 text-[#98A2B3] transition-colors hover:bg-[#F2F4F7] hover:text-[#475467]"
        aria-label="Dismiss notification"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}

export function showSuccessToast(message, title = "Submitted successfully") {
  toast.custom(
    (t) => (
      <ToastContent
        t={t}
        title={title}
        message={message}
        borderColor="border-[#C7D7FE]"
        iconBg="bg-[#EEF2FF]"
        icon={<CheckCircle2 className={`h-5 w-5 text-[#2944CC]`} />}
      />
    ),
    { duration: 5000, position: "top-right" }
  );
}

export function showErrorToast(message, title = "Submission failed") {
  toast.custom(
    (t) => (
      <ToastContent
        t={t}
        title={title}
        message={message}
        borderColor="border-[#FECDCA]"
        iconBg="bg-[#FEF3F2]"
        icon={<XCircle className="h-5 w-5 text-[#D92D20]" />}
      />
    ),
    { duration: 6000, position: "top-right" }
  );
}
