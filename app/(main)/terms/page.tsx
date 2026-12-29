export const metadata = {
  title: "Terms | DevCommunity",
  description:
    "Read the guidelines and terms for using DevCommunity.",
};

export default function TermsPage() {
  return (
    <main className="mx-auto max-w-3xl px-3 text-sm leading-7 text-gray-300">
      <div className="space-y-8">
        {/* Header */}
        <div className="space-y-3">
          <span className="text-xs font-semibold uppercase tracking-widest text-indigo-400">
            Community guidelines
          </span>

          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Terms of <span className="text-indigo-400">Service.</span>
          </h1>

          <p className="max-w-2xl text-base leading-7 text-gray-400">
            Welcome to DevCommunity! These guidelines help keep our platform
            useful, welcoming, and enjoyable for everyone.
          </p>
        </div>

        {/* Acceptance */}
        <section className="rounded-2xl border border-slate-800 bg-[#0f1629] p-6 sm:p-8">
          <div className="mb-4 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-400">
              <svg
                aria-hidden="true"
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M9 12l2 2 4-4" />
                <circle cx="12" cy="12" r="10" />
              </svg>
            </div>

            <h2 className="text-lg font-semibold text-white">
              Using DevCommunity
            </h2>
          </div>

          <p className="text-gray-400">
            By creating an account or using DevCommunity, you agree to follow
            these terms and help maintain a positive environment for the
            developer community.
          </p>
        </section>

        {/* Community conduct */}
        <section className="rounded-2xl border border-slate-800 bg-[#0f1629] p-6 sm:p-8">
          <div className="mb-4 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-400">
              <svg
                aria-hidden="true"
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="10" cy="7" r="4" />
                <path d="M20 8v6" />
                <path d="M23 11h-6" />
              </svg>
            </div>

            <h2 className="text-lg font-semibold text-white">
              Community guidelines
            </h2>
          </div>

          <p className="mb-4 text-gray-400">
            DevCommunity is built around learning, collaboration, and mutual
            respect. We encourage everyone to:
          </p>

          <ul className="space-y-3 text-gray-400">
            {[
              "Treat other members with respect and kindness.",
              "Share meaningful content and contribute constructively.",
              "Respect different opinions, experiences, and skill levels.",
              "Keep discussions relevant and helpful.",
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="mt-1 text-indigo-400">✓</span>
                {item}
              </li>
            ))}
          </ul>
        </section>

        {/* Prohibited content */}
        <section className="rounded-2xl border border-slate-800 bg-[#0f1629] p-6 sm:p-8">
          <div className="mb-4 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-400">
              <svg
                aria-hidden="true"
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="12" r="10" />
                <path d="m15 9-6 6" />
                <path d="m9 9 6 6" />
              </svg>
            </div>

            <h2 className="text-lg font-semibold text-white">
              Content and behavior
            </h2>
          </div>

          <p className="mb-4 text-gray-400">
            To keep the platform safe and valuable, please avoid:
          </p>

          <ul className="space-y-3 text-gray-400">
            {[
              "Spam, misleading posts, or unwanted promotions.",
              "Harassment, hate speech, or abusive behavior.",
              "Illegal content or material that violates others' rights.",
              "Content that disrupts the experience of other members.",
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="mt-1 text-indigo-400">•</span>
                {item}
              </li>
            ))}
          </ul>
        </section>

        {/* User responsibility */}
        <section className="rounded-2xl border border-slate-800 bg-[#0f1629] p-6 sm:p-8">
          <div className="mb-4 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-400">
              <svg
                aria-hidden="true"
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 3 3 7v5c0 5 4 8 9 9 5-1 9-4 9-9V7l-9-4Z" />
                <path d="m9 12 2 2 4-4" />
              </svg>
            </div>

            <h2 className="text-lg font-semibold text-white">
              Your contributions
            </h2>
          </div>

          <p className="text-gray-400">
            You&apos;re responsible for the content you publish and the way you
            interact with others. Please make sure your contributions are
            appropriate and that you have the right to share them.
          </p>
        </section>

        {/* Moderation */}
        <section className="rounded-2xl border border-slate-800 bg-[#0f1629] p-6 sm:p-8">
          <div className="mb-4 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-400">
              <svg
                aria-hidden="true"
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" />
                <path d="m9 12 2 2 4-4" />
              </svg>
            </div>

            <h2 className="text-lg font-semibold text-white">
              Keeping the community healthy
            </h2>
          </div>

          <p className="text-gray-400">
            We may review and remove content that goes against these
            guidelines or negatively affects the community. Repeated or
            serious violations may result in restrictions on platform access.
          </p>
        </section>

        {/* Changes */}
        <section className="rounded-2xl border border-slate-800 bg-[#0f1629] p-6 sm:p-8">
          <div className="mb-4 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-400">
              <svg
                aria-hidden="true"
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M3 12a9 9 0 0 1 15.4-6.4L21 8" />
                <path d="M21 3v5h-5" />
                <path d="M21 12a9 9 0 0 1-15.4 6.4L3 16" />
                <path d="M3 21v-5h5" />
              </svg>
            </div>

            <h2 className="text-lg font-semibold text-white">
              Updates to these terms
            </h2>
          </div>

          <p className="text-gray-400">
            These guidelines may be updated as DevCommunity grows. Continued
            use of the platform after updates means you agree to the revised
            terms.
          </p>
        </section>
        
      </div>
    </main>
  );
}