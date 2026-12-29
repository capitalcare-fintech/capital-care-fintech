import type { Metadata } from "next";
import Link from "next/link";
import BlogRelatedLinks from "@/components/blog/BlogRelatedLinks";

export const metadata: Metadata = {
  title: "Faridabad Me Home Loan Ke Documents — Poori List",
  description: "Faridabad me home loan ke liye kaun se documents chahiye? Salaried aur self-employed dono ke liye simple Hinglish checklist, Capital Care Fintech Sector 20B se.",
  alternates: { canonical: "https://www.capitalcarefintech.com/blog/faridabad-me-home-loan-documents" },
};

export default function Page() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-12">
      <h1 className="text-3xl font-bold">Faridabad Me Home Loan Ke Documents</h1>
      <p className="mt-4">Ghar lene ka sapna hai lekin documents ki list dekh kar confusion hota hai? Ye simple checklist hai jo Faridabad me zyadaatar bank/NBFC mangte hain.</p>
      <h2 className="mt-8 text-2xl font-bold">Sabke liye common documents</h2>
      <p className="mt-2">Aadhaar card, PAN card, photo, address proof (bijli bill/rent agreement), aur property ke papers — registry, chain documents, approved map jahan applicable ho.</p>
      <h2 className="mt-8 text-2xl font-bold">Salaried ke liye</h2>
      <p className="mt-2">Office ID card, last 3 months salary slips, last 6 months bank statement, last 2 years Form 16.</p>
      <h2 className="mt-8 text-2xl font-bold">Self-employed ke liye</h2>
      <p className="mt-2">Last 2 years ITR with computation, last 1 year current account bank statement, business address proof, GST registration agar hai to.</p>
      <h2 className="mt-8 text-2xl font-bold">Documents ready hain, ab kya?</h2>
      <p className="mt-2"><Link className="underline" href="/home-loan-in-faridabad">Home Loan in Faridabad</Link> page par eligibility dekhein aur WhatsApp par documents bhej kar free eligibility check karwayein. Final approval bank/NBFC ki policy par depend karta hai.</p>
      <a className="mt-6 inline-block rounded bg-emerald-600 px-5 py-3 font-semibold text-white" href="https://wa.me/919205559500">WhatsApp: 92055 59500</a>
      <BlogRelatedLinks links={[{ href: "/loans/home-loan", label: "Home Loan" }, { href: "/blog/home-loan-vs-rent", label: "Home Loan vs Rent" }]} />
    </main>
  );
}
