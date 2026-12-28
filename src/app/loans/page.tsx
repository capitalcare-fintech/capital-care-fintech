import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import {
  FaBriefcase,
  FaCar,
  FaExchangeAlt,
  FaGraduationCap,
  FaHome,
  FaLandmark,
  FaUserTie,
  FaWhatsapp,
} from "react-icons/fa";
import personalLoan from "@/assets/exploreProducts/personalLoan.png";
import businessLoan from "@/assets/exploreProducts/buisnessLoan.png";
import homeLoan from "@/assets/exploreProducts/homeLoan.png";
import propertyImage from "@/assets/inDemand/property.jpg";
import educationImage from "@/assets/inDemand/education.png";
import carImage from "@/assets/car-model.png";
import EmiCalculatorSlider from "@/components/EmiCalculatorSlider";
import { loanPartners } from "@/app/partners/partners";
import { InDemandLoans } from "@/components/home/InDemandLoans";
import { LoanDetailSection } from "@/components/home/LoanDetailSection";
import { HowItWorks } from "@/components/home/HowItWorks";
import { FaqTeaser, CtaBand } from "@/components/home/HomeRichSections";

type Loan = {
  title: string;
  desc: string;
  href: string;
  image: StaticImageData;
  alt: string;
  icon: typeof FaHome;
  rate: string;
};

const LOANS: Loan[] = [
  { title: "Personal Loan", desc: "For emergencies, weddings, travel and big life goals — compare options with transparent rates and no hidden charges.", href: "/loans/personal-loan", image: personalLoan, alt: "Personal loan illustration", icon: FaUserTie, rate: "9.99% onwards*" },
  { title: "Home Loan", desc: "Turn your dream home into reality with flexible tenure and guidance at every step of the process.", href: "/loans/home-loan", image: homeLoan, alt: "Home loan illustration", icon: FaHome, rate: "8.35% onwards*" },
  { title: "Business Loan", desc: "Capital to expand operations, manage cash flow or invest in new opportunities for your business.", href: "/loans/business-loan", image: businessLoan, alt: "Business loan illustration", icon: FaBriefcase, rate: "12% onwards*" },
  { title: "Loan Against Property", desc: "Unlock the value of your property for personal or business needs at competitive interest rates.", href: "/loans/loan-against-property", image: propertyImage, alt: "Loan against property illustration", icon: FaLandmark, rate: "8.95% onwards*" },
  { title: "Education Loan", desc: "Support your child's studies in India or abroad with a guided application process and clear documentation help.", href: "/blog/education-loan-process", image: educationImage, alt: "Education loan illustration", icon: FaGraduationCap, rate: "~9% onwards*" },
  { title: "Balance Transfer", desc: "Already have a home loan? Transfer it to a lower rate and reduce your EMI burden.", href: "/blog/balance-transfer-se-emi-kam", image: homeLoan, alt: "Home loan balance transfer illustration", icon: FaExchangeAlt, rate: "8.35% onwards*" },
  { title: "New Car Loan", desc: "Finance your new car with flexible tenure and options compared across banks and NBFCs.", href: "/loans/new-car-loan", image: carImage, alt: "New car loan illustration", icon: FaCar, rate: "Compare rates*" },
  { title: "Used Car Loan", desc: "Buy a pre-owned car with loan options matched to the car's age, value and your profile.", href: "/loans/used-car-loan", image: carImage, alt: "Used car loan illustration", icon: FaCar, rate: "Compare rates*" },
];

const DOCUMENTS = [
  "Aadhaar Card, PAN Card and a recent photograph",
  "Address proof (electricity bill / rent agreement)",
  "Salaried: last 3 months salary slips, 6 months bank statement, Form 16",
  "Self-employed: last 2 years ITR with computation, 1 year bank statement, business proof",
  "Property papers for home loan / Loan Against Property; admission letter for education loan",
  "Existing loan statement if you have a running loan or want a balance transfer",
];

const ELIGIBILITY = [
  "Age 18 years or above (lender-wise limits apply)",
  "Steady income — salaried or self-employed",
  "Good repayment history and a healthy credit score improve your rate",
  "Valid KYC documents and Indian residence",
  "Final eligibility, rate and amount are decided by the bank/NBFC as per their policy",
];


