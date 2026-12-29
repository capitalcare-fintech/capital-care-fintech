import type { Metadata } from "next";
import Link from "next/link";
import BlogRelatedLinks from "@/components/blog/BlogRelatedLinks";

export const metadata: Metadata = {
  title: "Business Loan Documents — Kya-Kya Lagega? | Capital Care Fintech",
  description: "Business loan ke liye documents checklist: ITR, GST, bank statement aur business proof, simple Hinglish guide.",
  alternates: { canonical: "https://www.capitalcarefintech.com/blog/business-loan-documents" },
};

export default function Page() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-12">
      <h1 className="text-3xl font-bold">Business Loan Documents — Kya-Kya Lagega?</h1>
      <p className="mt-4">Business loan ke liye lender aapke business ki income aur stability dekhta hai. Documents pehle se ready hon to process asaan hota hai.</p>
      <h2 className="mt-8 text-2xl font-bold">Basic documents</h2>
      <p className="mt-2">PAN, Aadhaar, business registration proof (GST/Udyam/shop licence), address proof aur photo.</p>
      <h2 className="mt-8 text-2xl font-bold">Financial documents</h2>
      <p className="mt-2">Last 2 saal ITR, balance sheet/profit-loss agar available ho, aur last 6–12 months current account statement.</p>
      <h2 className="mt-8 text-2xl font-bold">Business vintage</h2>
      <p className="mt-2">Zyadaatar lenders business ko kuch samay purana dekhna chahte hain. Naya business hai to options limited ho sakte hain.</p>
      <h2 className="mt-8 text-2xl font-bold">Galtiyan jo process slow karti hain</h2>
      <p className="mt-2">ITR aur bank statement me income ka bada farak, purane documents, ya GST return pending hona. Apply se pehle sab update rakhein.</p>
      <h2 className="mt-8 text-2xl font-bold">Aksar puche jane wale sawal</h2>
      <h3 className="mt-4 text-lg font-semibold">Bina ITR ke business loan mil sakta hai?</h3>
      <p className="mt-1">Kuch options ho sakte hain lekin rate zyada aur amount kam mil sakta hai. ITR hona hamesha faydemand hai.</p>
      <h3 className="mt-4 text-lg font-semibold">Collateral zaroori hai kya?</h3>
      <p className="mt-1">Har business loan me nahi. Unsecured options bhi hote hain, eligibility par depend karta hai.</p>
      <p className="mt-8">Capital Care Fintech PAN India service deta hai. Apni zaroorat ke hisaab se sahi option samajhne ke liye dekhein: <Link className="underline" href="/loans/business-loan">Business Loan</Link>. Final approval aur rate bank/NBFC ke rules par depend karte hain — koi guaranteed approval ka dawa nahi kiya jata.</p>
      <a className="mt-6 inline-block rounded bg-emerald-600 px-5 py-3 font-semibold text-white" href="https://wa.me/919205559500">WhatsApp: 92055 59500</a>
      <BlogRelatedLinks links={[{ href: "/loans", label: "All Loans" }, { href: "/blog/business-loan-gst-documents", label: "Business Loan GST Documents" }]} />
    </main>
  );
}
