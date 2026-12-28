import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Education Loan Moratorium Period — EMI Kab Se Shuru Hoti Hai? | Capital Care Fintech",
  description: "Padhai ke dauran EMI nahi deni padti, lekin interest chalta rehta hai. Moratorium, simple interest aur repayment ka poora hisaab.",
  alternates: { canonical: "https://www.capitalcarefintech.com/blog/education-loan-moratorium-period" },
};

export default function Page() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-12">
      <h1 className="text-3xl font-bold">Education Loan Moratorium Period — EMI Kab Se Shuru Hoti Hai?</h1>
      <p className="mt-4">Education loan ki sabse achhi baat lagti hai — padhai khatm hone tak EMI nahi. Lekin bahut se students aur parents ye samajh nahi pate ki is dauran interest rukta nahi hai. Moratorium ka matlab samajh lo, to loan ka asal bojh pehle din se saaf dikhega.</p>
      <h2 className="mt-8 text-2xl font-bold">Moratorium hota kya hai?</h2>
      <p className="mt-2">Course ki duration + uske baad 6-12 mahine ka grace period, jisme EMI shuru nahi hoti. Maan lo 4 saal ka course hai, to kareeb 4.5-5 saal tak EMI nahi deni. Isi beech bank har disbursement par interest jodta rehta hai.</p>
      <h2 className="mt-8 text-2xl font-bold">Numbers se samjho — interest kaise badhta hai</h2>
      <p className="mt-2">₹10 lakh ka loan, indicative 10% rate, 4 saal padhai. Agar interest na bhara jaye to moratorium ke ant tak outstanding kareeb ₹14-15 lakh ke aas-paas pahunch sakta hai, kyunki interest par bhi interest lagta hai. Phir EMI isi badhe hue amount par banti hai. Isi liye kai bank padhai ke dauran sirf interest bharne ka option dete hain — mahine ke kuch hazaar dene se baad ki EMI kaafi halki padti hai.</p>
      <h2 className="mt-8 text-2xl font-bold">Simple interest ka fayda kahan milta hai?</h2>
      <p className="mt-2">Kuch sarkari schemes aur bank products me moratorium ke dauran simple interest lagta hai, khaaskar chhote amount ya priority categories me. Shartein har scheme ki alag hoti hain, isliye sanction letter me ye line dhyaan se padho — interest capitalise hoga ya simple rahega.</p>
      <h2 className="mt-8 text-2xl font-bold">Repayment shuru hone se pehle kya karein</h2>
      <ul className="mt-2 list-disc space-y-1 pl-6">
        <li>Course khatm hote hi bank ko inform karo, job lagi hai ya nahi.</li>
        <li>Pehli EMI ki date aur amount written me lo.</li>
        <li>Agar job milne me time lag raha hai, chup mat raho — bank se baat karke extension ya restructuring ke options samjho. Bina bataye EMI miss karna co-applicant ke CIBIL ko bhi kharab karta hai.</li>
      </ul>
      <h2 className="mt-8 text-2xl font-bold">Aksar puche jane wale sawal</h2>
      <h3 className="mt-4 text-lg font-semibold">Moratorium me interest bharna zaroori hai kya?</h3>
      <p className="mt-1">Zaroori nahi, lekin bharne se total loan kam rehta hai. Kai lender interest bharne par rate me chhoti rahat bhi dete hain.</p>
      <h3 className="mt-4 text-lg font-semibold">Co-applicant kaun hota hai?</h3>
      <p className="mt-1">Aam taur par mata-pita ya guardian. Unki income aur CIBIL bhi dekha jata hai.</p>
      <h3 className="mt-4 text-lg font-semibold">Padhai beech me chhod di to?</h3>
      <p className="mt-1">Loan band nahi hota — repayment jaldi shuru ho sakta hai. Bank ko turant batana chahiye.</p>
      <p className="mt-8">Capital Care Fintech PAN India service deta hai. Aur samajhne ke liye dekhein: <Link className="underline" href="/blog/education-loan-process">Education Loan Process</Link> · <Link className="underline" href="/loans">Saare Loans</Link> · <Link className="underline" href="/credit-score">Credit Score</Link>. Dhyaan dein — final approval, rate aur policy ki shartein bank/NBFC/insurance company ke niyamo par depend karti hain; rates indicative hain aur koi guaranteed approval ka dawa nahi kiya jata.</p>
      <a className="mt-6 inline-block rounded bg-emerald-600 px-5 py-3 font-semibold text-white" href="https://wa.me/919205559500">WhatsApp: 92055 59500</a>
    </main>
  );
}
