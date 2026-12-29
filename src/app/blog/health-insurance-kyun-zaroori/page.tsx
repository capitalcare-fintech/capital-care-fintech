import type { Metadata } from "next";
import Link from "next/link";
import BlogRelatedLinks from "@/components/blog/BlogRelatedLinks";

export const metadata: Metadata = {
  title: "Health Insurance Kyun Zaroori Hai? | Capital Care Fintech",
  description: "Health insurance kyun lena chahiye, kitna cover chahiye aur policy lete waqt kya dekhein — simple Hinglish guide.",
  alternates: { canonical: "https://www.capitalcarefintech.com/blog/health-insurance-kyun-zaroori" },
};

export default function Page() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-12">
      <h1 className="text-3xl font-bold">Health Insurance Kyun Zaroori Hai?</h1>
      <p className="mt-4">Ek badi bimari ya hospital bill saalo ki savings khatam kar sakta hai. Health insurance usi risk se bachata hai.</p>
      <h2 className="mt-8 text-2xl font-bold">Hospital kharcha badh raha hai</h2>
      <p className="mt-2">Private hospital me kuch din ka bill lakho me ja sakta hai. Bina insurance ke ye kharcha jeb se jata hai ya loan lena padta hai.</p>
      <h2 className="mt-8 text-2xl font-bold">Kitna cover chahiye?</h2>
      <p className="mt-2">Family ke size aur sheher ke hospital kharche dekhkar cover choose karein. Sirf sasta premium dekhkar chhota cover na lein.</p>
      <h2 className="mt-8 text-2xl font-bold">Policy lete waqt kya dekhein?</h2>
      <p className="mt-2">Waiting period, room rent limit, cashless hospital list aur claim process pehle samjhein. Purani bimari chhupayein nahi — claim reject ho sakta hai.</p>
      <h2 className="mt-8 text-2xl font-bold">Jaldi lena kyun faydemand hai?</h2>
      <p className="mt-2">Kam age me premium kam hota hai aur waiting period jaldi poora ho jata hai.</p>
      <h2 className="mt-8 text-2xl font-bold">Aksar puche jane wale sawal</h2>
      <h3 className="mt-4 text-lg font-semibold">Kya company ki policy kaafi hai?</h3>
      <p className="mt-1">Job badalne par company policy khatam ho jati hai. Apni alag policy hona surakshit hai.</p>
      <h3 className="mt-4 text-lg font-semibold">Parents ke liye alag policy lein?</h3>
      <p className="mt-1">Senior citizens ke liye alag plan better rehta hai, kyunki unka risk aur premium alag hota hai.</p>
      <p className="mt-8">Capital Care Fintech PAN India service deta hai. Apni zaroorat ke hisaab se sahi option samajhne ke liye dekhein: <Link className="underline" href="/insurance/health-insurance">Health Insurance</Link>. Final approval aur rate bank/NBFC ke rules par depend karte hain — koi guaranteed approval ka dawa nahi kiya jata.</p>
      <a className="mt-6 inline-block rounded bg-emerald-600 px-5 py-3 font-semibold text-white" href="https://wa.me/919205559500">WhatsApp: 92055 59500</a>
      <BlogRelatedLinks links={[{ href: "/insurance", label: "All Insurance" }, { href: "/blog/health-insurance-claim-reject-kyun", label: "Health Insurance Claim Reject Kyun Hota Hai" }]} />
    </main>
  );
}
