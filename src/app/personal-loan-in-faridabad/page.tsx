import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Personal Loan in Faridabad",
  description: "Capital Care Fintech, Sector 20B Faridabad se personal loan ke liye compare karein bank aur NBFC offers. Quick eligibility check, subject to bank/NBFC approval. Call/WhatsApp 92055 59500.",
  alternates: { canonical: "https://www.capitalcarefintech.com/personal-loan-in-faridabad" },
  openGraph: {
    title: "Personal Loan in Faridabad | Capital Care Fintech",
    description: "Faridabad me personal loan ke liye local support, transparent process aur quick eligibility check.",
    url: "https://www.capitalcarefintech.com/personal-loan-in-faridabad",
    siteName: "Capital Care Fintech",
    type: "website",
  },
};

const faqs = [
  ["Personal Loan in Faridabad ke liye eligibility kya hai?", "Age 18+, steady income (salaried ya self-employed), valid PAN/Aadhaar aur achha repayment record. Final eligibility bank/NBFC ke profile check par depend karti hai."],
  ["Documents kya lagenge?", "Aadhaar, PAN, photo, address proof, aur income proof — salaried ke liye salary slips aur bank statement, self-employed ke liye ITR aur bank statement."],
  ["Approval kitne time me hota hai?", "Documents complete hone par eligibility check jaldi ho jata hai. Final approval aur disbursal lender ki policy par depend karta hai, koi guaranteed approval nahi hota."],
  ["Capital Care Fintech ka office kahan hai?", "TF-12, Third Floor, Varun Tower, Sector 20B, Mathura Road, Faridabad, Haryana 121007. Call/WhatsApp: 92055 59500."],
];

export default function Page() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-12">
      <h1 className="text-3xl font-bold">{"Personal Loan in Faridabad"}</h1>
      <p className="mt-4">
        Faridabad me shaadi, medical emergency, travel ya ghar ke kharche ke liye paisa chahiye? Capital Care Fintech aapko bank aur NBFC ke personal loan offers compare karne me madad karta hai — simple Hinglish me samjhaya hua process, transparent charges, aur local Faridabad team ka support. Hum Sector 20B, Mathura Road se Ballabhgarh, NIT, Old Faridabad, Greater Faridabad (Neharpar), Palwal aur poore Delhi NCR ke customers ko serve karte hain.
      </p>
      <p className="mt-4">
        Pehle <Link className="underline" href="/loans/personal-loan">hamara personal loan page</Link> dekhein, phir eligibility check ke liye WhatsApp karein. Approval bank/NBFC ki policy par depend karta hai.
      </p>
      <div className="mt-6 flex gap-3">
        <a className="rounded bg-emerald-600 px-5 py-3 font-semibold text-white" href="https://wa.me/919205559500">WhatsApp: 92055 59500</a>
        <Link className="rounded border px-5 py-3 font-semibold" href="/loans/personal-loan/apply">Apply Online</Link>
      </div>
      <h2 className="mt-10 text-2xl font-bold">Aksar puche jaane wale sawaal</h2>
      {faqs.map(([q, a]) => (
        <div key={q} className="mt-4">
          <h3 className="font-semibold">{q}</h3>
          <p className="mt-1">{a}</p>
        </div>
      ))}
    </main>
  );
}
