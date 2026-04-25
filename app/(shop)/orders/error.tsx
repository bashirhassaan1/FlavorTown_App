"use client";

export default function OrdersError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
      <p>Something went wrong while loading orders.</p>
      <button
        type="button"
        className="mt-3 rounded-lg bg-red-600 px-3 py-1.5 text-white"
        onClick={() => reset()}
      >
        Try again
      </button>
    </div>
  );
}
