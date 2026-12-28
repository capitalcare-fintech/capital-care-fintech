import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Home Loan Prepayment Kab Karna Samajhdari Hai? | Capital Care Fintech",
  description: "Bonus ya extra paisa aaye to home loan prepay karein ya invest? EMI kam karein ya tenure? Numbers ke saath samjhein.",
  alternates: { canonical: "https://www.capitalcarefintech.com/blog/home-loan-prepayment-kab-karein" },
};

export default function Page() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-12">
      <h1 className="text-3xl font-bold">Home Loan Prepayment Kab Karna Samajhdari Hai?</h1>
      <p className="mt-4">Bonus aaya, ya purani FD mature ho gayi — pehla khayal aata hai, home loan me daal du? Jawab hamesha haan nahi hota. Prepayment faydemand hai, lekin kab aur kitna, ye numbers se samajhna chahiye, emotion se nahi.</p>
      <h2 className="mt-8 text-2xl font-bold">Ek simple example se samjho</h2>
      <p className="mt-2">Maan lo ₹40 lakh ka home loan, 8.5% indicative rate, 20 saal bache hain. EMI kareeb ₹34,700 hogi. Agar aaj ₹3 lakh prepay kar do aur EMI wahi rakho, tenure lagbhag 2.5-3 saal kam ho sakta hai aur total interest me kai lakh ki bachat hoti hai. Wahi ₹3 lakh loan ke aakhri saalo me daalo to bachat bahut kam reh jati hai, kyunki shuru ke saalo me EMI ka bada hissa interest hota hai. Matlab saaf hai — prepayment jitni jaldi, fayda utna bada.</p>
      <h2 className="mt-8 text-2xl font-bold">EMI kam karein ya tenure?</h2>
      <ul className="mt-2 list-disc space-y-1 pl-6">
        <li>Tenure kam karna: total interest sabse zyada bachta hai, lekin monthly bojh waisa hi rehta hai.</li>
        <li>EMI kam karna: har mahine cash flow halka hota hai, bachat kam hoti hai.</li>
      </ul>
      <p className="mt-2">Agar salary stable hai aur EMI aaram se ja rahi hai, tenure kam karo. Agar ghar ka kharcha tight hai, EMI kam karna zyada practical hai.</p>
      <h2 className="mt-8 text-2xl font-bold">Prepay se pehle ye teen cheezein check karo</h2>
      <ul className="mt-2 list-disc space-y-1 pl-6">
        <li>Emergency fund: kam se kam 3-6 mahine ke kharche alag rakhe hain ya nahi. Saara paisa loan me daal kar khali haath rehna risky hai.</li>
        <li>Mehenga karz: credit card ya personal loan 14-18% par chal raha hai to pehle wo band karo, home loan baad me.</li>
        <li>Charges: floating rate home loan par aam taur par prepayment charge nahi lagta, lekin apne loan agreement me confirm zaroor karo. Fixed rate par charge ho sakta hai.</li>
      </ul>
      <h2 className="mt-8 text-2xl font-bold">Tax wala angle bhi hai</h2>
      <p className="mt-2">Purane tax regime me home loan ke principal par 80C aur interest par alag deduction mil sakta hai, sharton ke saath. Agar aap in deductions ka poora fayda le rahe hain aur loan rate kam hai, to jaldi prepay karne ka fayda thoda kam ho jata hai. Apni tax situation dekh kar decide karo, dusro ki copy mat karo.</p>
      <h2 className="mt-8 text-2xl font-bold">Aksar puche jane wale sawal</h2>
      <h3 className="mt-4 text-lg font-semibold">Kitni prepayment karna sahi hai?</h3>
      <p className="mt-1">Koi fixed number nahi. Saal me ek extra EMI ke barabar amount bhi lambe samay me bada farak dalta hai.</p>
      <h3 className="mt-4 text-lg font-semibold">Prepayment ke baad bank se kya lena chahiye?</h3>
      <p className="mt-1">Updated amortisation schedule aur revised tenure/EMI ki written confirmation zaroor lo.</p>
      <h3 className="mt-4 text-lg font-semibold">Kya prepayment se CIBIL badhta hai?</h3>
      <p className="mt-1">Seedha asar nahi, lekin kam outstanding aur time par EMI overall profile ko healthy rakhta hai.</p>
      <p className="mt-8">Capital Care Fintech PAN India service deta hai. Aur samajhne ke liye dekhein: <Link className="underline" href="/loans/home-loan">Home Loan</Link> · <Link className="underline" href="/blog/balance-transfer-se-emi-kam">Balance Transfer guide</Link> · <Link className="underline" href="/loans">Saare Loans</Link>. Dhyaan dein — final approval, rate aur policy ki shartein bank/NBFC/insurance company ke niyamo par depend karti hain; rates indicative hain aur koi guaranteed approval ka dawa nahi kiya jata.</p>
      <a className="mt-6 inline-block rounded bg-emerald-600 px-5 py-3 font-semibold text-white" href="https://wa.me/919205559500">WhatsApp: 92055 59500</a>
    </main>
  );
}
