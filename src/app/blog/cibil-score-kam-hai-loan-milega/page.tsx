import type { Metadata } from "next";
import Link from "next/link";
import BlogRelatedLinks from "@/components/blog/BlogRelatedLinks";

export const metadata: Metadata = {
  title: "CIBIL Score Kam Hai, Loan Milega Kya? Faridabad Guide",
  description: "CIBIL score kam hai to personal loan milega ya nahi? Faridabad ke liye simple Hinglish guide — kitna score chahiye, score kaise badhayein, aur kahan apply karein.",
  alternates: { canonical: "https://www.capitalcarefintech.com/blog/cibil-score-kam-hai-loan-milega" },
};

export default function Page() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-12">
      <h1 className="text-3xl font-bold">CIBIL Score Kam Hai, Loan Milega Kya?</h1>
      <p className="mt-4">Faridabad me bahut log yehi puchte hain — score 650 se kam hai, kya personal loan milega? Short answer: mil sakta hai, lekin lender, income aur repayment history par depend karta hai. Koi bhi guaranteed approval ka dawa kare to savdhaan rahein.</p>
      <h2 className="mt-8 text-2xl font-bold">Kitna CIBIL score achha mana jata hai?</h2>
      <p className="mt-2">750+ excellent, 700–749 good, 650–699 average, 650 se kam weak. Score jitna kam, interest rate utna zyada aur amount utna kam milne ke chances hote hain.</p>
      <h2 className="mt-8 text-2xl font-bold">Score kam hai to kya karein?</h2>
      <p className="mt-2">1. Purani EMI/credit card dues time par bharein. 2. Credit card limit ka 30% se zyada use na karein. 3. Ek saath bahut jagah apply na karein — har enquiry score girati hai. 4. Chhota loan lekar time par chukayein, score dheere-dheere badhega.</p>
      <h2 className="mt-8 text-2xl font-bold">Faridabad me kahan apply karein?</h2>
      <p className="mt-2">Capital Care Fintech, Sector 20B Faridabad, aapka profile dekh kar sahi bank/NBFC option suggest karta hai. Pehle <Link className="underline" href="/personal-loan-in-faridabad">Personal Loan in Faridabad</Link> page dekhein, phir WhatsApp par eligibility check karein.</p>
      <a className="mt-6 inline-block rounded bg-emerald-600 px-5 py-3 font-semibold text-white" href="https://wa.me/919205559500">WhatsApp: 92055 59500</a>
      <BlogRelatedLinks links={[{ href: "/credit-score", label: "Credit Score" }, { href: "/loans/personal-loan", label: "Personal Loan" }, { href: "/blog/cibil-score-improve-kaise-karein", label: "CIBIL Score Improve Kaise Karein" }]} />
    </main>
  );
}
