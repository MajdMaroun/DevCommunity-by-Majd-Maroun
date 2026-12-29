// app/loading.tsx

function Skeleton({ className = "" }: { className?: string }) {
  return (
    <div
      className={`animate-pulse rounded-lg bg-gradient-to-r from-slate-800/70 via-slate-700/50 to-slate-800/70 ${className}`}
    />
  );
}

function SectionHeading({
  eyebrow,
  width = "w-40",
}: {
  eyebrow: string;
  width?: string;
}) {
  return (
    <div className="mb-4 space-y-2">
      <div className="text-xs font-semibold uppercase tracking-wider text-indigo-400">
        {eyebrow}
      </div>
      <div className={`h-5 ${width} animate-pulse rounded bg-slate-800`} />
    </div>
  );
}

function HeroSkeleton() {
  return (
    <section className="relative isolate overflow-hidden rounded-xl border border-slate-800 bg-[#0f1629]">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_76%_42%,rgba(99,102,241,0.13),transparent_48%)]" />

      <div className="grid items-center gap-6 px-5 py-7 sm:px-9 sm:py-10 lg:grid-cols-[minmax(0,1fr)_340px] lg:px-10">
        <div className="relative z-10 space-y-5">
          <div className="h-7 w-36 animate-pulse rounded-full border border-indigo-300/10 bg-indigo-400/10" />

          <div className="space-y-3">
            <Skeleton className="h-9 w-4/5 max-w-md sm:h-12" />
            <Skeleton className="h-9 w-3/5 max-w-sm bg-indigo-500/20 sm:h-12" />
          </div>

          <div className="space-y-2">
            <Skeleton className="h-3 w-full max-w-md" />
            <Skeleton className="h-3 w-4/5 max-w-sm" />
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <Skeleton className="h-11 w-44 rounded-xl bg-indigo-500/25" />
            <Skeleton className="h-11 w-36 rounded-xl border border-slate-700" />
          </div>

          <div className="flex items-center gap-3 pt-3">
            <div className="flex -space-x-2">
              {Array.from({ length: 4 }).map((_, i) => (
                <Skeleton
                  key={i}
                  className="h-8 w-8 rounded-full ring-2 ring-[#0f1629]"
                />
              ))}
            </div>
            <Skeleton className="h-3 w-48" />
          </div>
        </div>

        {/* Hero illustration placeholder */}
        <div className="relative mx-auto hidden aspect-[4/5] w-full max-w-[300px] lg:block">
          <Skeleton className="absolute inset-0 rounded-2xl" />

          <div className="absolute left-[-12%] top-[8%] w-[85%] rounded-2xl border border-white/[0.08] bg-[#14172a]/90 p-4 shadow-xl">
            <div className="flex items-center gap-3">
              <Skeleton className="h-9 w-9 rounded-xl" />
              <div className="flex-1 space-y-2">
                <Skeleton className="h-3 w-24" />
                <Skeleton className="h-2 w-16" />
              </div>
            </div>
            <Skeleton className="mt-4 h-3 w-full" />
            <Skeleton className="mt-2 h-3 w-3/4" />
            <div className="mt-4 flex gap-2">
              <Skeleton className="h-5 w-14" />
              <Skeleton className="h-5 w-14" />
            </div>
          </div>

          <div className="absolute bottom-[8%] right-[-5%] w-[85%] rounded-2xl border border-white/[0.08] bg-[#181b30] p-4 shadow-xl">
            <Skeleton className="aspect-[16/7] w-full rounded-lg" />
            <Skeleton className="mt-3 h-3 w-3/4" />
            <Skeleton className="mt-2 h-2.5 w-full" />
            <div className="mt-4 flex items-center gap-2">
              <Skeleton className="h-6 w-6 rounded-full" />
              <Skeleton className="h-2.5 w-28" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function CommunitySkeleton() {
  return (
    <div className="grid grid-cols-2 gap-3 md:grid-cols-3 2xl:grid-cols-6">
      {Array.from({ length: 6 }).map((_, i) => (
        <div
          key={i}
          className="flex min-h-[230px] flex-col rounded-xl border border-slate-800 bg-[#0f1629] p-4"
        >
          <Skeleton className="h-11 w-11 rounded-xl" />
          <Skeleton className="mt-4 h-4 w-24" />
          <Skeleton className="mt-3 h-2.5 w-full" />
          <Skeleton className="mt-2 h-2.5 w-4/5" />

          <div className="mt-4 flex gap-2">
            <Skeleton className="h-5 w-14" />
            <Skeleton className="h-5 w-14" />
          </div>

          <div className="mt-auto pt-4">
            <Skeleton className="h-3 w-20" />
            <Skeleton className="mt-3 h-8 w-full rounded-lg" />
          </div>
        </div>
      ))}
    </div>
  );
}

