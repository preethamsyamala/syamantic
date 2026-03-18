export default function Hero() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-28 text-center">
      <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-blue-600">
        A family of products
      </p>
      <h1 className="mx-auto max-w-3xl text-5xl font-extrabold leading-tight tracking-tight text-gray-900 sm:text-6xl">
        Software that works{" "}
        <span className="bg-gradient-to-r from-blue-600 to-violet-600 bg-clip-text text-transparent">
          for you
        </span>
      </h1>
      <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-gray-500">
        Syamantic builds focused, best-in-class SaaS tools so your team can ship
        faster, stay informed, and make better decisions.
      </p>
      <div className="mt-10 flex items-center justify-center gap-4">
        <a
          href="#products"
          className="rounded-full bg-gray-900 px-7 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-gray-700"
        >
          Explore Products
        </a>
        <a
          href="mailto:contact@syamantic.com"
          className="rounded-full border border-gray-300 px-7 py-3 text-sm font-semibold text-gray-700 transition-colors hover:border-gray-400 hover:text-gray-900"
        >
          Contact Us
        </a>
      </div>
    </section>
  );
}
