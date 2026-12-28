import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Balance Transfer Ke Hidden Charges — EMI Kam, Lekin Kul Kharcha? | Capital Care Fintech",
  description: "Balance transfer me processing fee, legal charge, insurance aur foreclosure milakar fayda khatm ho sakta hai. Hisaab lagakar decide karein.",
  alternates: { canonical: "https://www.capitalcarefintech.com/blog/balance-transfer-hidden-charges" },
};

export default function Page() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-12">
      <h1 className="text-3xl font-bold">Balance Transfer Ke Hidden Charges — EMI Kam, Lekin Kul Kharcha?</h1>
      <p className="mt-4">Bank ka phone aata hai — sir, aapka loan 9.4% par hai, hum 8.5% par transfer kar denge, EMI kam ho jayegi. Sunne me fayda lagta hai, lekin transfer muft nahi hota. Asli sawal ye hai: charges nikalne ke baad bachat bachi bhi ya nahi?</p>
      <h2 className="mt-8 text-2xl font-bold">Transfer me lagne wale aam charges</h2>
      <ul className="mt-2 list-disc space-y-1 pl-6">
        <li>Processing fee: naye loan amount ka 0.25-1% tak, kabhi fixed amount.</li>
        <li>Legal aur technical/valuation charge: property papers aur value ki dobara checking.</li>
        <li>Stamp duty / MODT charge: kuch rajyon me lagta hai.</li>
        <li>Insurance: naye bank ke saath property ya loan insurance thop diya jata hai, jo hamesha zaroori nahi hota.</li>
        <li>Purane bank ka foreclosure charge: floating rate home loan par aam taur par nahi lagta, fixed rate ya NBFC loan par lag sakta hai.</li>
      </ul>
      <h2 className="mt-8 text-2xl font-bold">Hisaab lagao — ek example</h2>
      <p className="mt-2">Maan lo ₹35 lakh bacha hai, 15 saal tenure, rate 9.4% se 8.6% ho raha hai. EMI me mahine ke kareeb ₹1,600 ki kami, saal ke ₹19,000 se zyada. Lekin transfer charges kul ₹45,000 lag gaye, to sirf charges nikalne me hi 2.5 saal lag jayenge. Agar aap 3-4 saal me ghar bechne ya loan band karne wale hain, transfer ka fayda lagbhag khatm. Agar 10 saal loan chalana hai, wahi transfer lakhon bacha sakta hai. Rate sirf example hai — indicative rates profile aur lender par depend karte hain.</p>
      <h2 className="mt-8 text-2xl font-bold">Tenure badha kar EMI kam dikhana — purana khel</h2>
      <p className="mt-2">Kuch offer me EMI isliye kam dikhti hai kyunki bacha hua tenure 12 saal se badha kar dobara 20 saal kar diya gaya. EMI kam, lekin total interest zyada. Hamesha teen cheezein compare karo: naya rate, naya tenure, aur kul dena padne wala paisa. Sirf EMI dekh kar haan mat bolo.</p>
      <h2 className="mt-8 text-2xl font-bold">Transfer se pehle ki checklist</h2>
      <div className="mt-3 rounded-xl border-l-4 border-teal-600 bg-teal-50 p-4"><p>Purane bank se foreclosure letter aur bacha hua principal written me lo. Naye bank se saare charges ki list ek kagaz par lo. Phir hisaab lagao — bachat charges se kam se kam 3-4 guna ho, tabhi transfer ka matlab hai.</p></div>
      <h2 className="mt-8 text-2xl font-bold">Aksar puche jane wale sawal</h2>
      <h3 className="mt-4 text-lg font-semibold">Kitna rate farak ho tab transfer karein?</h3>
      <p className="mt-1">Aam taur par 0.5% se zyada ka farak aur lamba bacha tenure ho, tab hisaab baithta hai. Chhote farak par charges kha jate hain.</p>
      <h3 className="mt-4 text-lg font-semibold">Transfer se CIBIL par asar padta hai?</h3>
      <p className="mt-1">Naya loan khulta hai, purana band hota hai. Time par EMI jaati rahe to profile theek rehta hai.</p>
      <h3 className="mt-4 text-lg font-semibold">Top-up ke saath transfer sahi hai?</h3>
      <p className="mt-1">Agar extra paiso ki asal zaroorat hai to ho sakta hai, lekin top-up ka rate aur tenure alag se samjho.</p>
      <p className="mt-8">Capital Care Fintech PAN India service deta hai. Aur samajhne ke liye dekhein: <Link className="underline" href="/blog/balance-transfer-se-emi-kam">Balance Transfer Se EMI Kam</Link> · <Link className="underline" href="/loans/home-loan">Home Loan</Link> · <Link className="underline" href="/loans">Saare Loans</Link>. Dhyaan dein — final approval, rate aur policy ki shartein bank/NBFC/insurance company ke niyamo par depend karti hain; rates indicative hain aur koi guaranteed approval ka dawa nahi kiya jata.</p>
      <a className="mt-6 inline-block rounded bg-emerald-600 px-5 py-3 font-semibold text-white" href="https://wa.me/919205559500">WhatsApp: 92055 59500</a>
    </main>
  );
}
