import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Personal Loan Reject Kyun Hota Hai? Asli Wajah | Capital Care Fintech",
  description: "Salary achhi hone ke baad bhi personal loan reject ho jata hai. FOIR, CIBIL enquiry, job stability jaise asli karan aur reject ke baad kya karein — simple Hinglish me.",
  alternates: { canonical: "https://www.capitalcarefintech.com/blog/personal-loan-reject-kyun-hota-hai" },
};

export default function Page() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-12">
      <h1 className="text-3xl font-bold">Personal Loan Reject Kyun Hota Hai? Asli Wajah</h1>
      <p className="mt-4">Ek common scene hai — salary ₹55,000, koi bada loan nahi, phir bhi bank ka message aa gaya: application declined. Banda sochta hai CIBIL hi kharab hoga, lekin aksar wajah kuch aur hoti hai. Personal loan unsecured hota hai, matlab bank ke paas girvi kuch nahi, isliye wo aapki repayment capacity ko bahut bareeki se dekhta hai.</p>
      <h2 className="mt-8 text-2xl font-bold">1. FOIR zyada hona — sabse chhupa karan</h2>
      <p className="mt-2">FOIR matlab aapki income ka kitna hissa pehle se EMI aur card dues me ja raha hai. Maan lo salary ₹55,000 hai, car EMI ₹11,000, card ka minimum due ₹4,000 aur ek purana chhota loan ₹6,000 — total ₹21,000, yani income ka lagbhag 38%. Naya loan ₹5 lakh, 5 saal, kareeb 11% par EMI lagbhag ₹10,900 banegi. Total bojh ₹31,900, income ka 58%. Kai bank 50% ke aas-paas ruk jate hain, to file wahi atak jati hai, chahe CIBIL 760 hi kyun na ho. Rates sirf example ke liye hain; actual rate indicative hota hai aur profile par depend karta hai.</p>
      <h2 className="mt-8 text-2xl font-bold">2. Thode din me bahut zyada enquiry</h2>
      <p className="mt-2">Har formal application par hard enquiry lagti hai. Ek hafte me 6-7 jagah apply karne se lender ko lagta hai banda paiso ke liye pareshan hai. Score bhi girta hai aur agli file aur kamzor padti hai. Pehle 1-2 sahi lender shortlist karo, phir apply karo.</p>
      <h2 className="mt-8 text-2xl font-bold">3. Job ya income me stability na dikhna</h2>
      <ul className="mt-2 list-disc space-y-1 pl-6">
        <li>Nayi job me 2-3 mahine hi hue hain</li>
        <li>Salary cash me aati hai, bank statement me salary credit nahi dikhta</li>
        <li>Self-employed hain lekin ITR me income kam dikhayi hai, jabki turnover bada bataya ja raha hai</li>
      </ul>
      <p className="mt-2">Bank kagaz par dikhne wali income par bharosa karta hai, boli hui income par nahi.</p>
      <h2 className="mt-8 text-2xl font-bold">4. Chhoti galtiyan jo file rok deti hain</h2>
      <p className="mt-2">PAN par naam aur bank account ke naam me farak, purana address, salary slip aur bank credit me mismatch, ya employer ka naam galat — ye chhoti cheezein verification me fail kar deti hain. Ek aur karan: purana loan band ho gaya lekin CIBIL me abhi bhi active dikh raha hai.</p>
      <h2 className="mt-8 text-2xl font-bold">Reject ho jaye to turant kya na karein</h2>
      <div className="mt-3 rounded-xl border-l-4 border-teal-600 bg-teal-50 p-4"><p>Usi din dusri jagah apply mat karo. Pehle wajah samjho — bank se reason puchho, apni CIBIL report khud check karo, aur 2-3 mahine ka gap do. Card utilisation 30% se neeche lao, ek chhota loan band kar sako to karo, phir sahi lender ke paas jao.</p></div>
      <h2 className="mt-8 text-2xl font-bold">Aksar puche jane wale sawal</h2>
      <h3 className="mt-4 text-lg font-semibold">Reject hone se CIBIL kitna girta hai?</h3>
      <p className="mt-1">Ek hard enquiry se aam taur par kuch points ka farak pad sakta hai, lekin baar-baar enquiry zyada nuksan karti hai.</p>
      <h3 className="mt-4 text-lg font-semibold">Kitne din baad dobara apply karein?</h3>
      <p className="mt-1">Wajah fix karne ke baad 2-3 mahine rukna behtar rehta hai. Bina kuch badle dobara apply karne se result aksar wahi rehta hai.</p>
      <h3 className="mt-4 text-lg font-semibold">Kya kam salary par bhi loan mil sakta hai?</h3>
      <p className="mt-1">Mil sakta hai, lekin amount income ke hisaab se chhota hoga. Final decision bank/NBFC ka hota hai, koi guaranteed approval nahi hota.</p>
      <p className="mt-8">Capital Care Fintech PAN India service deta hai. Aur samajhne ke liye dekhein: <Link className="underline" href="/loans/personal-loan">Personal Loan</Link> · <Link className="underline" href="/credit-score">Credit Score</Link> · <Link className="underline" href="/blog/cibil-score-improve-kaise-karein">CIBIL improve guide</Link>. Dhyaan dein — final approval, rate aur policy ki shartein bank/NBFC/insurance company ke niyamo par depend karti hain; rates indicative hain aur koi guaranteed approval ka dawa nahi kiya jata.</p>
      <a className="mt-6 inline-block rounded bg-emerald-600 px-5 py-3 font-semibold text-white" href="https://wa.me/919205559500">WhatsApp: 92055 59500</a>
    </main>
  );
}
