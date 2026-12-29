import Link from "next/link";

export default function NotFound() {
  return (
    <main className="relative flex min-h-[75vh] items-center justify-center overflow-hidden px-6 py-16 text-center text-white">
      {/* Background glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[400px] w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-600/10 blur-[120px]" />

      <div className="mx-auto flex max-w-lg flex-col items-center">
        {/* 404 illustration */}
        <div className="relative mb-8">
          <div className="absolute inset-0 rounded-full bg-indigo-500/20 blur-3xl" />

          <span className="relative bg-gradient-to-b from-indigo-300 via-indigo-500 to-purple-600 bg-clip-text text-[120px] font-black leading-none tracking-tighter text-transparent sm:text-[160px]">
            404
          </span>

          <div className="absolute -right-4 top-2 flex h-12 w-12 items-center justify-center rounded-2xl border border-indigo-400/20 bg-[#14172a] text-2xl shadow-xl">
            ?
          </div>
        </div>

        {/* Message */}
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 rounded-full border border-indigo-400/20 bg-indigo-500/10 px-3 py-1 text-xs font-semibold text-indigo-300">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-indigo-400" />
            PAGE NOT FOUND
          </div>

          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Looks like you lost your way.
          </h1>

          <p className="mx-auto max-w-sm text-sm leading-6 text-slate-400 sm:text-base">
            The page you&apos;re looking for doesn&apos;t exist or may have been moved.
            Dont worry, there&apos;s still a whole community waiting for you.
          </p>
        </div>

        {/* Actions */}
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/"
            className="group inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-600/20 transition-all hover:-translate-y-0.5 hover:bg-indigo-500"
          >
            <svg
              aria-hidden="true"
              className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-1"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M19 12H5" />
              <path d="m12 19-7-7 7-7" />
            </svg>
            Back to home
          </Link>

          <Link
            href="/communities"
            className="inline-flex items-center justify-center rounded-xl border border-slate-700 bg-slate-900/60 px-6 py-3 text-sm font-semibold text-slate-300 transition-colors hover:border-indigo-400/40 hover:bg-slate-800 hover:text-white"
          >
            Explore communities
          </Link>
        </div>

        <p className="mt-12 text-xs text-slate-600">
          DevCommunity · Connect. Share. Grow.
        </p>
      </div>
    </main>
  );
}