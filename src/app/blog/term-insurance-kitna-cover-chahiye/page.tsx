import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Term Insurance Kitna Cover Lena Chahiye? Asaan Hisaab | Capital Care Fintech",
  description: "₹1 crore sunne me bada lagta hai, lekin aapke parivar ke liye kaafi hai ya nahi? Income, karz aur bachcho ke kharche se cover ka hisaab.",
  alternates: { canonical: "https://www.capitalcarefintech.com/blog/term-insurance-kitna-cover-chahiye" },
};

export default function Page() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-12">
      <h1 className="text-3xl font-bold">Term Insurance Kitna Cover Lena Chahiye? Asaan Hisaab</h1>
      <p className="mt-4">Term insurance bechne wala aksar seedha ₹1 crore ki policy pakda deta hai. Lekin sahi cover aapki salary, karz aur parivar ki zaroorat se banta hai — na kam, na bekaar zyada. Ek asaan hisaab se samjho.</p>
      <h2 className="mt-8 text-2xl font-bold">Income wala purana formula</h2>
      <p className="mt-2">Aam salah hai: saal ki income ka 10-15 guna cover. Salary ₹8 lakh saal ki hai to cover ₹80 lakh se ₹1.2 crore ke beech. Kam umar me premium sasta padta hai — 30 saal ki umar me ₹1 crore ka term cover aksar mahine ke ₹700-1,000 ke aas-paas mil sakta hai, sehat aur aadat (smoking) ke hisaab se. Ye sirf indicative hai, asal premium company ki underwriting par depend karta hai.</p>
      <h2 className="mt-8 text-2xl font-bold">Lekin sirf income kaafi nahi — karz jodo</h2>
      <p className="mt-2">Maan lo home loan ₹45 lakh bacha hai, bachcho ki padhai ke liye ₹25 lakh chahiye, aur ghar ka saal ka kharcha ₹5 lakh hai jo kam se kam 10 saal chalna chahiye — ₹50 lakh. Kul zaroorat ₹45+25+50 = ₹1.2 crore. Isme se jo savings aur purani policy hai wo ghata do. Yahi aapka asal number hai, gol-mol ₹1 crore nahi.</p>
      <h2 className="mt-8 text-2xl font-bold">Kisko term insurance ki zaroorat nahi?</h2>
      <ul className="mt-2 list-disc space-y-1 pl-6">
        <li>Jiski income par koi nirbhar nahi hai.</li>
        <li>Retired vyakti jinke bachche kama rahe hain.</li>
        <li>Sirf investment samajh kar lene walo ko — term plan me paisa wapas nahi milta, aur yahi uski taakat hai: kam premium, bada cover. Paisa wapas wale plan me cover chhota aur premium bada hota hai.</li>
      </ul>
      <h2 className="mt-8 text-2xl font-bold">Policy lete waqt teen galtiyan mat karo</h2>
      <ul className="mt-2 list-disc space-y-1 pl-6">
        <li>Bimari ya smoking chhupana: claim reject ki sabse badi wajah.</li>
        <li>Sirf sasta premium dekhna: claim settlement ka record aur company ki service bhi dekho.</li>
        <li>Nominee aur kagaz parivar ko na batana: policy hai lekin ghar walo ko pata hi nahi, to fayda kya.</li>
      </ul>
      <h2 className="mt-8 text-2xl font-bold">Aksar puche jane wale sawal</h2>
      <h3 className="mt-4 text-lg font-semibold">Term plan kitne saal ka lein?</h3>
      <p className="mt-1">Aam taur par retirement ki umar, yani 60-65 saal tak ka cover kaafi hota hai, jab tak income par parivar nirbhar hai.</p>
      <h3 className="mt-4 text-lg font-semibold">Grihini ke liye term insurance?</h3>
      <p className="mt-1">Agar unki income nahi hai to aam taur par zaroorat nahi, lekin ghar sambhalne ki keemat ko dekhte hue kuch parivar chhota cover lete hain.</p>
      <h3 className="mt-4 text-lg font-semibold">Claim milne me kitna time lagta hai?</h3>
      <p className="mt-1">Kagaz poore hon to company ko niyam ke hisaab se samay par faisla dena hota hai. Deri par grievance ka rasta hai.</p>
      <p className="mt-8">Capital Care Fintech PAN India service deta hai. Aur samajhne ke liye dekhein: <Link className="underline" href="/insurance/life-insurance">Life Insurance</Link> · <Link className="underline" href="/insurance">Saara Insurance</Link> · <Link className="underline" href="/blog/health-insurance-kyun-zaroori">Health Insurance Guide</Link>. Dhyaan dein — final approval, rate aur policy ki shartein bank/NBFC/insurance company ke niyamo par depend karti hain; rates indicative hain aur koi guaranteed approval ka dawa nahi kiya jata.</p>
      <a className="mt-6 inline-block rounded bg-emerald-600 px-5 py-3 font-semibold text-white" href="https://wa.me/919205559500">WhatsApp: 92055 59500</a>
    </main>
  );
}
