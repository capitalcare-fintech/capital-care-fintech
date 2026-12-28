import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Travel Insurance Kyun Zaroori Hai? Ek Chhoti Policy, Bada Bachav | Capital Care Fintech",
  description: "Videsh me ek din ka hospital bill lakhon me ja sakta hai. Travel insurance kya cover karta hai, kya nahi, aur lete waqt kya dekhein.",
  alternates: { canonical: "https://www.capitalcarefintech.com/blog/travel-insurance-kyun-zaroori" },
};

export default function Page() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-12">
      <h1 className="text-3xl font-bold">Travel Insurance Kyun Zaroori Hai? Ek Chhoti Policy, Bada Bachav</h1>
      <p className="mt-4">Ticket book, hotel book, visa aa gaya — travel insurance aksar aakhri me yaad aata hai, ya bilkul nahi. ₹800-1,500 ki ye chhoti si policy us kharche se bachati hai jo videsh me ek jhatke me lakhon me pahunch sakta hai.</p>
      <h2 className="mt-8 text-2xl font-bold">Videsh me ilaaj kitna mehenga pad sakta hai</h2>
      <p className="mt-2">America ya Europe me ek din hospital me rukna hi ₹1-3 lakh se upar ja sakta hai, surgery ho to baat ₹10-20 lakh tak pahunch sakti hai. Isi liye kai desh visa ke liye travel insurance mangte bhi hain — Schengen visa me to ye zaroori hai. Policy ka medical cover kam se kam 30,000 euro jaisi shart wahan aam hai.</p>
      <h2 className="mt-8 text-2xl font-bold">Policy asal me cover kya karti hai</h2>
      <ul className="mt-2 list-disc space-y-1 pl-6">
        <li>Medical emergency aur hospital kharcha, kuch policy me medical evacuation bhi.</li>
        <li>Flight delay ya cancel hone par kharcha, sharton ke hisaab se.</li>
        <li>Baggage kho jana ya der se milna.</li>
        <li>Passport kho jane par madad aur kharcha.</li>
        <li>Trip cancel hona — bimari ya parivar me emergency ki surat me, policy ki sharton par.</li>
      </ul>
      <h2 className="mt-8 text-2xl font-bold">Kya cover nahi hota — ye padhna zaroori hai</h2>
      <ul className="mt-2 list-disc space-y-1 pl-6">
        <li>Pehle se maujood bimari ka ilaaj aam taur par cover nahi hota, kuch policy me jaan-leva emergency par seemit cover milta hai.</li>
        <li>Adventure sports, jaise bungee ya scuba, bina add-on ke cover nahi.</li>
        <li>Nasha ya laparwahi se hua nuksan.</li>
        <li>Bina bill aur kagaz ke claim — videsh me har receipt sambhalo, wahi saboot hai.</li>
      </ul>
      <h2 className="mt-8 text-2xl font-bold">Policy lete waqt teen cheezein dekho</h2>
      <div className="mt-3 rounded-xl border-l-4 border-teal-600 bg-teal-50 p-4"><p>Medical cover ki limit desh ke hisaab se rakho — America ke liye zyada, Asia ke liye kam chal sakta hai. Umr zyada hai to senior citizen wali policy lo, sasti wali me umr ki seema hoti hai. Aur policy trip shuru hone se pehle lo; beech trip me li gayi policy kaam nahi aati.</p></div>
      <h2 className="mt-8 text-2xl font-bold">Aksar puche jane wale sawal</h2>
      <h3 className="mt-4 text-lg font-semibold">Desh ke andar ghumne par bhi travel insurance chahiye?</h3>
      <p className="mt-1">Zaroori nahi, lekin flight/hotel cancel aur baggage ke liye sasti domestic policy kuch logo ke kaam aati hai.</p>
      <h3 className="mt-4 text-lg font-semibold">Claim kaise milta hai videsh me?</h3>
      <p className="mt-1">Pehle policy ki helpline par call karo — cashless network ya pehle kharcha karke reimbursement, dono ke niyam policy me likhe hote hain.</p>
      <h3 className="mt-4 text-lg font-semibold">Poore parivar ki ek policy ho sakti hai?</h3>
      <p className="mt-1">Haan, family floater travel policy milti hai, aam taur par alag-alag lene se sasti padti hai.</p>
      <p className="mt-8">Capital Care Fintech PAN India service deta hai. Aur samajhne ke liye dekhein: <Link className="underline" href="/insurance/travel-insurance">Travel Insurance</Link> · <Link className="underline" href="/insurance">Saara Insurance</Link> · <Link className="underline" href="/insurance/health-insurance">Health Insurance</Link>. Dhyaan dein — final approval, rate aur policy ki shartein bank/NBFC/insurance company ke niyamo par depend karti hain; rates indicative hain aur koi guaranteed approval ka dawa nahi kiya jata.</p>
      <a className="mt-6 inline-block rounded bg-emerald-600 px-5 py-3 font-semibold text-white" href="https://wa.me/919205559500">WhatsApp: 92055 59500</a>
    </main>
  );
}
