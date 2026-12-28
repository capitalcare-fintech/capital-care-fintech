import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import {
  FaBriefcase,
  FaCar,
  FaGraduationCap,
  FaHandHoldingHeart,
  FaHeartbeat,
  FaHome,
  FaLandmark,
  FaMapMarkerAlt,
  FaShieldAlt,
  FaUserTie,
  FaWhatsapp,
} from "react-icons/fa";
import personalLoan from "@/assets/exploreProducts/personalLoan.png";
import businessLoan from "@/assets/exploreProducts/buisnessLoan.png";
import homeLoan from "@/assets/exploreProducts/homeLoan.png";
import propertyImage from "@/assets/inDemand/property.jpg";
import educationImage from "@/assets/inDemand/education.png";
import healthInsurance from "@/assets/health-insurance/health-insuranceForm.png";
import lifeInsurance from "@/assets/life-insurance/lifeInsurance6.png";
import motorInsurance from "@/assets/motor-insurance/motorInsurance4.jpg";

type Product = {
  title: string;
  desc: string;
  href: string;
  image: StaticImageData;
  alt: string;
  icon: typeof FaHome;
  rate?: string;
};

const PRODUCTS: Product[] = [
  { title: "Personal Loan", desc: "For emergencies, weddings, travel and big life goals — compare options with transparent rates and no hidden charges.", href: "/loans/personal-loan", image: personalLoan, alt: "Personal loan illustration", icon: FaUserTie, rate: "9.99% onwards*" },
  { title: "Home Loan", desc: "Turn your dream home into reality with flexible tenure and guidance at every step of the process.", href: "/loans/home-loan", image: homeLoan, alt: "Home loan illustration", icon: FaHome, rate: "8.35% onwards*" },
  { title: "Business Loan", desc: "Capital to expand operations, manage cash flow or invest in new opportunities for your business.", href: "/loans/business-loan", image: businessLoan, alt: "Business loan illustration", icon: FaBriefcase, rate: "12% onwards*" },
  { title: "Loan Against Property", desc: "Unlock the value of your property for personal or business needs at competitive interest rates.", href: "/loans/loan-against-property", image: propertyImage, alt: "Loan against property illustration", icon: FaLandmark, rate: "8.95% onwards*" },
  { title: "Education Loan", desc: "Support your child's studies with a guided application process and clear documentation help.", href: "/blog/education-loan-process", image: educationImage, alt: "Education loan illustration", icon: FaGraduationCap, rate: "9% onwards* (approx.)" },
  { title: "Health Insurance", desc: "Comprehensive health coverage for you and your family with cashless hospitalisation options.", href: "/insurance/health-insurance", image: healthInsurance, alt: "Health insurance illustration", icon: FaHeartbeat },
  { title: "Life Insurance", desc: "Financial protection for your loved ones with flexible plans and long-term benefits.", href: "/insurance/life-insurance", image: lifeInsurance, alt: "Life insurance illustration", icon: FaHandHoldingHeart },
  { title: "Motor Insurance", desc: "Protect your vehicle against accidents, theft and damages with comprehensive motor plans.", href: "/insurance/motor-insurance", image: motorInsurance, alt: "Motor insurance illustration", icon: FaCar },
];

export function ProductCards() {
  return (
    <section className="w-full bg-linear-to-b from-sky-50/80 via-white to-teal-50/60 px-4 py-14 md:px-6 md:py-16">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 text-center">
          <p className="cc-eyebrow">Loans &amp; Insurance</p>
          <h2 className="cc-h2 mt-2">Everything you need, <span className="text-teal-700">under one roof</span></h2>
          <p className="cc-lead mx-auto mt-3 max-w-2xl">
            From personal and home loans to health, life and motor insurance — compare options from our
            lending and insurance partners, with expert guidance and service across India.
          </p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PRODUCTS.map(({ title, desc, href, image, alt, icon: Icon, rate }) => (
            <article
              key={title}
              className="group flex flex-col overflow-hidden rounded-3xl border border-sky-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-sky-100"
            >
              <div className="relative h-36 overflow-hidden bg-sky-50">
                <Image src={image} alt={alt} fill quality={75} sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" className="object-cover transition duration-300 group-hover:scale-105" />
                <span className="absolute left-3 top-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#0b3556]/90 text-white shadow">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="text-lg font-bold text-slate-900">{title}</h3>
                <p className="mt-2 flex-1 text-sm leading-6 text-slate-600">{desc}</p>
                {rate ? <p className="mt-3 inline-flex w-fit rounded-full bg-teal-50 px-3 py-1 text-sm font-bold text-teal-800">Interest from {rate}</p> : null}
                <Link href={href} className="cc-btn cc-btn-primary mt-4 w-full">
                  Explore {title}
                </Link>
              </div>
            </article>
          ))}
        </div>
        <p className="mt-6 text-center text-xs leading-5 text-slate-500">* Rates indicative, subject to bank/NBFC approval and profile. Home loan balance transfer from 8.35% onwards*. Final rate and approval depend on eligibility and lender policy — not guaranteed.</p>
      </div>
    </section>
  );
}

