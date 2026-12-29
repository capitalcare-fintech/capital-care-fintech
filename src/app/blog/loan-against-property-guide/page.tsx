import type { Metadata } from "next";
import Link from "next/link";
import BlogRelatedLinks from "@/components/blog/BlogRelatedLinks";

export const metadata: Metadata = {
  title: "Loan Against Property — Kab Lena Chahiye? | Capital Care Fintech",
  description: "Loan Against Property kya hai, kitna amount mil sakta hai, rate aur risks simple Hinglish me.",
  alternates: { canonical: "https://www.capitalcarefintech.com/blog/loan-against-property-guide" },
};

export default function Page() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-12">
      <h1 className="text-3xl font-bold">Loan Against Property — Kab Lena Chahiye?</h1>
      <p className="mt-4">Loan Against Property me aap apni residential/commercial property girvi rakhkar bada loan le sakte hain. Rate aam taur par personal loan se kam hota hai.</p>
      <h2 className="mt-8 text-2xl font-bold">Kitna amount mil sakta hai?</h2>
      <p className="mt-2">Property ki market value ka ek hissa loan milta hai, jo lender aur property type par depend karta hai. Income bhi dekhi jati hai.</p>
      <h2 className="mt-8 text-2xl font-bold">Kab Loan Against Property sahi hai?</h2>
      <p className="mt-2">Bade amount ki zaroorat ho — business expansion, baccho ki padhai, ya mehenga loan band karna ho — tab Loan Against Property socha ja sakta hai.</p>
      <h2 className="mt-8 text-2xl font-bold">Risks samjhein</h2>
      <p className="mt-2">EMI na bharne par property par lender ka haq hota hai. Isliye utna hi loan lein jitni EMI aaram se bhar sakte hain.</p>
      <h2 className="mt-8 text-2xl font-bold">Documents</h2>
      <p className="mt-2">Property papers, PAN/Aadhaar, income proof (ITR/salary slip) aur bank statement aam taur par lagte hain.</p>
      <h2 className="mt-8 text-2xl font-bold">Aksar puche jane wale sawal</h2>
      <h3 className="mt-4 text-lg font-semibold">Kya ghar me rehte hue Loan Against Property le sakte hain?</h3>
      <p className="mt-1">Haan, aap property me reh sakte hain. Papers lender ke paas rehte hain jab tak loan chale.</p>
      <h3 className="mt-4 text-lg font-semibold">Loan Against Property ka tenure kitna hota hai?</h3>
      <p className="mt-1">Aam taur par kai saal ka tenure mil sakta hai, lender par depend karta hai.</p>
      <p className="mt-8">Capital Care Fintech PAN India service deta hai. Apni zaroorat ke hisaab se sahi option samajhne ke liye dekhein: <Link className="underline" href="/loans/loan-against-property">Loan Against Property</Link>. Final approval aur rate bank/NBFC ke rules par depend karte hain — koi guaranteed approval ka dawa nahi kiya jata.</p>
      <a className="mt-6 inline-block rounded bg-emerald-600 px-5 py-3 font-semibold text-white" href="https://wa.me/919205559500">WhatsApp: 92055 59500</a>
      <BlogRelatedLinks links={[{ href: "/loans", label: "All Loans" }, { href: "/blog/loan-against-property-risks", label: "Loan Against Property Risks" }]} />
    </main>
  );
}
