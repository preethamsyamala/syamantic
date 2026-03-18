const products = [
  {
    name: "ChatterBlend",
    tagline: "Competitive intelligence on autopilot.",
    description:
      "Monitor competitor pricing, features, homepage changes, and blog updates in real time. AI-powered change detection so your team can respond faster and stay ahead of the market.",
    color: "from-violet-500 to-purple-400",
    link: "https://chatterblend.com",
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
      </svg>
    ),
  },
  {
    name: "LocalRank",
    tagline: "Local SEO made simple for small businesses.",
    description:
      "Track your local search rankings, manage business listings, and get actionable insights to help your small business stand out in local results.",
    color: "from-emerald-500 to-teal-400",
    link: "#",
    comingSoon: true,
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
      </svg>
    ),
  },
];

export default function Products() {
  return (
    <section id="products" className="bg-gray-50 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-gray-400">
            Our Products
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Purpose-built tools for modern teams
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-gray-500">
            Each product is designed to do one thing exceptionally well. Pick what
            you need — they work great alone or together.
          </p>
        </div>

        <div className="mx-auto mt-16 grid max-w-3xl gap-8 sm:grid-cols-2">
          {products.map((product) => (
            <div
              key={product.name}
              className="group relative rounded-2xl border border-gray-200 bg-white p-8 shadow-sm transition-all hover:shadow-md hover:-translate-y-1"
            >
              {product.comingSoon && (
                <span className="absolute top-4 right-4 rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-700">
                  Coming Soon
                </span>
              )}
              <div
                className={`inline-flex rounded-xl bg-gradient-to-br ${product.color} p-3 text-white shadow-sm`}
              >
                {product.icon}
              </div>
              <h3 className="mt-5 text-xl font-bold text-gray-900">
                {product.name}
              </h3>
              <p className="mt-1 text-sm font-medium text-gray-400">
                {product.tagline}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-gray-600">
                {product.description}
              </p>
              {product.comingSoon ? (
                <p className="mt-5 text-sm font-semibold text-gray-400">
                  Stay tuned
                </p>
              ) : (
                <a
                  href={product.link}
                  target={product.link.startsWith("http") ? "_blank" : undefined}
                  rel={product.link.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-gray-900 transition-colors hover:text-blue-600"
                >
                  Learn more
                  <svg className="h-4 w-4 transition-transform group-hover:translate-x-0.5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                  </svg>
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
