import type { Metadata } from "next";
import Link from "next/link";
import BlogRelatedLinks from "@/components/blog/BlogRelatedLinks";

export const metadata: Metadata = {
  title: "Personal Loan Documents Checklist — Kya-Kya Lagega? | Capital Care Fintech",
  description: "Personal loan ke liye documents ki poori checklist: salaried aur self-employed dono ke liye, simple Hinglish PAN India guide.",
  alternates: { canonical: "https://www.capitalcarefintech.com/blog/personal-loan-documents-checklist" },
};

export default function Page() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-12">
      <h1 className="text-3xl font-bold">Personal Loan Documents Checklist — Kya-Kya Lagega?</h1>
      <p className="mt-4">Documents ready hon to loan process smooth hota hai. Ye checklist salaried aur self-employed dono ke liye hai.</p>
      <h2 className="mt-8 text-2xl font-bold">Salaried logo ke documents</h2>
      <p className="mt-2">PAN card, Aadhaar, last 3 months salary slips, last 6 months bank statement, address proof aur passport size photo. Kuch lenders Form 16 bhi mangte hain.</p>
      <h2 className="mt-8 text-2xl font-bold">Self-employed ke documents</h2>
      <p className="mt-2">PAN, Aadhaar, last 2 saal ITR, business proof (GST/shop licence), last 6–12 months bank statement aur address proof.</p>
      <h2 className="mt-8 text-2xl font-bold">Documents me galti na karein</h2>
      <p className="mt-2">Naam, date of birth aur address sab documents me ek jaise hon. Blurry photo ya purana statement process slow kar deta hai.</p>
      <h2 className="mt-8 text-2xl font-bold">Apply karne se pehle</h2>
      <p className="mt-2">Documents ki clear scan copy ready rakhein. Koi document missing hai to pehle lender se confirm karein, andaze se apply na karein.</p>
      <h2 className="mt-8 text-2xl font-bold">Aksar puche jane wale sawal</h2>
      <h3 className="mt-4 text-lg font-semibold">Kya sirf Aadhaar aur PAN se loan mil jayega?</h3>
      <p className="mt-1">Sirf ID proof kaafi nahi hota. Income proof bhi lagta hai taaki lender repayment capacity samajh sake.</p>
      <h3 className="mt-4 text-lg font-semibold">Documents online bhej sakte hain kya?</h3>
      <p className="mt-1">Haan, zyadaatar lenders digital documents accept karte hain. Hamesha official channel par hi bhejein.</p>
      <p className="mt-8">Capital Care Fintech PAN India service deta hai. Apni zaroorat ke hisaab se sahi option samajhne ke liye dekhein: <Link className="underline" href="/loans/personal-loan">Personal Loan</Link>. Final approval aur rate bank/NBFC ke rules par depend karte hain — koi guaranteed approval ka dawa nahi kiya jata.</p>
      <a className="mt-6 inline-block rounded bg-emerald-600 px-5 py-3 font-semibold text-white" href="https://wa.me/919205559500">WhatsApp: 92055 59500</a>
      <BlogRelatedLinks links={[{ href: "/credit-score", label: "Credit Score" }, { href: "/blog/personal-loan-eligibility", label: "Personal Loan Eligibility" }]} />
    </main>
  );
}
