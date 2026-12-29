"use client";

import { useEffect } from "react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("DevCommunity Global Error:", error);
  }, [error]);

  return (
    <html lang="en">
      <body className="min-h-screen bg-[#080d1a] font-sans text-white antialiased">
        <main className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 py-16 text-center">
          {/* Background glow */}
          <div className="pointer-events-none absolute left-1/2 top-1/2 h-[400px] w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-red-500/10 blur-[120px]" />

          <div className="mx-auto flex max-w-lg flex-col items-center">

            {/* Error icon */}
            <div className="relative mb-8">
              <div className="absolute inset-0 rounded-full bg-red-500/20 blur-3xl" />

              <div className="relative flex h-36 w-36 items-center justify-center rounded-full border border-red-400/20 bg-[#14172a] shadow-2xl shadow-red-500/10 sm:h-40 sm:w-40">
                <svg
                  aria-hidden="true"
                  className="h-20 w-20 text-red-400 sm:h-24 sm:w-24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 9v4" />
                  <path d="M12 17h.01" />
                  <path d="M10.3 3.9 1.8 18.5a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z" />
                </svg>
              </div>
            </div>

            {/* Message */}
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 rounded-full border border-red-400/20 bg-red-500/10 px-3 py-1 text-xs font-semibold text-red-300">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-red-400" />
                CRITICAL ERROR
              </div>

              <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
                Something unexpected happened.
              </h1>

              <p className="mx-auto max-w-sm text-sm leading-6 text-slate-400 sm:text-base">
                DevCommunity encountered a critical problem while loading.
                Please try again or refresh your experience.
              </p>
            </div>

            {/* Development error details */}
            {process.env.NODE_ENV === "development" && (
              <div className="mt-6 w-full rounded-xl border border-red-400/20 bg-red-500/5 p-4 text-left">
                <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-red-300">
                  Development Error Details
                </p>

                <pre className="max-h-40 overflow-auto whitespace-pre-wrap break-words text-xs leading-5 text-slate-400">
                  {error.message}
                </pre>

                {error.digest && (
                  <p className="mt-3 text-xs text-slate-500">
                    Error ID: {error.digest}
                  </p>
                )}
              </div>
            )}

            {/* Actions */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <button
                onClick={reset}
                className="group inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-600/20 transition-all hover:-translate-y-0.5 hover:bg-indigo-500"
              >
                <svg
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform duration-300 group-hover:rotate-180"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M20 7v5h-5" />
                  <path d="M4 17v-5h5" />
                  <path d="M5.6 9a7 7 0 0 1 11.6-2L20 12" />
                  <path d="M4 12l2.8 5a7 7 0 0 0 11.6-2" />
                </svg>
                Try again
              </button>

              <button
                onClick={() => window.location.reload()}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-900/60 px-6 py-3 text-sm font-semibold text-slate-300 transition-colors hover:border-indigo-400/40 hover:bg-slate-800 hover:text-white"
              >
                Refresh page
              </button>
            </div>

            <p className="mt-12 text-xs text-slate-600">
              DevCommunity · Connect. Share. Grow.
            </p>
          </div>
        </main>
      </body>
    </html>
  );
}