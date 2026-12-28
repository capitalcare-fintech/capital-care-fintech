import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Personal Loan Eligibility — Salary, CIBIL Aur Age Kitni Chahiye? | Capital Care Fintech",
  description: "Personal loan eligibility simple Hinglish me: salary, CIBIL score, age aur job experience kitna chahiye, PAN India guide.",
  alternates: { canonical: "https://www.capitalcarefintech.com/blog/personal-loan-eligibility" },
};

export default function Page() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-12">
      <h1 className="text-3xl font-bold">Personal Loan Eligibility — Salary, CIBIL Aur Age Kitni Chahiye?</h1>
      <p className="mt-4">Personal loan lene se pehle sabse pehla sawal hota hai — main eligible hu ya nahi? Bank/NBFC kuch basic cheezein dekhte hain. Ye guide PAN India ke liye hai, kisi ek city tak limited nahi.</p>
      <h2 className="mt-8 text-2xl font-bold">Salary kitni honi chahiye?</h2>
      <p className="mt-2">Zyadaatar lenders salaried logo ke liye minimum monthly income dekhte hain, jo lender aur city category par depend karti hai. Income jitni stable, approval ke chances utne better. Self-employed ke liye ITR aur bank statement important hote hain.</p>
      <h2 className="mt-8 text-2xl font-bold">CIBIL score kitna chahiye?</h2>
      <p className="mt-2">750+ score best mana jata hai. 700 ke aas-paas bhi options mil sakte hain, lekin rate zyada ho sakta hai. Score kam hai to pehle use improve karna samajhdari hai.</p>
      <h2 className="mt-8 text-2xl font-bold">Age aur job experience</h2>
      <p className="mt-2">Aam taur par age 21 se 60 saal ke beech hoti hai, aur salaried logo ke liye kuch mahino ka job experience manga jata hai. Har lender ke rules alag hote hain.</p>
      <h2 className="mt-8 text-2xl font-bold">Eligibility check kaise karein?</h2>
      <p className="mt-2">Apni salary slip, bank statement aur CIBIL report ready rakhein. Ek saath bahut jagah apply na karein — har enquiry score par asar dalti hai. Pehle sahi lender choose karein, phir apply karein.</p>
      <h2 className="mt-8 text-2xl font-bold">Aksar puche jane wale sawal</h2>
      <h3 className="mt-4 text-lg font-semibold">Kya bina salary slip ke personal loan mil sakta hai?</h3>
      <p className="mt-1">Salaried logo ke liye salary slip aam taur par zaroori hoti hai. Self-employed ke liye ITR/bank statement se income dikhayi jati hai.</p>
      <h3 className="mt-4 text-lg font-semibold">Eligibility check karne se CIBIL girta hai kya?</h3>
      <p className="mt-1">Soft check se nahi, lekin har formal application enquiry score par asar daal sakti hai. Isliye soch-samajh kar apply karein.</p>
      <p className="mt-8">Capital Care Fintech PAN India service deta hai. Apni zaroorat ke hisaab se sahi option samajhne ke liye dekhein: <Link className="underline" href="/loans/personal-loan">Personal Loan</Link> · <Link className="underline" href="/credit-score">Credit Score</Link>. Final approval aur rate bank/NBFC ke rules par depend karte hain — koi guaranteed approval ka dawa nahi kiya jata.</p>
      <a className="mt-6 inline-block rounded bg-emerald-600 px-5 py-3 font-semibold text-white" href="https://wa.me/919205559500">WhatsApp: 92055 59500</a>
    </main>
  );
}
