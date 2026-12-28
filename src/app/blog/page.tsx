import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Blog — Loan & Insurance Guides, PAN India",
  description: "Capital Care Fintech blog: simple guides on personal loan, home loan, CIBIL score, business loan and insurance for customers across India.",
  alternates: { canonical: "https://www.capitalcarefintech.com/blog" },
};

const posts = [
  {"href": "/blog/credit-card-minimum-due-trap", "title": "Credit Card Minimum Due Ka Trap — Sirf Minimum Bharna Mehenga Kyun Padta Hai?", "desc": "Sirf minimum due bharne se interest aur CIBIL par kya asar padta hai, aur is trap se bahar kaise niklein."},
  {"href": "/blog/home-insurance-kyun-zaroori", "title": "Home Insurance Kyun Zaroori Hai? Ghar Ke Saath Saaman Bhi Surakshit", "desc": "Aag, chori, baadh — home insurance kya cover karta hai, kitna cover chahiye aur claim me kya dhyaan dein."},
  {"href": "/blog/personal-loan-reject-kyun-hota-hai", "title": "Personal Loan Reject Kyun Hota Hai? Asli Wajah", "desc": "Salary achhi hone ke baad bhi personal loan reject ho jata hai. FOIR, CIBIL enquiry, job stability jaise asli karan aur reject ke baad kya karein — simple Hinglish me."},
  {"href": "/blog/home-loan-prepayment-kab-karein", "title": "Home Loan Prepayment Kab Karna Samajhdari Hai?", "desc": "Bonus ya extra paisa aaye to home loan prepay karein ya invest? EMI kam karein ya tenure? Numbers ke saath samjhein."},
  {"href": "/blog/business-loan-gst-documents", "title": "Business Loan Ke Liye GST Documents — Kya, Kyun Aur Kaise", "desc": "GST return business loan me kyun manga jata hai, GSTR-3B aur 1 me kya dikhta hai, aur mismatch se file kyun rukti hai."},
  {"href": "/blog/loan-against-property-risks", "title": "Loan Against Property Ke Risks — Sirf Rate Mat Dekho", "desc": "Property girvi rakh kar bada loan milta hai, lekin risk bhi bada hota hai. EMI miss, value girna aur foreclosure — pehle ye samjho."},
  {"href": "/blog/education-loan-moratorium-period", "title": "Education Loan Moratorium Period — EMI Kab Se Shuru Hoti Hai?", "desc": "Padhai ke dauran EMI nahi deni padti, lekin interest chalta rehta hai. Moratorium, simple interest aur repayment ka poora hisaab."},
  {"href": "/blog/balance-transfer-hidden-charges", "title": "Balance Transfer Ke Hidden Charges — EMI Kam, Lekin Kul Kharcha?", "desc": "Balance transfer me processing fee, legal charge, insurance aur foreclosure milakar fayda khatm ho sakta hai. Hisaab lagakar decide karein."},
  {"href": "/blog/health-insurance-claim-reject-kyun", "title": "Health Insurance Claim Reject Kyun Hota Hai?", "desc": "Policy hai, hospital ka bill hai, phir bhi claim reject. Waiting period, non-disclosure aur room rent limit — asli wajah aur bachav."},
  {"href": "/blog/term-insurance-kitna-cover-chahiye", "title": "Term Insurance Kitna Cover Lena Chahiye? Asaan Hisaab", "desc": "₹1 crore sunne me bada lagta hai, lekin aapke parivar ke liye kaafi hai ya nahi? Income, karz aur bachcho ke kharche se cover ka hisaab."},
  {"href": "/blog/motor-insurance-ncb-fayda", "title": "Motor Insurance NCB — Claim Na Karne Ka Fayda Kitna?", "desc": "No Claim Bonus se premium me 50% tak chhoot mil sakti hai. Chhota claim karke NCB khona samajhdari hai ya nahi, numbers se samjho."},
  {"href": "/blog/travel-insurance-kyun-zaroori", "title": "Travel Insurance Kyun Zaroori Hai? Ek Chhoti Policy, Bada Bachav", "desc": "Videsh me ek din ka hospital bill lakhon me ja sakta hai. Travel insurance kya cover karta hai, kya nahi, aur lete waqt kya dekhein."},
  {"href": "/blog/personal-loan-eligibility", "title": "Personal Loan Eligibility — Salary, CIBIL Aur Age Kitni Chahiye?", "desc": "Personal loan eligibility simple Hinglish me: salary, CIBIL score, age aur job experience kitna chahiye, PAN India guide."},
  {"href": "/blog/personal-loan-documents-checklist", "title": "Personal Loan Documents Checklist — Kya-Kya Lagega?", "desc": "Personal loan ke liye documents ki poori checklist: salaried aur self-employed dono ke liye, simple Hinglish PAN India guide."},
  {"href": "/blog/cibil-score-improve-kaise-karein", "title": "CIBIL Score Improve Kaise Karein? Simple Steps", "desc": "CIBIL score badhane ke practical steps: EMI time par, credit card usage, enquiry control — simple Hinglish guide."},
  {"href": "/blog/home-loan-vs-rent", "title": "Home Loan Ya Rent — Kya Better Hai?", "desc": "Ghar kharidna ya rent par rehna? EMI vs rent, down payment aur long-term fayda simple Hinglish me samjhein."},
  {"href": "/blog/balance-transfer-se-emi-kam", "title": "Balance Transfer Se EMI Kam Kaise Karein?", "desc": "Home/personal loan balance transfer se EMI aur interest kaise kam hota hai, kab fayda hai aur kya charges lagte hain."},
  {"href": "/blog/business-loan-documents", "title": "Business Loan Documents — Kya-Kya Lagega?", "desc": "Business loan ke liye documents checklist: ITR, GST, bank statement aur business proof, simple Hinglish guide."},
  {"href": "/blog/loan-against-property-guide", "title": "Loan Against Property — Kab Lena Chahiye?", "desc": "Loan Against Property kya hai, kitna amount mil sakta hai, rate aur risks simple Hinglish me."},
  {"href": "/blog/education-loan-process", "title": "Education Loan Process Step By Step", "desc": "Education loan ka poora process: admission letter, documents, co-applicant aur disbursement simple Hinglish me."},
  {"href": "/blog/health-insurance-kyun-zaroori", "title": "Health Insurance Kyun Zaroori Hai?", "desc": "Health insurance kyun lena chahiye, kitna cover chahiye aur policy lete waqt kya dekhein — simple Hinglish guide."},
  {"href": "/blog/emi-calculator-loan-se-pehle-check", "title": "EMI Calculator — Loan Lene Se Pehle Kya Check Karein?", "desc": "Loan lene se pehle EMI, total interest aur affordability kaise check karein, simple Hinglish guide."},
  {"href": "/blog/cibil-score-kam-hai-loan-milega", "title": "CIBIL Score Kam Hai, Loan Milega Kya?", "desc": "Score kitna chahiye, kaise badhayein, aur Faridabad me kahan apply karein."},
  {"href": "/blog/faridabad-me-home-loan-documents", "title": "Faridabad Me Home Loan Ke Documents", "desc": "Salaried aur self-employed dono ke liye poori documents checklist."},
];

export default function Page() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-12">
      <h1 className="text-4xl font-bold">Blog</h1>
      <p className="mt-3 text-lg text-slate-600">Simple loan and insurance guides for customers across India.</p>
      <div className="mt-8 grid gap-5">
        {posts.map((post) => (
          <Link key={post.href} href={post.href} className="rounded-2xl border bg-white p-6 shadow-sm hover:shadow">
            <h2 className="text-2xl font-bold">{post.title}</h2>
            <p className="mt-2 text-base text-slate-600">{post.desc}</p>
            <span className="mt-3 inline-block font-semibold text-sky-700">Padhein →</span>
          </Link>
        ))}
      </div>
    </main>
  );
}
