"use client";

import { useEffect } from "react";
import clsx from "clsx";
import { CheckCircle2, XCircle, X } from "lucide-react";

type ToastType = "success" | "error";

type ToastProps = {
  message: string;
  type: ToastType;
  onClose: () => void;
  durationMs?: number;
};

export default function Toast({ message, type, onClose, durationMs = 3000 }: ToastProps) {
  useEffect(() => {
    const timeoutId = window.setTimeout(onClose, durationMs);
    return () => window.clearTimeout(timeoutId);
  }, [durationMs, onClose]);

  const Icon = type === "success" ? CheckCircle2 : XCircle;

  return (
    <div className="pointer-events-none fixed right-4 top-4 z-[70] w-full max-w-sm">
      <div
        className={clsx(
          "pointer-events-auto flex items-start gap-3 rounded-xl border px-4 py-3 shadow-lg",
          type === "success"
            ? "border-emerald-200 bg-emerald-50 text-emerald-800"
            : "border-red-200 bg-red-50 text-red-800",
        )}
        role="status"
        aria-live="polite"
      >
        <Icon className="mt-0.5 h-4 w-4 shrink-0" />
        <p className="flex-1 text-sm">{message}</p>
        <button
          type="button"
          onClick={onClose}
          className="rounded p-0.5 text-current/80 transition hover:bg-black/5"
          aria-label="Dismiss notification"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
