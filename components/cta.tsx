export default function CTA() {
  return (
    <section id="cta" className="py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="rounded-3xl bg-gray-900 px-8 py-16 text-center sm:px-16">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Ready to get started?
          </h2>
          <p className="mx-auto mt-4 max-w-md text-gray-400">
            Try any Syamantic product free for 14 days. No credit card required.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="#"
              className="rounded-full bg-white px-7 py-3 text-sm font-semibold text-gray-900 shadow-sm transition-colors hover:bg-gray-100"
            >
              Start Free Trial
            </a>
            <a
              href="#"
              className="rounded-full border border-gray-600 px-7 py-3 text-sm font-semibold text-gray-300 transition-colors hover:border-gray-400 hover:text-white"
            >
              Talk to Sales
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
