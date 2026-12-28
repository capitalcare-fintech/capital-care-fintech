import type { Metadata } from "next";
import Link from "next/link";
export const metadata: Metadata = {
  title: "Home Insurance Kyun Zaroori Hai? Ghar Ke Saath Saaman Bhi Surakshit",
  description: "Aag, chori, baadh ya pipe burst — home insurance kya cover karta hai, kitna cover chahiye aur claim ke time kya dhyaan dein, simple guide.",
  alternates: { canonical: "https://www.capitalcarefintech.com/blog/home-insurance-kyun-zaroori" },
};
export default function Page() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-12">
      <h1 className="text-3xl font-bold">Home Insurance Kyun Zaroori Hai? Ghar Ke Saath Saaman Bhi Surakshit</h1>
      <p className="mt-4">Log car aur health ka insurance to le lete hain, lekin jis ghar me saari kamai lagi hai, usi ka insurance aksar reh jata hai. Ek chhoti si aag, kitchen me gas leak, upar wale flat se paani risna ya chori — nuksan lakhon me ja sakta hai, aur bina policy ke poora kharcha jeb se jata hai.</p>
      <h2 className="mt-8 text-2xl font-bold">Home insurance kya-kya cover karta hai</h2>
      <ul className="mt-2 list-disc space-y-1 pl-6">
        <li>Building structure — aag, toofan, baadh, bhukamp jaise karano se nuksan (policy terms ke hisaab se)</li>
        <li>Ghar ka saaman — furniture, TV, fridge, kapde aur electronics</li>
        <li>Chori aur daka — zabardasti ghus kar chori hue saaman ka cover</li>
        <li>Kuch policies me kirayedaar ke liye sirf saaman ka cover bhi milta hai</li>
      </ul>
      <h2 className="mt-8 text-2xl font-bold">Kitna cover lena chahiye</h2>
      <p className="mt-2">Structure ka cover ghar ki market value par nahi, dobara banane ki laagat (reconstruction cost) par hona chahiye. Maan lo 1,200 sq ft ka ghar dobara banane me ₹2,000 per sq ft lage, to structure cover kareeb ₹24 lakh banta hai. Saaman ke liye ghar ki badi cheezon ki list banakar unki aaj ki keemat jodein — aksar ye ₹5-10 lakh ke aas-paas nikalta hai. Kam cover lene par claim me proportionate katauti ho sakti hai, isliye andaze se kam na lein.</p>
      <h2 className="mt-8 text-2xl font-bold">Claim ke time ye galtiyan na karein</h2>
      <p className="mt-2">Nuksan ki photo-video turant lein, chori ho to police complaint (FIR) zaroor karein, aur company ko der kiye bina inform karein. Bade saaman ke bill sambhal kar rakhein — claim ke time yahi sabse zyada kaam aate hain. Policy lete waqt exclusions padhein: kuch cheezein jaise purani toot-phoot ya jaan-bujh kar kiya nuksan cover nahi hota.</p>
      <h2 className="mt-8 text-2xl font-bold">Aksar puche jane wale sawal</h2>
      <h3 className="mt-4 text-lg font-semibold">Kiraye ke ghar me rehte hain, kya insurance le sakte hain?</h3>
      <p className="mt-1">Haan, aap apne saaman (contents) ka cover le sakte hain. Building ka cover makan malik ke hisse aata hai.</p>
      <h3 className="mt-4 text-lg font-semibold">Home loan ke saath wala insurance kaafi hai kya?</h3>
      <p className="mt-1">Loan ke saath aksar sirf structure ya loan amount ka cover hota hai. Saaman ka cover alag se check karein.</p>
      <h3 className="mt-4 text-lg font-semibold">Premium kitna padta hai?</h3>
      <p className="mt-1">Cover amount aur location ke hisaab se premium aam taur par saal ke kuch hazaar rupaye se shuru ho sakta hai. Asal premium insurance company ki underwriting par depend karta hai.</p>
      <p className="mt-8">Aur padhein: <Link className="underline" href="/insurance">Insurance plans</Link> · <Link className="underline" href="/blog/health-insurance-kyun-zaroori">Health insurance guide</Link> · <Link className="underline" href="/loans/home-loan">Home Loan</Link>. Dhyaan dein — policy ki shartein, cover aur claim insurance company ke niyamo par depend karte hain.</p>
      <a className="mt-6 inline-block rounded bg-emerald-600 px-5 py-3 font-semibold text-white" href="https://wa.me/919205559500">WhatsApp: 92055 59500</a>
    </main>
  );
}
