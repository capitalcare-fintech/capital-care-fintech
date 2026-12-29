import type { Metadata } from "next";
import Link from "next/link";
import BlogRelatedLinks from "@/components/blog/BlogRelatedLinks";

export const metadata: Metadata = {
  title: "EMI Calculator — Loan Lene Se Pehle Kya Check Karein? | Capital Care Fintech",
  description: "Loan lene se pehle EMI, total interest aur affordability kaise check karein, simple Hinglish guide.",
  alternates: { canonical: "https://www.capitalcarefintech.com/blog/emi-calculator-loan-se-pehle-check" },
};

export default function Page() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-12">
      <h1 className="text-3xl font-bold">EMI Calculator — Loan Lene Se Pehle Kya Check Karein?</h1>
      <p className="mt-4">Loan sign karne se pehle EMI ka hisaab samajhna sabse zaroori hai. Sirf monthly EMI nahi, total kitna paisa jayega ye bhi dekhein.</p>
      <h2 className="mt-8 text-2xl font-bold">EMI kin cheezon par depend karti hai?</h2>
      <p className="mt-2">Loan amount, interest rate aur tenure. Tenure lamba to EMI kam, lekin total interest zyada.</p>
      <h2 className="mt-8 text-2xl font-bold">Affordability ka rule</h2>
      <p className="mt-2">Saari EMIs milakar monthly income ke aadhe se zyada na hon, to budget safe rehta hai. Ghar kharcha aur savings ke liye jagah chhodein.</p>
      <h2 className="mt-8 text-2xl font-bold">Total interest dekhein</h2>
      <p className="mt-2">Example: lamba tenure EMI halki karta hai lekin saalo me interest bahut badh jata hai. Dono options compare karein.</p>
      <h2 className="mt-8 text-2xl font-bold">Hidden charges puchein</h2>
      <p className="mt-2">Processing fee, insurance, foreclosure charges — sab pehle confirm karein. Kagaz padhe bina sign na karein.</p>
      <h2 className="mt-8 text-2xl font-bold">Aksar puche jane wale sawal</h2>
      <h3 className="mt-4 text-lg font-semibold">EMI kam karne ka best tareeka kya hai?</h3>
      <p className="mt-1">Rate kam karwana, kuch down payment badhana, ya beech me part-payment karna — teeno madad karte hain.</p>
      <h3 className="mt-4 text-lg font-semibold">Kya part-payment par charge lagta hai?</h3>
      <p className="mt-1">Kuch loans me lagta hai, kuch me nahi. Loan lete waqt ye shart zaroor puchein.</p>
      <p className="mt-8">Capital Care Fintech PAN India service deta hai. Apni zaroorat ke hisaab se sahi option samajhne ke liye dekhein: <Link className="underline" href="/loans/personal-loan">Personal Loan</Link> · <Link className="underline" href="/loans/home-loan">Home Loan</Link>. Final approval aur rate bank/NBFC ke rules par depend karte hain — koi guaranteed approval ka dawa nahi kiya jata.</p>
      <a className="mt-6 inline-block rounded bg-emerald-600 px-5 py-3 font-semibold text-white" href="https://wa.me/919205559500">WhatsApp: 92055 59500</a>
      <BlogRelatedLinks links={[{ href: "/loans", label: "All Loans" }, { href: "/credit-score", label: "Credit Score" }]} />
    </main>
  );
}