const LOAN_BLOGS = [
  { href: "/blog/personal-loan-reject-kyun-hota-hai", title: "Personal Loan Reject Kyun Hota Hai? Asli Wajah", desc: "FOIR, CIBIL enquiry aur job stability — reject ke asli karan aur uske baad kya karein.", tag: "Personal Loan" },
  { href: "/blog/personal-loan-eligibility", title: "Personal Loan Eligibility — Salary, CIBIL Aur Age", desc: "Salary, CIBIL score, age aur job experience kitna chahiye, simple Hinglish me.", tag: "Personal Loan" },
  { href: "/blog/home-loan-prepayment-kab-karein", title: "Home Loan Prepayment Kab Karna Samajhdari Hai?", desc: "EMI kam karein ya tenure? Bonus se prepay karne ka fayda numbers ke saath.", tag: "Home Loan" },
  { href: "/blog/business-loan-gst-documents", title: "Business Loan Ke Liye GST Documents", desc: "GSTR-3B aur GSTR-1 me kya dikhta hai aur mismatch se file kyun rukti hai.", tag: "Business Loan" },
  { href: "/blog/loan-against-property-risks", title: "Loan Against Property Ke Risks — Sirf Rate Mat Dekho", desc: "EMI miss, property value aur foreclosure risk pehle samjho, phir loan lo.", tag: "Loan Against Property" },
  { href: "/blog/education-loan-moratorium-period", title: "Education Loan Moratorium Period — EMI Kab Se?", desc: "Padhai ke dauran interest kaise badhta hai aur repayment kab shuru hoti hai.", tag: "Education Loan" },
  { href: "/blog/balance-transfer-hidden-charges", title: "Balance Transfer Ke Hidden Charges", desc: "Processing, legal aur foreclosure charges milakar transfer ka fayda hai ya nahi.", tag: "Balance Transfer" },
  { href: "/blog/cibil-score-improve-kaise-karein", title: "CIBIL Score Improve Kaise Karein? Simple Steps", desc: "EMI time par, credit card usage aur enquiry control se score kaise badhayein.", tag: "Credit Score" },
];