function ArticlesSkeleton() {
  return (
    <div className="divide-y divide-slate-800 overflow-hidden rounded-xl border border-slate-800 bg-[#0f1629]">
      {Array.from({ length: 3 }).map((_, i) => (
        <div
          key={i}
          className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:gap-4"
        >
          <Skeleton className="aspect-video w-full rounded-lg sm:h-[74px] sm:w-[132px] sm:shrink-0" />

          <div className="min-w-0 flex-1 space-y-3">
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-3 w-full" />
            <Skeleton className="h-3 w-1/3" />
          </div>

          <Skeleton className="h-9 w-full rounded-lg sm:w-24 sm:shrink-0" />
        </div>
      ))}
    </div>
  );
}

function SidebarSkeleton() {
  return (
    <aside className="space-y-4">
      {/* Profile */}
      <div className="rounded-xl border border-slate-800 bg-[#0f1629] p-5">
        <div className="flex items-center gap-3">
          <Skeleton className="h-14 w-14 rounded-full" />
          <div className="flex-1 space-y-2">
            <Skeleton className="h-4 w-28" />
            <Skeleton className="h-3 w-20" />
          </div>
        </div>

        <Skeleton className="mt-5 h-3 w-full" />
        <Skeleton className="mt-2 h-3 w-4/5" />

        <div className="mt-5 grid grid-cols-3 gap-2 border-t border-slate-800 pt-4">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="space-y-2 text-center">
              <Skeleton className="mx-auto h-5 w-8" />
              <Skeleton className="mx-auto h-2.5 w-14" />
            </div>
          ))}
        </div>

        <Skeleton className="mt-4 h-9 w-full rounded-lg" />
      </div>

      {/* My Communities */}
      <div className="rounded-xl border border-slate-800 bg-[#0f1629] p-5">
        <Skeleton className="mb-5 h-5 w-36" />

        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="mb-4 flex items-center gap-3">
            <Skeleton className="h-9 w-9 rounded-xl" />
            <div className="flex-1 space-y-2">
              <Skeleton className="h-3 w-24" />
              <Skeleton className="h-2.5 w-16" />
            </div>
          </div>
        ))}
      </div>

      {/* Trending Topics */}
      <div className="rounded-xl border border-slate-800 bg-[#0f1629] p-5">
        <Skeleton className="mb-5 h-5 w-36" />

        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="mb-4 flex items-center gap-3">
            <Skeleton className="h-6 w-6 rounded" />
            <Skeleton className="h-3 flex-1" />
            <Skeleton className="h-3 w-12" />
          </div>
        ))}
      </div>
    </aside>
  );
}

export default function Loading() {
  return (
    <div
      className="mx-auto grid w-full max-w-[1500px] min-w-0 grid-cols-1 gap-6 2xl:gap-8 xl:grid-cols-[minmax(0,1fr)_320px]"
      aria-busy="true"
      aria-label="Loading DevCommunity"
    >
      <div className="min-w-0 space-y-8">
        <HeroSkeleton />

        <section>
          <SectionHeading eyebrow="Find your corner" />
          <CommunitySkeleton />
        </section>

        <section>
          <SectionHeading
            eyebrow="Fresh from the community"
            width="w-36"
          />
          <ArticlesSkeleton />
        </section>
      </div>

      <div className="hidden xl:block">
        <SidebarSkeleton />
      </div>

      {/* Mobile loading indicator for sidebar content */}
      <div className="xl:hidden">
        <Skeleton className="h-24 w-full rounded-xl" />
      </div>
    </div>
  );
}