import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Business Loan Ke Liye GST Documents — Kya, Kyun Aur Kaise | Capital Care Fintech",
  description: "GST return business loan me kyun manga jata hai, GSTR-3B aur 1 me kya dikhta hai, aur mismatch se file kyun rukti hai.",
  alternates: { canonical: "https://www.capitalcarefintech.com/blog/business-loan-gst-documents" },
};

export default function Page() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-12">
      <h1 className="text-3xl font-bold">Business Loan Ke Liye GST Documents — Kya, Kyun Aur Kaise</h1>
      <p className="mt-4">Business loan ki file me bank sabse pehle do cheezein mangta hai — bank statement aur GST returns. Dukaan achhi chal rahi ho, lekin GST kagaz kamzor ho, to file wahi slow ho jati hai. Isliye pehle samjho bank GST me dekhta kya hai.</p>
      <h2 className="mt-8 text-2xl font-bold">Bank GST return me asal me kya dekhta hai</h2>
      <ul className="mt-2 list-disc space-y-1 pl-6">
        <li>GSTR-3B: har mahine ki asal sales aur tax payment. Isse pata chalta hai business sach me kitna bech raha hai.</li>
        <li>GSTR-1: kisko becha, invoice-wise detail. Bade buyers hain ya sirf cash sales, ye samajh aata hai.</li>
        <li>Regularity: return time par bhare hain ya 3-4 mahine late. Late filing lender ko discipline par sawal deti hai.</li>
      </ul>
      <h2 className="mt-8 text-2xl font-bold">Ek aam mismatch jo file rok deta hai</h2>
      <p className="mt-2">Maan lo bank statement me saal bhar me ₹1.2 crore ke credits dikh rahe hain, lekin GST me sales sirf ₹55 lakh dikhayi hai. Bank puchega — baaki paisa kahan se aaya? Agar wo loan, udhaar ya personal transfer hai to explain karna padega. Ulta bhi hota hai: GST sales badi, bank me paisa kam, matlab udhaar zyada atka hai. Dono ka mel hona hi file ko mazboot karta hai.</p>
      <h2 className="mt-8 text-2xl font-bold">Documents ki practical checklist</h2>
      <ul className="mt-2 list-disc space-y-1 pl-6">
        <li>Pichhle 12 mahine ke GSTR-3B aur GSTR-1</li>
        <li>GST registration certificate</li>
        <li>2-3 saal ke ITR with computation</li>
        <li>12 mahine ka current account statement</li>
        <li>Business proof: shop act, udyam, rent agreement ya ownership proof</li>
        <li>Agar partnership/company hai to PAN, deed/MOA aur partners/directors ke KYC</li>
      </ul>
      <h2 className="mt-8 text-2xl font-bold">GST nahi hai to kya loan nahi milega?</h2>
      <p className="mt-2">Chhote business, jinka turnover GST limit se neeche hai, unke liye bhi options hote hain — ITR, bank statement aur business vintage par file banti hai, bas amount aur rate profile ke hisaab se hote hain. Rates indicative hote hain; final offer bank/NBFC apni policy se deta hai. Jhootha GST ya badha-chadha kar turnover dikhana kabhi mat karo — verification me pakda jata hai aur file hamesha ke liye kharab hoti hai.</p>
      <h2 className="mt-8 text-2xl font-bold">Aksar puche jane wale sawal</h2>
      <h3 className="mt-4 text-lg font-semibold">Kitne saal purana business hona chahiye?</h3>
      <p className="mt-1">Kai lender 2-3 saal ka vintage pasand karte hain, kuch NBFC kam vintage par bhi dekhte hain, shartein alag hoti hain.</p>
      <h3 className="mt-4 text-lg font-semibold">GST return late bhara hai, kya hoga?</h3>
      <p className="mt-1">Ek-do baar ki deri explain ho sakti hai, lagatar late filing negative signal hai. Aage se time par bharna shuru karo.</p>
      <h3 className="mt-4 text-lg font-semibold">Current account me cash deposit zyada hai, chalega?</h3>
      <p className="mt-1">Cash sales wale business me ye aam hai, lekin GST aur ITR se uska mel hona chahiye.</p>
      <p className="mt-8">Capital Care Fintech PAN India service deta hai. Aur samajhne ke liye dekhein: <Link className="underline" href="/loans/business-loan">Business Loan</Link> · <Link className="underline" href="/blog/business-loan-documents">Business Loan Documents</Link> · <Link className="underline" href="/loans">Saare Loans</Link>. Dhyaan dein — final approval, rate aur policy ki shartein bank/NBFC/insurance company ke niyamo par depend karti hain; rates indicative hain aur koi guaranteed approval ka dawa nahi kiya jata.</p>
      <a className="mt-6 inline-block rounded bg-emerald-600 px-5 py-3 font-semibold text-white" href="https://wa.me/919205559500">WhatsApp: 92055 59500</a>
    </main>
  );
}
