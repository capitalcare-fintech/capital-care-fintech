import Image from "next/image";
import Link from "next/link";
import type { StaticImageData } from "next/image";
import { insurancePartners, loanPartners } from "@/app/partners/partners";

type PartnerItem = { name: string; logo: StaticImageData };

function PartnerGroup({
  title,
  description,
  items,
  href,
}: {
  title: string;
  description: string;
  items: PartnerItem[];
  href: string;
}) {
  return (
    <div className="mt-12">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h3 className="text-2xl font-bold tracking-tight text-slate-900">{title}</h3>
          <p className="mt-1 max-w-2xl text-sm leading-6 text-slate-600">{description}</p>
        </div>
        <span className="rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-800">
          {items.length} Partners
        </span>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
        {items.map((p) => (
          <div
            key={p.name}
            className="flex flex-col items-center rounded-2xl border border-slate-100 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
          >
            <div className="relative mb-3 h-16 w-full overflow-hidden">
              <Image
                src={p.logo}
                alt={p.name}
                fill
                className="object-contain"
                quality={75}
                sizes="220px"
              />
            </div>
            <p className="text-center text-sm font-semibold text-slate-700">{p.name}</p>
          </div>
        ))}
      </div>

      <div className="mt-6 flex justify-center">
        <Link href={href} className="cc-btn cc-btn-secondary">
          View {title}
        </Link>
      </div>
    </div>
  );
}

export function Partners() {
  return (
    <section className="w-full bg-linear-to-b from-white to-teal-50/50 px-4 py-14 md:px-6 md:py-16">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col items-center gap-4 text-center">
          <div className="max-w-3xl">
            <h2 className="cc-h2">Our Partners</h2>
            <p className="cc-lead mt-3">
              We work with trusted banks, NBFCs and insurance companies so you can compare
              options and choose the loan or policy that fits your needs.
            </p>
          </div>
        </div>

        <PartnerGroup
          title="Loan Partners"
          description="Banks and NBFCs for personal, home, business, car and Loan Against Property options."
          items={loanPartners}
          href="/partners#loan-partners"
        />

        <PartnerGroup
          title="Insurance Partners"
          description="Insurance companies for health, life, motor and travel protection for you and your family."
          items={insurancePartners}
          href="/partners#insurance-partners"
        />
      </div>
    </section>
  );
}
