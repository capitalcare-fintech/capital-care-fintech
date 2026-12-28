"use client";

import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import businessLoanImage from "@/assets/exploreProducts/buisnessLoan.png";
import homeLoanImage from "@/assets/exploreProducts/homeLoan.png";
import personalLoanImage from "@/assets/exploreProducts/personalLoan.png";

const easeOut: [number, number, number, number] = [0.25, 0.1, 0.25, 1];

type LoanDetail = {
  title: string;
  description: string;
  features: string[];
  href: string;
  reverse?: boolean;
  image: StaticImageData;
  imageAlt: string;
  accent: string;
};

const LOANS: LoanDetail[] = [
  {
    title: "Business Loan",
    description:
      "Whether you're scaling operations, buying equipment, or managing cash flow — our business loans are designed to move as fast as your ambitions. Get up to ₹2.5 Crore with minimal documentation.",
    features: ["Up to ₹2.5 Crore", "Minimum documentation required", "Flexible tenure", "No collateral required"],
    href: "/loans/business-loan/apply",
    image: businessLoanImage,
    imageAlt: "Business loan financing",
    accent: "bg-sky-400",
    reverse: false,
  },
  {
    title: "Personal Loan",
    description:
      "From medical emergencies to dream vacations — a personal loan puts money in your hands when you need it most. No end-use restrictions.",
    features: ["Up to ₹1 Crore", "Minimum documentation required", "Zero prepayment charges", "100% online process"],
    href: "/loans/personal-loan/apply",
    image: personalLoanImage,
    imageAlt: "Personal loan funds",
    accent: "bg-indigo-400",
    reverse: true,
  },
  {
    title: "Home Loan",
    description:
      "Turn your dream home into reality with our competitive home loan rates. We partner with 70+ banks and NBFCs to get you the best deal possible.",
    features: ["Interest Rates starts from 7.05%", "Lowest interest rates", "Long tenure options", "Balance transfer available"],
    href: "/loans/home-loan/apply",
    image: homeLoanImage,
    imageAlt: "Home loan and mortgage support",
    accent: "bg-emerald-400",
    reverse: false,
  },
];

export function LoanDetailSection() {
  return (
    <section className="w-full bg-linear-to-b from-sky-50/60 to-white px-4 py-14 md:px-6 md:py-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.45, ease: easeOut }}
        className="mb-10 text-center"
      >
        <p className="cc-eyebrow">Explore products</p>
        <h2 className="cc-h2 mt-2">
          Find the right loan for you
        </h2>
      </motion.div>

      <div className="flex flex-col gap-10">
        {LOANS.map(({ title, description, features, href, reverse, accent, image, imageAlt }) => (
          <motion.div
            key={title}
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5, delay: 0.05, ease: easeOut }}
            className={`grid items-center gap-8 rounded-3xl border border-slate-100 bg-white p-8 shadow-sm md:grid-cols-2 md:p-10 ${reverse ? "md:[&>*:first-child]:order-2" : ""}`}
          >
            {/* Text */}
            <div className="flex flex-col gap-5">
              <div>
                <div className={`mb-2 h-1 w-10 rounded-full ${accent}`} />
                <h3 className="text-xl font-bold text-slate-900 md:text-2xl">{title}</h3>
              </div>
              <p className="text-base leading-7 text-slate-600">{description}</p>
              <ul className="grid grid-cols-2 gap-2">
                {features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm font-medium text-slate-600">
                    <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${accent}`} />
                    {f}
                  </li>
                ))}
              </ul>
              <Link
                href={href}
                className="cc-btn cc-btn-primary w-fit"
              >
                Apply Now →
              </Link>
            </div>

            <div className="relative h-56 w-full overflow-hidden rounded-2xl md:h-72">
              <Image
                src={image}
                alt={imageAlt}
                fill
                className="object-cover"
                quality={75}
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
