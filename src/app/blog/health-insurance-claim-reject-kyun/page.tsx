import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Health Insurance Claim Reject Kyun Hota Hai? | Capital Care Fintech",
  description: "Policy hai, hospital ka bill hai, phir bhi claim reject. Waiting period, non-disclosure aur room rent limit — asli wajah aur bachav.",
  alternates: { canonical: "https://www.capitalcarefintech.com/blog/health-insurance-claim-reject-kyun" },
};

export default function Page() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-12">
      <h1 className="text-3xl font-bold">Health Insurance Claim Reject Kyun Hota Hai?</h1>
      <p className="mt-4">Sabse bura pal wo hota hai jab discharge ke time pata chale — claim reject. Policy saalo se chal rahi thi, premium time par gaya, phir bhi paisa nahi mila. Aksar wajah company ki manmani nahi, policy ki wo shartein hoti hain jo lete waqt padhi hi nahi gayi.</p>
      <h2 className="mt-8 text-2xl font-bold">1. Pehle se bimari chhupana (non-disclosure)</h2>
      <p className="mt-2">Policy lete waqt diabetes, BP ya purani surgery nahi batayi, aur claim usi se judi bimari ka aaya — ye rejection ki sabse badi wajah hai. Form agent ne bhara ho tab bhi sign aapke hain, zimmedari aapki hai. Sach batane se premium thoda badh sakta hai, lekin claim surakshit rehta hai.</p>
      <h2 className="mt-8 text-2xl font-bold">2. Waiting period khatm hi nahi hua</h2>
      <ul className="mt-2 list-disc space-y-1 pl-6">
        <li>Shuru ke 30 din: aam taur par sirf accident cover hota hai.</li>
        <li>Kuch bimariyan (jaise hernia, cataract, joint replacement) 1-2 saal baad cover hoti hain.</li>
        <li>Pehle se maujood bimari (PED) par 2-3 saal tak ka waiting period ho sakta hai, policy ke hisaab se.</li>
      </ul>
      <p className="mt-2">Nayi policy lete hi planned surgery ka claim aksar yahi atak jata hai.</p>
      <h2 className="mt-8 text-2xl font-bold">3. Room rent limit ka chhupa kharcha</h2>
      <p className="mt-2">Policy me room rent limit ₹5,000 hai aur aapne ₹9,000 wala room liya, to sirf room ka farak nahi kat-ta — doctor fee, nursing jaise kharche bhi usi anu-paat me kat sakte hain. ₹2 lakh ke bill me ₹60-70 hazaar apni jeb se ja sakta hai. Isliye bina room limit wali policy thodi mehengi hone par bhi aksar behtar padti hai.</p>
      <h2 className="mt-8 text-2xl font-bold">Claim surakshit rakhne ke practical tareeke</h2>
      <ul className="mt-2 list-disc space-y-1 pl-6">
        <li>Policy lete waqt purani bimari, dawai, surgery sab likho.</li>
        <li>Network hospital me cashless ke liye pehle pre-authorisation karwao.</li>
        <li>Discharge summary, bills, reports sambhal kar rakho — reimbursement me yehi kaam aate hain.</li>
        <li>Claim reject ho to wajah written me lo; galti company ki lage to grievance aur phir Insurance Ombudsman tak ja sakte hain.</li>
      </ul>
      <h2 className="mt-8 text-2xl font-bold">Aksar puche jane wale sawal</h2>
      <h3 className="mt-4 text-lg font-semibold">Cashless reject ho jaye to kya karein?</h3>
      <p className="mt-1">Pehle apne paiso se bill bhar kar reimbursement claim karo, saare kagaz ke saath. Cashless na milna matlab claim khatm nahi hota.</p>
      <h3 className="mt-4 text-lg font-semibold">Policy port karne se waiting period dobara lagega?</h3>
      <p className="mt-1">Portability me beeta hua waiting period aam taur par carry forward hota hai, sharton ke saath.</p>
      <h3 className="mt-4 text-lg font-semibold">Kitna cover lena chahiye?</h3>
      <p className="mt-1">Parivar ke liye kam se kam ₹10-15 lakh ka base cover aaj ke hospital kharche dekhte hue samajhdari hai, sheher aur umar ke hisaab se zyada bhi.</p>
      <p className="mt-8">Capital Care Fintech PAN India service deta hai. Aur samajhne ke liye dekhein: <Link className="underline" href="/insurance/health-insurance">Health Insurance</Link> · <Link className="underline" href="/blog/health-insurance-kyun-zaroori">Health Insurance Kyun Zaroori</Link> · <Link className="underline" href="/insurance">Saara Insurance</Link>. Dhyaan dein — final approval, rate aur policy ki shartein bank/NBFC/insurance company ke niyamo par depend karti hain; rates indicative hain aur koi guaranteed approval ka dawa nahi kiya jata.</p>
      <a className="mt-6 inline-block rounded bg-emerald-600 px-5 py-3 font-semibold text-white" href="https://wa.me/919205559500">WhatsApp: 92055 59500</a>
    </main>
  );
}
