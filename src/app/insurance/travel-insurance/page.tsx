import Link from "next/link";
import InsuranceDetails from "@/components/insurance/InsuranceDetails";

export default function TravelInsurancePage() {
  return (
    <main className="w-full overflow-hidden bg-slate-50 text-slate-900">
      <section className="w-full bg-[radial-gradient(circle_at_top_left,#dbeafe_0%,#f8fafc_40%,#ffffff_100%)] px-4 pb-14 pt-10 md:px-10 lg:px-16">
        <div className="mx-auto max-w-4xl space-y-5 text-center">
          <p className="inline-flex rounded-full border border-sky-200 bg-white/80 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-sky-700">
            Travel Insurance
          </p>
          <h1 className="text-2xl font-bold leading-tight md:text-4xl">
            Travel worry-free — medical, baggage and trip cover in one plan.
          </h1>
          <p className="mx-auto max-w-3xl text-sm leading-relaxed text-slate-800 md:text-base">
            International ya domestic trip ho, overseas medical emergency, trip cancellation
            aur baggage loss se protection zaroori hai. Schengen aur kai visas ke liye travel
            insurance mandatory bhi hai. Hum aapke destination aur travel dates ke hisaab se
            suitable plan arrange karte hain — Delhi NCR focus, service PAN India.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <a
              href="https://wa.me/919205559500"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-xl bg-sky-700 px-6 py-3 text-sm font-semibold text-white transition hover:bg-sky-800"
            >
              WhatsApp 92055 59500
            </a>
            <Link
              href="/contact-us"
              className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-800 transition hover:bg-slate-100"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
      <InsuranceDetails variant="travel" />
    </main>
  );
}
