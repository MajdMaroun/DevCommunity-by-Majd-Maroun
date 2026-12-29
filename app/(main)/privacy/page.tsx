export const metadata = {
  title: "Privacy | DevCommunity",
  description:
    "Learn how DevCommunity respects your privacy and handles your information.",
};

export default function PrivacyPage() {
  return (
    <main className="mx-auto max-w-3xl px-3 text-sm leading-7 text-gray-300">
      <div className="space-y-8">
        {/* Header */}
        <div className="space-y-3">
          <span className="text-xs font-semibold uppercase tracking-widest text-indigo-400">
            Privacy & transparency
          </span>

          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Your privacy <span className="text-indigo-400">matters.</span>
          </h1>

          <p className="max-w-2xl text-base leading-7 text-gray-400">
            We believe building a great developer community starts with trust.
            Here&apos;s a little about how we handle your information.
          </p>
        </div>

        {/* Information */}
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
                <circle cx="12" cy="8" r="4" />
                <path d="M5 21v-2a7 7 0 0 1 14 0v2" />
              </svg>
            </div>

            <h2 className="text-lg font-semibold text-white">
              Information we use
            </h2>
          </div>

          <p className="text-gray-400">
            When you join DevCommunity, we use the information you provide,
            such as your name and email address, along with the content you
            choose to share. This helps us provide your account and the
            community features you enjoy.
          </p>
        </section>

        {/* Usage */}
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
                <path d="M12 3v18" />
                <path d="M5 12h14" />
                <path d="m7 7 5-4 5 4" />
                <path d="m7 17 5 4 5-4" />
              </svg>
            </div>

            <h2 className="text-lg font-semibold text-white">
              How we use your information
            </h2>
          </div>

          <p className="text-gray-400">
            Your information helps DevCommunity function smoothly, allowing
            you to connect with other developers, participate in communities,
            and share your ideas. We don&apos;t sell your personal information.
          </p>
        </section>

        {/* Privacy */}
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
              Your privacy
            </h2>
          </div>

          <p className="text-gray-400">
            We respect the trust you place in us. Your information is used
            to support your experience on the platform, and we aim to handle
            it responsibly and transparently.
          </p>
        </section>

        {/* Data requests */}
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
                <path d="M12 20h9" />
                <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4Z" />
              </svg>
            </div>

            <h2 className="text-lg font-semibold text-white">
              Questions or data requests?
            </h2>
          </div>

          <p className="mb-5 text-gray-400">
            Have a question about your information or want to request its
            deletion? We&apos;d be happy to hear from you. Reach out through our
            GitHub profile.
          </p>

          <a
            href="https://github.com/MajdMaroun"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 rounded-lg border border-indigo-500/20 bg-indigo-500/10 px-4 py-2.5 text-sm font-medium text-indigo-300 transition-all hover:border-indigo-400/40 hover:bg-indigo-500/20"
          >
            Contact us on GitHub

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