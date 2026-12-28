"use client";

import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { IN_DEMAND_LOANS } from "@/lib/homeContent";

const CARD_TONES = [
  {
    shell: "border-emerald-200/40 bg-emerald-50/80",
    title: "text-emerald-800",
    chip: "border-emerald-400/40 text-emerald-700",
  },
  {
    shell: "border-rose-200/40 bg-rose-50/80",
    title: "text-rose-800",
    chip: "border-rose-400/40 text-rose-700",
  },
  {
    shell: "border-indigo-200/40 bg-indigo-50/80",
    title: "text-indigo-800",
    chip: "border-indigo-400/40 text-indigo-700",
  },
  {
    shell: "border-amber-200/40 bg-amber-50/80",
    title: "text-amber-800",
    chip: "border-amber-400/40 text-amber-700",
  },
] as const;

export function InDemandLoans() {
  const router = useRouter();

  return (
    <section id="in-demand-loans" className="w-full px-4 py-14 md:px-6 md:py-16">
      <div className="flex items-end justify-between gap-4">
        <div>
          <div className="cc-eyebrow">
            In-demand loans
          </div>
          <h2 className="cc-h2 mt-2">
            Popular picks right now
          </h2>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {IN_DEMAND_LOANS.map((card, index) => {
          const tone = CARD_TONES[index % CARD_TONES.length];

          return (
            <div
              key={card.title}
              className={[
                "group relative isolate cursor-pointer overflow-hidden rounded-3xl border p-4 shadow-sm transition hover:-translate-y-0.5",
                tone.shell,
              ].join(" ")}
              onClick={() => router.push(card.href)}
              role="link"
              tabIndex={0}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  router.push(card.href);
                }
              }}
            >
              <div className="relative overflow-hidden rounded-2xl bg-white/90 p-2">
                <div className="relative h-40 w-full overflow-hidden rounded-xl">
                  <Image
                    src={card.image}
                    alt={card.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    quality={75}
                    className="object-contain transition duration-300 group-hover:scale-105"
                  />
                </div>
              </div>

              <div className="relative mt-3">
                <div className="flex items-center justify-between gap-3">
                  <div className={["text-[28px] leading-tight font-semibold", tone.title].join(" ")}>{card.title}</div>
                  <Link
                    href={card.applyHref}
                    onClick={(event) => event.stopPropagation()}
                    className={[
                      "relative z-20 inline-flex min-h-9 items-center rounded-full border bg-white px-4 py-2 text-xs font-bold whitespace-nowrap",
                      tone.chip,
                    ].join(" ")}
                  >
                    Apply now
                  </Link>
                </div>
                <div className="mt-2 text-base text-slate-700">{card.subtitle}</div>
                <div className="mt-4 text-sm font-semibold uppercase tracking-widest text-slate-600">
                  Explore →
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

