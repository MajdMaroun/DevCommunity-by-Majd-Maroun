import Link from "next/link";

export const metadata = {
  title: "About | DevCommunity",
  description: "Learn more about DevCommunity, a place for developers to connect, share ideas, and grow together.",
};

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-3xl px-3 text-gray-300">
      <div className="space-y-8">
        {/* Header */}
        <div className="space-y-3">
          <span className="text-xs font-semibold uppercase tracking-widest text-indigo-400">
            Who we are
          </span>

          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
            About <span className="text-indigo-400">DevCommunity.</span>
          </h1>

          <p className="max-w-2xl text-base leading-7 text-gray-400">
            A place where developers connect, share ideas, discover communities,
            and grow together.
          </p>
        </div>

        {/* About */}
        <section className="rounded-2xl border border-slate-800 bg-[#0f1629] p-6 sm:p-8">
          <h2 className="mb-4 text-xl font-semibold text-white">
            Our purpose
          </h2>

          <p className="text-sm leading-7 text-gray-400">
            DevCommunity is a platform built to bring developers together.
            Whether you&apos;re exploring new technologies, sharing your knowledge,
            or looking for like-minded people, it&apos;s a space to learn,
            collaborate, and exchange ideas.
          </p>
        </section>

        {/* Creator */}
        <section className="rounded-2xl border border-slate-800 bg-[#0f1629] p-6 sm:p-8">
          <h2 className="mb-3 text-xl font-semibold text-white">
            Built by
          </h2>

          <p className="mb-5 text-sm leading-7 text-gray-400">
            DevCommunity was created by Majd Maroun as a project focused on
            building a developer-focused social platform.
          </p>

          <a
            href="https://github.com/MajdMaroun"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 rounded-lg border border-indigo-500/20 bg-indigo-500/10 px-4 py-2.5 text-sm font-medium text-indigo-300 transition-all hover:border-indigo-400/40 hover:bg-indigo-500/20"
          >
            Visit GitHub

            <svg
              aria-hidden="true"
              className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M7 17 17 7" />
              <path d="M7 7h10v10" />
            </svg>
          </a>
        </section>

      </div>
    </main>
  );
}