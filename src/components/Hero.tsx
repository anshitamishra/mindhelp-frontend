export default function Hero() {
  return (
    <section className="bg-white rounded-2xl shadow-sm p-6 sm:p-10">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        {/* Left: headline + CTAs */}
        <div className="space-y-4">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight text-slate-900">
            Support for every mind — <span className="block">simple &amp; private</span>
          </h1>

          <p className="text-sm sm:text-base text-slate-600 max-w-xl">
            A friendly app for quick check-ins, private journaling and guided micro-exercises you can use anywhere — built for short, helpful moments.
          </p>

          <div className="flex flex-wrap gap-3 mt-4">
            <a
              href="#features"
              className="inline-flex items-center justify-center px-5 py-3 rounded-lg bg-indigo-600 text-white font-medium shadow-sm hover:shadow-md transition transform hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-300"
            >
              Get Started
            </a>

            <a
              href="#features"
              className="inline-flex items-center justify-center px-5 py-3 rounded-lg border border-gray-200 text-slate-700 bg-white hover:bg-gray-50 transition focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-100"
            >
              How it works
            </a>
          </div>
        </div>

        {/* Right: card with mood quick-select + tiny illustration */}
        <aside
          className="bg-slate-50 rounded-lg p-5 shadow-inner border border-transparent"
          aria-labelledby="today-heading"
        >
          <div className="flex items-start justify-between gap-4">
            <div>
              <div id="today-heading" className="text-xs text-slate-500">Today</div>
              <div className="mt-2 text-lg font-semibold text-slate-900">How are you feeling?</div>

              <div className="mt-4 flex gap-3">
                <MoodButton label="happy" emoji="😊" tone="bg-green-100" />
                <MoodButton label="okay" emoji="🙂" tone="bg-yellow-100" />
                <MoodButton label="sad" emoji="😟" tone="bg-red-100" />
              </div>
            </div>

            {/* small decorative illustration (scales down nicely) */}
            <div className="hidden sm:flex items-center justify-center">
              <svg width="84" height="84" viewBox="0 0 84 84" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
                <rect x="0" y="0" width="84" height="84" rx="14" fill="#EEF2FF"/>
                <path d="M28 52C34 46 44 46 50 52" stroke="#6366F1" strokeWidth="3" strokeLinecap="round"/>
                <circle cx="33" cy="36" r="3.5" fill="#374151"/>
                <circle cx="45" cy="36" r="3.5" fill="#374151"/>
              </svg>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}

/* small accessible button component (local to this file) */
function MoodButton({ label, emoji, tone }: { label: string; emoji: string; tone: string }) {
  return (
    <button
      type="button"
      aria-label={label}
      className={`inline-flex items-center justify-center px-3 py-2 rounded-lg ${tone} shadow-sm hover:scale-105 transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-200`}
    >
      <span className="text-lg">{emoji}</span>
    </button>
  );
}

