import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Blog — Loan & Insurance Guides, PAN India",
  description: "Capital Care Fintech blog: simple Hinglish guides on personal loan, home loan, CIBIL score, business loan and insurance — PAN India.",
  alternates: { canonical: "https://www.capitalcarefintech.com/blog" },
};

const posts = [
  {"href": "/blog/personal-loan-eligibility", "title": "Personal Loan Eligibility — Salary, CIBIL Aur Age Kitni Chahiye?", "desc": "Personal loan eligibility simple Hinglish me: salary, CIBIL score, age aur job experience kitna chahiye, PAN India guide."},
  {"href": "/blog/personal-loan-documents-checklist", "title": "Personal Loan Documents Checklist — Kya-Kya Lagega?", "desc": "Personal loan ke liye documents ki poori checklist: salaried aur self-employed dono ke liye, simple Hinglish PAN India guide."},
  {"href": "/blog/cibil-score-improve-kaise-karein", "title": "CIBIL Score Improve Kaise Karein? Simple Steps", "desc": "CIBIL score badhane ke practical steps: EMI time par, credit card usage, enquiry control — simple Hinglish guide."},
  {"href": "/blog/home-loan-vs-rent", "title": "Home Loan Ya Rent — Kya Better Hai?", "desc": "Ghar kharidna ya rent par rehna? EMI vs rent, down payment aur long-term fayda simple Hinglish me samjhein."},
  {"href": "/blog/balance-transfer-se-emi-kam", "title": "Balance Transfer Se EMI Kam Kaise Karein?", "desc": "Home/personal loan balance transfer se EMI aur interest kaise kam hota hai, kab fayda hai aur kya charges lagte hain."},
  {"href": "/blog/business-loan-documents", "title": "Business Loan Documents — Kya-Kya Lagega?", "desc": "Business loan ke liye documents checklist: ITR, GST, bank statement aur business proof, simple Hinglish guide."},
  {"href": "/blog/loan-against-property-guide", "title": "Loan Against Property — Kab Lena Chahiye?", "desc": "Loan Against Property (LAP) kya hai, kitna amount mil sakta hai, rate aur risks simple Hinglish me."},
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
      <p className="mt-3 text-lg text-slate-600">Loan aur insurance ki simple Hinglish guides — PAN India service.</p>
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
