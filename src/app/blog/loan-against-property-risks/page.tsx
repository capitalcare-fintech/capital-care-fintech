import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Loan Against Property Ke Risks — Sirf Rate Mat Dekho | Capital Care Fintech",
  description: "Property girvi rakh kar bada loan milta hai, lekin risk bhi bada hota hai. EMI miss, value girna aur foreclosure — pehle ye samjho.",
  alternates: { canonical: "https://www.capitalcarefintech.com/blog/loan-against-property-risks" },
};

export default function Page() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-12">
      <h1 className="text-3xl font-bold">Loan Against Property Ke Risks — Sirf Rate Mat Dekho</h1>
      <p className="mt-4">Loan Against Property sunne me bada aasan lagta hai — ghar ya dukaan girvi rakho, bada amount kam rate par le lo. Sach ye hai ki rate personal loan se kam hota hai, lekin jo cheez daav par lagi hai wo aapki property hai. Isliye fayde ke saath risk samajhna zaroori hai.</p>
      <h2 className="mt-8 text-2xl font-bold">Myth 1: Property hai to loan pakka milega</h2>
      <p className="mt-2">Galat. Bank property ki legal aur technical checking karta hai — title saaf hai ya nahi, naksha approved hai ya nahi, property bechne layak hai ya nahi. Purani registry, hissa-bantwara wala case ya bina approved map wali building par file ruk sakti hai, chahe value kitni bhi ho. Koi guaranteed approval nahi hota.</p>
      <h2 className="mt-8 text-2xl font-bold">Myth 2: Poori value ka loan mil jata hai</h2>
      <p className="mt-2">Aam taur par property value ka 50-70% tak hi milta hai, wo bhi aapki income ke hisaab se. ₹1 crore ki property par ₹60 lakh ki eligibility ho sakti hai, lekin agar income sirf ₹35,000 EMI support karti hai, to sanction utna hi hoga. Property amount tay nahi karti, income karti hai.</p>
      <h2 className="mt-8 text-2xl font-bold">Asli risk: EMI miss hone par kya hota hai</h2>
      <ul className="mt-2 list-disc space-y-1 pl-6">
        <li>Pehle late fee aur CIBIL par asar padta hai.</li>
        <li>Lagatar default par bank SARFAESI ke tahat property ki nilami ki karwai shuru kar sakta hai. Ye lambi legal process hai, lekin kagaz par bank ke paas poora haq hota hai.</li>
        <li>Isliye LAP tabhi lo jab repayment ka source saaf ho — business cash flow, kiraya, ya salary. Umeed par liya gaya loan sabse khatarnak hota hai.</li>
      </ul>
      <h2 className="mt-8 text-2xl font-bold">Kab LAP samajhdari hai, kab nahi</h2>
      <p className="mt-2">Samajhdari hai: business expansion, mehenga karz band karna, ya badi zaroorat jahan lambe tenure se EMI halki padti hai. Samajhdari nahi hai: shaadi, gaadi ya shauk ke kharche ke liye ghar daav par lagana. Rate indicative 8.95% onwards jaisi range me dikh sakta hai, lekin final rate property type, income aur lender policy par depend karta hai.</p>
      <h2 className="mt-8 text-2xl font-bold">Aksar puche jane wale sawal</h2>
      <h3 className="mt-4 text-lg font-semibold">LAP aur home loan me farak kya hai?</h3>
      <p className="mt-1">Home loan ghar kharidne ke liye hota hai, LAP pehle se apni property par kisi bhi kaam ke liye milta hai. Rate LAP ka aam taur par thoda zyada hota hai.</p>
      <h3 className="mt-4 text-lg font-semibold">Property par pehle se loan hai, LAP milega?</h3>
      <p className="mt-1">Kuch cases me top-up ya balance transfer ke saath ho sakta hai, lekin pehle wala loan clear ya transfer karna padta hai.</p>
      <h3 className="mt-4 text-lg font-semibold">EMI miss ho jaye to turant ghar chala jayega?</h3>
      <p className="mt-1">Turant nahi, process lamba hota hai, lekin notice aur legal karwai shuru ho sakti hai. Mushkil aaye to bank se pehle baat karna hamesha behtar hai.</p>
      <p className="mt-8">Capital Care Fintech PAN India service deta hai. Aur samajhne ke liye dekhein: <Link className="underline" href="/loans/loan-against-property">Loan Against Property</Link> · <Link className="underline" href="/blog/loan-against-property-guide">LAP Guide</Link> · <Link className="underline" href="/loans">Saare Loans</Link>. Dhyaan dein — final approval, rate aur policy ki shartein bank/NBFC/insurance company ke niyamo par depend karti hain; rates indicative hain aur koi guaranteed approval ka dawa nahi kiya jata.</p>
      <a className="mt-6 inline-block rounded bg-emerald-600 px-5 py-3 font-semibold text-white" href="https://wa.me/919205559500">WhatsApp: 92055 59500</a>
    </main>
  );
}