export function PalwalBanner() {
  return (
    <section className="w-full px-4 py-14 md:px-6 md:py-16">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-linear-to-r from-[#0b3556] via-[#0e4a6e] to-teal-700 px-6 py-10 text-white shadow-xl shadow-sky-200 md:px-12 md:py-14">
        <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-teal-300/20 blur-2xl" />
        <div className="pointer-events-none absolute -bottom-20 left-1/3 h-56 w-56 rounded-full bg-sky-300/20 blur-3xl" />
        <div className="relative grid items-center gap-8 md:grid-cols-[1.4fr_1fr]">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-orange-500 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-white">
              <FaMapMarkerAlt aria-hidden="true" /> Coming Soon to Palwal
            </p>
            <h2 className="mt-4 text-[28px] font-bold leading-tight tracking-tight md:text-4xl">
              पलवल, हम आ रहे हैं! <span className="text-teal-200">अब दूरी खत्म।</span>
            </h2>
            <p className="mt-3 max-w-xl text-base leading-7 text-sky-50/90">
              The distance is no more between us — Capital Care Fintech is opening in Palwal, bringing
              loans and insurance assistance closer to you. Our primary focus is Delhi NCR, with service
              across India.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="https://wa.me/919205559500" target="_blank" rel="noopener noreferrer" className="cc-btn cc-btn-light">
                <FaWhatsapp className="h-5 w-5 text-teal-700" aria-hidden="true" /> Chat on WhatsApp
              </a>
              <Link href="/contact-us" className="cc-btn cc-btn-outline-light">Contact Us</Link>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-md overflow-hidden rounded-3xl border-4 border-white/25 shadow-2xl">
            <Image src="/assets/palwal-coming-soon.jpg" alt="Capital Care Fintech coming soon to Palwal — famous Palwal landmark" width={800} height={1000} quality={80} sizes="(max-width: 768px) 100vw, 420px" className="h-auto w-full object-cover" />
          </div>
        </div>
      </div>
    </section>
  );
}

const FAQS = [
  {
    q: "Which loans and insurance can I get through Capital Care Fintech?",
    a: "Personal, home, business and education loans, loan against property, balance transfer, and health, life and motor insurance — with options compared across our bank, NBFC and insurance partners.",
  },
  {
    q: "Do you serve customers outside Faridabad?",
    a: "Yes. Our primary focus is Delhi NCR — Faridabad, Gurugram, Noida and Palwal — and we provide service across India (PAN India).",
  },
  {
    q: "How do I start my application?",
    a: "Choose your product on this page or message us on WhatsApp at 92055 59500. Our team will check your eligibility and guide you through the documents needed.",
  },
  {
    q: "Is loan approval guaranteed?",
    a: "No. Approvals, interest rates and disbursal are subject to the bank/NBFC's eligibility checks and final verification. We help you compare options and apply with complete documentation.",
  },
];

export function FaqTeaser() {
  const faqSchema = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: FAQS.map(({q,a}) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) };
  return (
    <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
    <section className="w-full bg-linear-to-b from-white to-sky-50/70 px-4 py-14 md:px-6 md:py-16">
      <div className="mx-auto max-w-4xl">
        <div className="mb-10 text-center">
          <p className="cc-eyebrow">Common Questions</p>
          <h2 className="cc-h2 mt-2">Frequently Asked Questions</h2>
          <p className="cc-lead mx-auto mt-3 max-w-xl">Quick answers before you apply. Still unsure? Talk to our team on WhatsApp.</p>
        </div>
        <div className="space-y-3">
          {FAQS.map(({ q, a }) => (
            <details key={q} className="group rounded-2xl border border-sky-100 bg-white p-5 shadow-sm open:shadow-md">
              <summary className="cursor-pointer list-none text-base font-semibold text-slate-900 marker:hidden">
                {q}
                <span className="float-right text-teal-700 transition group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 text-sm leading-6 text-slate-600">{a}</p>
            </details>
          ))}
        </div>
        <div className="mt-8 text-center">
          <Link href="/blog" className="cc-btn cc-btn-secondary">Read our loan guides on the blog</Link>
        </div>
      </div>
    </section>
    </>
  );
}

