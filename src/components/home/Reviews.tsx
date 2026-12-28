import { REVIEWS } from "@/lib/homeContent";

const GOOGLE_REVIEWS = [
  {
    name: "Suraj Rajput",
    quote:
      "I had a great experience with Capital Care Fintech. The team was very helpful, professional, and supportive throughout the process. They completed my work successfully and provided excellent service.",
  },
  {
    name: "Sana",
    quote:
      "The application process and general eligibility considerations were explained in a simple way. It helped me understand what to review before proceeding.",
  },
  {
    name: "Teja",
    quote:
      "The team was courteous and professional throughout my interaction. I appreciated the time taken to explain the process clearly.",
  },
  {
    name: "Aman Kushwaha",
    quote:
      "The team provided guidance on the personal loan enquiry process and explained the documents that may be required.",
  },
];

function Stars({ rating = 5 }: { rating?: number }) {
  return (
    <div className="mb-4 flex gap-0.5" aria-label={`Rated ${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <span key={i} className={`text-base leading-4 ${i < Math.round(rating) ? "text-yellow-400" : "text-slate-300"}`}>
          ★
        </span>
      ))}
    </div>
  );
}

export function Reviews() {
  return (
    <section className="relative w-full">
      <div className="mt-20 border-t border-slate-200" />

      <div className="mx-auto w-full max-w-7xl px-4 py-8 md:px-6">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 md:text-5xl lg:text-6xl">
            Customer Reviews
          </h2>
          <p className="mt-4 text-base text-slate-600">
            <span className="font-semibold text-slate-900">5.0</span>{" "}
            <span className="text-yellow-400" aria-hidden="true">
              ★★★★★
            </span>{" "}
            from 11 Google reviews
          </p>
          <p className="mt-1 text-sm text-slate-500">Reviews from Google</p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {GOOGLE_REVIEWS.map((r) => (
            <figure
              key={r.name}
              className="flex h-full flex-col rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition-colors hover:bg-slate-50"
            >
              <Stars />
              <blockquote className="mb-6 flex-1 text-sm leading-6 text-slate-600">
                &ldquo;{r.quote}&rdquo;
              </blockquote>
              <div className="mb-4 border-t border-slate-200" />
              <figcaption>
                <div className="text-sm font-semibold text-slate-900">
                  {r.name}
                </div>
                <div className="text-xs text-slate-500">Google review</div>
              </figcaption>
            </figure>
          ))}
        </div>

        <h3 className="mb-6 mt-14 text-center text-2xl font-bold text-slate-900">More Customer Reviews</h3>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {REVIEWS.map((r) => (
            <figure key={r.name} className="flex h-full flex-col rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition-colors hover:bg-slate-50">
              <Stars rating={r.rating} />
              <blockquote className="mb-6 flex-1 text-sm leading-6 text-slate-600">&ldquo;{r.quote}&rdquo;</blockquote>
              <div className="mb-4 border-t border-slate-200" />
              <figcaption>
                <div className="text-sm font-semibold text-slate-900">{r.name}</div>
                <div className="text-xs text-slate-500">{r.role} · Customer review · {r.rating}/5</div>
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <a
            href="https://g.page/r/CVMJdorjuHQkEAI/review"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-md px-5 py-2 text-sm font-semibold text-white transition-all duration-300 hover:scale-105 hover:shadow-md hover:shadow-blue-500/40"
            style={{
              background:
                "linear-gradient(to right, rgb(37, 99, 235), rgb(34, 211, 238))",
            }}
          >
            Review us on Google
          </a>
        </div>
      </div>

      <div className="border-b border-slate-200" />
    </section>
  );
}
