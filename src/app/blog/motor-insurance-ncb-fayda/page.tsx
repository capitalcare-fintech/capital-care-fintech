import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Motor Insurance NCB — Claim Na Karne Ka Fayda Kitna? | Capital Care Fintech",
  description: "No Claim Bonus se premium me 50% tak chhoot mil sakti hai. Chhota claim karke NCB khona samajhdari hai ya nahi, numbers se samjho.",
  alternates: { canonical: "https://www.capitalcarefintech.com/blog/motor-insurance-ncb-fayda" },
};

export default function Page() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-12">
      <h1 className="text-3xl font-bold">Motor Insurance NCB — Claim Na Karne Ka Fayda Kitna?</h1>
      <p className="mt-4">Gaadi par halki si kharonch aayi, garage bola ₹6,000 lagega. Insurance hai, claim kar du? Yahi wo pal hai jahan bahut log paisa ganwa dete hain — kyunki chhota claim aapka No Claim Bonus kha jata hai.</p>
      <h2 className="mt-8 text-2xl font-bold">NCB hota kya hai?</h2>
      <p className="mt-2">Har claim-free saal par agle premium ke own-damage hisse par chhoot badhti hai — aam taur par 20% se shuru hokar 5 saal me 50% tak. Dhyaan do, ye chhoot sirf own-damage premium par milti hai, third-party hisse par nahi.</p>
      <h2 className="mt-8 text-2xl font-bold">Numbers se samjho — claim karein ya nahi</h2>
      <p className="mt-2">Maan lo own-damage premium ₹14,000 hai aur aapka NCB 50% hai, yani ₹7,000 ki bachat har saal. ₹6,000 ke dent ke liye claim kiya, to agle saal NCB zero se shuru hoga — premium me kareeb ₹7,000 zyada, aur uske baad bhi kai saal kam chhoot. Matlab ₹6,000 ke claim ki asal keemat ₹15,000 se zyada pad gayi. Chhota kharcha jeb se, bada claim insurance se — yahi asool hai.</p>
      <h2 className="mt-8 text-2xl font-bold">NCB bachane ke tareeke</h2>
      <ul className="mt-2 list-disc space-y-1 pl-6">
        <li>NCB protector add-on: ek claim ke baad bhi bonus surakshit rehta hai, thoda extra premium lagta hai.</li>
        <li>Gaadi bechne par NCB nayi gaadi par transfer ho sakta hai — purani policy ka NCB certificate lena mat bhoolo.</li>
        <li>Policy lapse hone par NCB khatm ho sakta hai; aam taur par 90 din ke andar renew karne par bacha rehta hai.</li>
        <li>Third-party claim se aapka NCB aam taur par nahi jata, own-damage claim se jata hai.</li>
      </ul>
      <h2 className="mt-8 text-2xl font-bold">Add-on lete waqt socho, sab mat lo</h2>
      <p className="mt-2">Zero depreciation nayi gaadi ke liye faydemand hai, purani gaadi par uska premium vasool nahi hota. Engine protection baadh wale ilaake me kaam ka hai. Add-on apni gaadi aur istemal dekh kar chuno, list dekh kar nahi.</p>
      <h2 className="mt-8 text-2xl font-bold">Aksar puche jane wale sawal</h2>
      <h3 className="mt-4 text-lg font-semibold">NCB dusri company me transfer hota hai?</h3>
      <p className="mt-1">Haan, renewal par dusri company bhi aapka NCB maanti hai, purani policy ka proof chahiye hota hai.</p>
      <h3 className="mt-4 text-lg font-semibold">Claim kiya tha lekin paisa nahi liya, NCB jayega?</h3>
      <p className="mt-1">Agar claim register ho gaya hai to asar pad sakta hai. Claim withdraw karne ki baat company se written me confirm karo.</p>
      <h3 className="mt-4 text-lg font-semibold">Sirf third-party policy kaafi hai?</h3>
      <p className="mt-1">Kanooni taur par haan, lekin apni gaadi ka nuksan jeb se jayega. Nayi ya mehengi gaadi par comprehensive samajhdari hai.</p>
      <p className="mt-8">Capital Care Fintech PAN India service deta hai. Aur samajhne ke liye dekhein: <Link className="underline" href="/insurance/motor-insurance">Motor Insurance</Link> · <Link className="underline" href="/insurance">Saara Insurance</Link> · <Link className="underline" href="/loans/new-car-loan">Car Loan</Link>. Dhyaan dein — final approval, rate aur policy ki shartein bank/NBFC/insurance company ke niyamo par depend karti hain; rates indicative hain aur koi guaranteed approval ka dawa nahi kiya jata.</p>
      <a className="mt-6 inline-block rounded bg-emerald-600 px-5 py-3 font-semibold text-white" href="https://wa.me/919205559500">WhatsApp: 92055 59500</a>
    </main>
  );
}