export function CtaBand() {
  return (
    <section className="w-full px-4 py-14 md:px-6 md:py-16">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-linear-to-r from-teal-700 via-[#0e4a6e] to-[#0b3556] px-6 py-10 text-center text-white shadow-xl shadow-sky-200 md:px-12 md:py-14">
        <div className="pointer-events-none absolute -left-16 -top-16 h-56 w-56 rounded-full bg-sky-300/20 blur-2xl" />
        <div className="relative">
          <h2 className="text-[28px] font-bold leading-tight tracking-tight md:text-4xl">
            Ready to check your eligibility?
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-base leading-7 text-sky-50/90">
            Talk to Capital Care Fintech today — loans and insurance assistance across India, with our
            primary focus on Delhi NCR including Faridabad, Gurugram, Noida and Palwal.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <a href="https://wa.me/919205559500" target="_blank" rel="noopener noreferrer" className="cc-btn cc-btn-light">
              <FaWhatsapp className="h-5 w-5 text-teal-700" aria-hidden="true" /> WhatsApp 92055 59500
            </a>
            <Link href="/contact-us" className="cc-btn cc-btn-outline-light">Contact Us</Link>
          </div>
          <p className="mt-4 text-xs text-sky-100/70">Approvals are subject to bank/NBFC eligibility and verification.</p>
        </div>
      </div>
    </section>
  );
}

import InsuranceDetails from "@/components/insurance/InsuranceDetails";

export function InsuranceSection({ showCards = true }: { showCards?: boolean } = {}) {
  const items = [
    { title: "Health Insurance", desc: "Family floater, individual, senior citizen and top-up plans with cashless hospital options, waiting-period guidance and claim help.", href: "/insurance/health-insurance" },
    { title: "Life Insurance", desc: "Term, savings, ULIP, child and pension plans to protect family income and liabilities, with nominee claim support.", href: "/insurance/life-insurance" },
    { title: "Motor Insurance", desc: "Comprehensive and third-party car/bike cover, zero-depreciation and roadside add-ons, renewal and claim assistance.", href: "/insurance/motor-insurance" },
    { title: "Travel Insurance", desc: "Overseas medical, trip cancellation and baggage cover — including Schengen visa-compliant plans. Ask us before you travel.", href: "/insurance/travel-insurance" },
  ];
  return (
    <section id="insurance" className="w-full scroll-mt-24 bg-linear-to-b from-teal-50/60 via-white to-sky-50/70 px-4 py-14 md:px-6 md:py-16">
      {showCards ? (
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 text-center">
          <p className="cc-eyebrow">Insurance, Explained Simply</p>
          <h2 className="cc-h2 mt-2">Protect health, family, vehicle <span className="text-teal-700">&amp; travel</span></h2>
          <p className="cc-lead mx-auto mt-3 max-w-2xl">Compare partner insurer plans with clear benefits, exclusions, documents and claim guidance — service across India.</p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((i) => (
            <article key={i.title} className="flex flex-col rounded-3xl border border-sky-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
              <FaShieldAlt className="h-8 w-8 text-teal-700" aria-hidden="true" />
              <h3 className="mt-4 text-lg font-bold text-slate-900">{i.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-6 text-slate-600">{i.desc}</p>
              <Link href={i.href} className="cc-btn cc-btn-primary mt-4 w-full">Explore {i.title}</Link>
            </article>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/insurance" className="cc-btn cc-btn-primary">All Insurance Plans Dekhein</Link>
          <Link href="/insurance#insurance-blogs" className="cc-btn cc-btn-secondary">Insurance Blogs Padhein</Link>
        </div>
      </div>
      ) : null}
      <InsuranceDetails variant="health" />
    </section>
  );
}
