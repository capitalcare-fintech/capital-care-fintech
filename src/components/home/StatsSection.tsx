"use client";

import { motion } from "framer-motion";
import { HiOutlineStar, HiOutlineUsers, HiOutlineOfficeBuilding, HiOutlineBadgeCheck } from "react-icons/hi";

const easeOut: [number, number, number, number] = [0.25, 0.1, 0.25, 1];

const STATS = [
  { icon: HiOutlineStar,             value: "4.8/5",         label: "Customer Rating",        sub: "Based on 10K+ reviews" },
  { icon: HiOutlineUsers,            value: "2K+",          label: "Happy Customers",        sub: "And growing every day" },
  // { icon: HiOutlineCurrencyRupee,    value: "₹5L Cr+",       label: "Loan Disbursed",         sub: "Across all categories" },
  { icon: HiOutlineOfficeBuilding,   value: "120+",           label: "Banks & NBFCs",          sub: "Trusted lending partners" },
  { icon: HiOutlineBadgeCheck,       value: "5.0",            label: "Google Rating",          sub: "From 11 Google reviews" },
 
];

export function StatsSection() {
  return (
    <section className="w-full px-4 py-10 md:px-6 md:py-12">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.5, ease: easeOut }}
        className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-linear-to-r from-[#0b3556] via-[#0e4a6e] to-teal-700 px-6 py-10 shadow-xl shadow-sky-200 md:px-10"
      >
        <p className="mb-8 text-center text-xs font-bold uppercase tracking-widest text-teal-200">
          Trusted by our customers
        </p>
        <div className="mx-auto flex w-full max-w-6xl flex-wrap justify-center gap-5 sm:gap-6 lg:gap-8">
          {STATS.map(({ icon: Icon, value, label, sub }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.07, ease: easeOut }}
              className="flex w-full min-w-45 max-w-65 flex-2 flex-col items-center gap-2 rounded-3xl border border-white/15 bg-white/10 px-4 py-6 text-center backdrop-blur"
            >
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15 text-teal-100">
                <Icon className="h-6 w-6" />
              </div>
              <p className="text-3xl font-extrabold text-white">{value}</p>
              <p className="text-base font-bold text-white">{label}</p>
              <p className="text-sm leading-6 text-sky-100/85">{sub}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