export default function LoansHubPage() {
  return (
    <main className="w-full overflow-hidden bg-white text-slate-900">
      <section className="w-full bg-linear-to-r from-[#0b3556] via-[#0e4a6e] to-teal-700 px-4 py-14 text-white md:px-6 md:py-16">
        <div className="mx-auto max-w-4xl text-center">
          <p className="cc-eyebrow text-teal-200">All Loans, One Place</p>
          <h1 className="mt-2 text-3xl font-bold leading-tight md:text-5xl">
            Loans for every goal — compare rates, documents &amp; eligibility
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-sky-100 md:text-base">
            Personal, home, business, education and car loans, plus Loan Against Property and balance
            transfer — compared across our bank and NBFC partners. Delhi NCR focus, service PAN India.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <a href="https://wa.me/919205559500" target="_blank" rel="noopener noreferrer" className="cc-btn cc-btn-light">
              <FaWhatsapp aria-hidden="true" /> WhatsApp 92055 59500
            </a>
            <Link href="/credit-score" className="cc-btn cc-btn-outline-light">
              Check Credit Score Help
            </Link>
          </div>
        </div>
      </section>

      <section className="w-full bg-linear-to-b from-sky-50/80 via-white to-teal-50/60 px-4 py-14 md:px-6 md:py-16">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 text-center">
            <p className="cc-eyebrow">Choose Your Loan</p>
            <h2 className="cc-h2 mt-2">Every loan type, <span className="text-teal-700">with its rate</span></h2>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {LOANS.map(({ title, desc, href, image, alt, icon: Icon, rate }) => (
              <article key={title} className="group flex flex-col overflow-hidden rounded-3xl border border-sky-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-sky-100">
                <div className="relative h-36 overflow-hidden bg-sky-50">
                  <Image src={image} alt={alt} fill quality={75} sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" className="object-cover transition duration-300 group-hover:scale-105" />
                  <span className="absolute left-3 top-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#0b3556]/90 text-white shadow">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-lg font-bold text-slate-900">{title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-6 text-slate-600">{desc}</p>
                  <p className="mt-3 inline-flex w-fit rounded-full bg-teal-50 px-3 py-1 text-sm font-bold text-teal-800">Interest from {rate}</p>
                  <Link href={href} className="cc-btn cc-btn-primary mt-4 w-full">Explore {title}</Link>
                </div>
              </article>
            ))}
          </div>
          <p className="mt-6 text-center text-xs leading-5 text-slate-500">
            * Rates indicative, subject to bank/NBFC approval and profile. Final rate, amount and approval
            depend on eligibility and lender policy — not guaranteed.
          </p>
        </div>
      </section>

      <EmiCalculatorSlider />

      {/* Homepage loan content */}
      <InDemandLoans />
      <LoanDetailSection />

      <section className="w-full px-4 py-14 md:px-6 md:py-16">
        <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-sky-100 bg-sky-50/60 p-6 md:p-8">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900">Documents usually needed</h2>
            <ul className="mt-4 space-y-3 text-sm leading-6 text-slate-700">
              {DOCUMENTS.map((d) => (
                <li key={d} className="flex gap-2"><span className="mt-1 text-teal-700">✓</span>{d}</li>
              ))}
            </ul>
            <p className="mt-4 text-xs leading-5 text-slate-500">Exact list depends on loan type and lender — our team shares the final checklist before you apply.</p>
          </div>
          <div className="rounded-3xl border border-teal-100 bg-teal-50/60 p-6 md:p-8">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900">Basic eligibility</h2>
            <ul className="mt-4 space-y-3 text-sm leading-6 text-slate-700">
              {ELIGIBILITY.map((e) => (
                <li key={e} className="flex gap-2"><span className="mt-1 text-teal-700">✓</span>{e}</li>
              ))}
            </ul>
            <div className="mt-5 flex flex-wrap gap-3">
              <a href="https://wa.me/919205559500" target="_blank" rel="noopener noreferrer" className="cc-btn cc-btn-primary">
                <FaWhatsapp aria-hidden="true" /> Check My Eligibility
              </a>
              <Link href="/contact-us" className="cc-btn cc-btn-secondary">Contact Us</Link>
            </div>
          </div>
        </div>
      </section>

      <HowItWorks />

      <section className="w-full bg-linear-to-b from-white to-sky-50/70 px-4 py-14 md:px-6 md:py-16">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="cc-eyebrow">Our Lending Partners</p>
              <h2 className="cc-h2 mt-2">Loan Partners</h2>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
                We compare offers from these banks and NBFCs so you can choose the rate and tenure that fit you.
              </p>
            </div>
            <span className="rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-800">{loanPartners.length} Partners</span>
          </div>
          <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
            {loanPartners.map((p) => (
              <div key={p.name} className="flex flex-col items-center rounded-2xl border border-slate-100 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
                <div className="relative mb-3 h-16 w-full overflow-hidden">
                  <Image src={p.logo} alt={p.name} fill className="object-contain" quality={75} sizes="220px" />
                </div>
                <p className="text-center text-sm font-semibold text-slate-700">{p.name}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 flex justify-center">
            <Link href="/partners#loan-partners" className="cc-btn cc-btn-secondary">View Loan Partners</Link>
          </div>
        </div>
      </section>
<section id="loan-blogs" className="w-full scroll-mt-24 bg-sky-50/70 px-4 py-14 md:px-6 md:py-16">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 text-center">
            <p className="cc-eyebrow">Loan Blogs</p>
            <h2 className="cc-h2 mt-2">Loan guides, <span className="text-teal-700">explained simply</span></h2>
            <p className="cc-lead mx-auto mt-3 max-w-2xl">Apply karne se pehle eligibility, documents, rate aur charges samajh lein.</p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {LOAN_BLOGS.map((post) => (
              <article key={post.href} className="flex flex-col rounded-3xl border border-sky-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
                <span className="inline-flex w-fit rounded-full bg-teal-50 px-3 py-1 text-xs font-bold text-teal-800">{post.tag}</span>
                <h3 className="mt-4 text-lg font-bold leading-snug text-slate-900">{post.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-6 text-slate-600">{post.desc}</p>
                <Link href={post.href} className="mt-4 font-bold text-teal-700 hover:text-[#0b3556]">Padhein →</Link>
              </article>
            ))}
          </div>
          <div className="mt-8 text-center"><Link href="/blog" className="cc-btn cc-btn-secondary">All Blogs Dekhein</Link></div>
        </div>
      </section>

      <FaqTeaser />
      <CtaBand />
    </main>

  );
}
