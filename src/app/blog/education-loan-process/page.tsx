import type { Metadata } from "next";
import LoanRateNote from "@/components/LoanRateNote";
import Link from "next/link";
import BlogRelatedLinks from "@/components/blog/BlogRelatedLinks";

export const metadata: Metadata = {
  title: "Education Loan Process Step By Step | Capital Care Fintech",
  description: "Education loan ka poora process: admission letter, documents, co-applicant aur disbursement simple Hinglish me.",
  alternates: { canonical: "https://www.capitalcarefintech.com/blog/education-loan-process" },
};

export default function Page() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-12">
      <h1 className="text-3xl font-bold">Education Loan Process Step By Step</h1>
      <p className="mt-4">Baccho ki padhai ke liye education loan ek achha option hai — India me padhai ho ya abroad. Process samajh lein to tension kam hoti hai.</p>
      <h2 className="mt-8 text-2xl font-bold">Step 1: Admission confirm karein</h2>
      <p className="mt-2">College/university ka admission letter aur fee structure ready rakhein. Lender course aur institute dono dekhta hai.</p>
      <h2 className="mt-8 text-2xl font-bold">Step 2: Documents jama karein</h2>
      <p className="mt-2">Student aur co-applicant (aam taur par parent) ke PAN/Aadhaar, income proof, bank statement aur academic records lagte hain.</p>
      <h2 className="mt-8 text-2xl font-bold">Step 3: Amount aur margin</h2>
      <p className="mt-2">Loan me tuition ke saath hostel, books jaise kharche bhi shamil ho sakte hain. Bade amount par collateral manga ja sakta hai.</p>
      <h2 className="mt-8 text-2xl font-bold">Step 4: Disbursement</h2>
      <p className="mt-2">Amount aam taur par seedha institute ko ya semester ke hisaab se diya jata hai. Padhai ke dauraan sirf interest bharne ka option bhi hota hai.</p>
      <h2 className="mt-8 text-2xl font-bold">Aksar puche jane wale sawal</h2>
      <h3 className="mt-4 text-lg font-semibold">Co-applicant zaroori hai kya?</h3>
      <p className="mt-1">Zyadaatar cases me haan, parent ya guardian co-applicant hote hain.</p>
      <h3 className="mt-4 text-lg font-semibold">EMI kab shuru hoti hai?</h3>
      <p className="mt-1">Aam taur par course khatam hone ke kuch mahine baad, lender ke rules par depend karta hai.</p>
      <p className="mt-8">Capital Care Fintech PAN India service deta hai. Apni zaroorat ke hisaab se sahi option samajhne ke liye dekhein: <Link className="underline" href="/loans/personal-loan">Personal Loan</Link> · <Link className="underline" href="/contact-us">Contact</Link>. Final approval aur rate bank/NBFC ke rules par depend karte hain — koi guaranteed approval ka dawa nahi kiya jata.</p>
      <a className="mt-6 inline-block rounded bg-emerald-600 px-5 py-3 font-semibold text-white" href="https://wa.me/919205559500">WhatsApp: 92055 59500</a>
    <LoanRateNote label="Education Loan" rate="9% approx." />
      <BlogRelatedLinks links={[{ href: "/loans", label: "All Loans" }, { href: "/blog/education-loan-moratorium-period", label: "Education Loan Moratorium Period" }]} />
    </main>
  );
}
