import Image from "next/image";
import Link from "next/link";
import { homePartners } from "@/app/partners/partners";

export function Partners() {
  return (
      <section className="w-full bg-linear-to-b from-white to-teal-50/50 px-4 py-14 md:px-6 md:py-16"><div className="mx-auto max-w-7xl">
        <div className="flex flex-col items-center gap-4 text-center">
          <div className="max-w-3xl">
              <h2 className="cc-h2">
            Our Partners
          </h2>
          <p className="cc-lead mt-3">
                Partnering with top financial providers to deliver personal loan services and trusted insurance services, including life, health, vehicle, and family protection plans.
          </p>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-x-10 gap-y-8 md:grid-cols-3 lg:grid-cols-4">
          {homePartners.map((p) => (
            <div
              key={p.name}
              className="flex flex-col items-center"
            >
              <div className="relative mb-3 h-24 w-full max-w-55 overflow-hidden">
                <Image
                  src={p.logo}
                  alt={p.name}
                  fill
                  className="object-contain"
                  quality={75}
                  sizes="220px"
                />
              </div>
              <p className="text-center text-sm font-semibold text-slate-700">
                {p.name}
              </p>
            </div>
          ))}
        </div>
         <div className="flex justify-center pt-12">
          <Link
            href="/partners"
            className="cc-btn cc-btn-secondary"
          >
            View More
          </Link>
         </div>
      </div></section>
  );
}

