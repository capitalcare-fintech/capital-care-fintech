import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import {
  FaCar,
  FaHandHoldingHeart,
  FaHeartbeat,
  FaPlane,
  FaShieldAlt,
  FaWhatsapp,
} from "react-icons/fa";
import healthInsurance from "@/assets/health-insurance/health-insuranceForm.png";
import lifeInsurance from "@/assets/life-insurance/lifeInsurance6.png";
import motorInsurance from "@/assets/motor-insurance/motorInsurance4.jpg";
import heroInsuranceImage from "@/assets/heroSlide/insurance-image.png";
import { insurancePartners } from "@/app/partners/partners";
import { InsuranceSection, FaqTeaser, CtaBand } from "@/components/home/HomeRichSections";

type Plan = {
  title: string;
  desc: string;
  href: string;
  image: StaticImageData;
  alt: string;
  icon: typeof FaShieldAlt;
  points: string[];
};

const PLANS: Plan[] = [
  {
    title: "Health Insurance",
    desc: "Family floater, individual, senior citizen and top-up plans with cashless hospital options.",
    href: "/insurance/health-insurance",
    image: healthInsurance,
    alt: "Health insurance illustration",
    icon: FaHeartbeat,
    points: ["Cashless hospitalisation network", "Waiting-period guidance", "Claim help from our team"],
  },
  {
    title: "Life Insurance",
    desc: "Term, savings, ULIP, child and pension plans to protect family income and liabilities.",
    href: "/insurance/life-insurance",
    image: lifeInsurance,
    alt: "Life insurance illustration",
    icon: FaHandHoldingHeart,
    points: ["High cover at low premium (term)", "Child & retirement planning", "Nominee claim support"],
  },
  {
    title: "Motor Insurance",
    desc: "Comprehensive and third-party car/bike cover with zero-depreciation and roadside add-ons.",
    href: "/insurance/motor-insurance",
    image: motorInsurance,
    alt: "Motor insurance illustration",
    icon: FaCar,
    points: ["Comprehensive + third-party", "Zero-dep & roadside add-ons", "Renewal & claim assistance"],
  },
  {
    title: "Travel Insurance",
    desc: "Overseas medical, trip cancellation and baggage cover — including Schengen visa-compliant plans.",
    href: "/insurance/travel-insurance",
    image: heroInsuranceImage,
    alt: "Travel insurance illustration",
    icon: FaPlane,
    points: ["Overseas medical cover", "Trip cancellation & baggage", "Visa-mandatory plans"],
  },
];

const DOCUMENTS = [
  "Aadhaar Card, PAN Card and a recent photograph",
  "Health: medical history / reports if the insurer asks",
  "Life: income proof for high cover amounts",
  "Motor: RC copy and previous policy (for renewal / NCB)",
  "Travel: passport copy and travel dates / itinerary",
  "Nominee details for life and health policies",
];

const CLAIM_STEPS = [
  { title: "Inform us first", desc: "Call or WhatsApp 92055 59500 as soon as possible — we guide you on the insurer's process." },
  { title: "Cashless or reimbursement", desc: "Health: cashless at network hospitals. Motor/travel: survey and bills as per policy terms." },
  { title: "Submit documents", desc: "Bills, reports, FIR (if needed) and claim form — we help you keep the file complete." },
  { title: "Track till settlement", desc: "We follow up with the insurer and keep you updated till the claim is settled as per policy terms." },
];


const INSURANCE_BLOGS = [
  { href: "/blog/health-insurance-claim-reject-kyun", title: "Health Insurance Claim Reject Kyun Hota Hai?", desc: "Waiting period, non-disclosure aur room rent limit — claim reject ki asli wajah aur bachav.", tag: "Health Insurance" },
  { href: "/blog/term-insurance-kitna-cover-chahiye", title: "Term Insurance Kitna Cover Lena Chahiye? Asaan Hisaab", desc: "Income, karz aur bachcho ke kharche se apne parivar ke liye sahi cover ka hisaab.", tag: "Life Insurance" },
  { href: "/blog/motor-insurance-ncb-fayda", title: "Motor Insurance NCB — Claim Na Karne Ka Fayda Kitna?", desc: "No Claim Bonus se premium me kitni chhoot milti hai aur chhota claim kab nahi karna chahiye.", tag: "Motor Insurance" },
  { href: "/blog/travel-insurance-kyun-zaroori", title: "Travel Insurance Kyun Zaroori Hai?", desc: "Videsh me medical kharcha, trip cancellation aur baggage cover — policy lete waqt kya dekhein.", tag: "Travel Insurance" },
  { href: "/blog/health-insurance-kyun-zaroori", title: "Health Insurance Kyun Zaroori Hai?", desc: "Kitna cover chahiye aur policy lete waqt waiting period, network hospital aur exclusions kaise check karein.", tag: "Health Insurance" },
];

export default function InsuranceHubPage() {
  return (
    <main className="w-full overflow-hidden bg-white text-slate-900">
      <section className="w-full bg-linear-to-r from-[#0b3556] via-[#0e4a6e] to-teal-700 px-4 py-10 text-white md:px-6 md:py-12">
        <div className="mx-auto max-w-4xl text-center">
          <p className="cc-eyebrow text-teal-200">All Insurance, One Place</p>
          <h1 className="mt-2 text-3xl font-bold leading-tight md:text-5xl">
            Insurance for health, family, vehicle &amp; travel
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-sky-100 md:text-base">
            Compare partner insurer plans with clear benefits, exclusions, documents and claim guidance.
            Delhi NCR focus, service PAN India.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <a href="https://wa.me/919205559500" target="_blank" rel="noopener noreferrer" className="cc-btn cc-btn-light">
              <FaWhatsapp aria-hidden="true" /> WhatsApp 92055 59500
            </a>
            <Link href="/contact-us" className="cc-btn cc-btn-outline-light">Talk to Our Team</Link>
          </div>
          <nav aria-label="Insurance types" className="mt-6 flex flex-wrap justify-center gap-2">
            {PLANS.map((plan) => (
              <Link key={plan.href} href={plan.href} className="rounded-full bg-white/15 px-4 py-2 text-sm font-semibold text-white ring-1 ring-white/30 transition hover:bg-white hover:text-[#0b3556]">{plan.title}</Link>
            ))}
            <Link href="#insurance-blogs" className="rounded-full bg-orange-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-orange-400">Insurance Blogs</Link>
          </nav>
        </div>
      </section>

      <section id="insurance-plans" className="w-full scroll-mt-24 bg-linear-to-b from-teal-50/60 via-white to-sky-50/70 px-4 py-10 md:px-6 md:py-14">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 text-center">
            <p className="cc-eyebrow">Choose Your Cover</p>
            <h2 className="cc-h2 mt-2">Every insurance type, <span className="text-teal-700">explained simply</span></h2>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PLANS.map(({ title, desc, href, image, alt, icon: Icon, points }) => (
              <article key={title} className="group flex flex-col overflow-hidden rounded-3xl border border-sky-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-sky-100">
                <div className="relative h-36 overflow-hidden bg-sky-50">
                  <Image src={image} alt={alt} fill quality={75} sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" className="object-cover transition duration-300 group-hover:scale-105" />
                  <span className="absolute left-3 top-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#0b3556]/90 text-white shadow">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-lg font-bold text-slate-900">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{desc}</p>
                  <ul className="mt-3 flex-1 space-y-1.5 text-sm leading-6 text-slate-700">
                    {points.map((pt) => (
                      <li key={pt} className="flex gap-2"><span className="mt-0.5 text-teal-700">✓</span>{pt}</li>
                    ))}
                  </ul>
                  <Link href={href} className="cc-btn cc-btn-primary mt-4 w-full">Explore {title}</Link>
                </div>
              </article>
            ))}
          </div>
          <p className="mt-6 text-center text-xs leading-5 text-slate-500">
            Benefits, waiting periods, exclusions and claim settlement are as per the insurer&apos;s policy
            terms. Please read the policy document carefully before buying.
          </p>
        </div>
      </section>

      {/* Homepage insurance content: health guide (cards above already mirror homepage) */}
      <InsuranceSection showCards={false} />

      <section className="w-full px-4 py-14 md:px-6 md:py-16">
        <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-sky-100 bg-sky-50/60 p-6 md:p-8">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900">Documents usually needed</h2>
            <ul className="mt-4 space-y-3 text-sm leading-6 text-slate-700">
              {DOCUMENTS.map((d) => (
                <li key={d} className="flex gap-2"><span className="mt-1 text-teal-700">✓</span>{d}</li>
              ))}
            </ul>
            <p className="mt-4 text-xs leading-5 text-slate-500">Exact list depends on plan and insurer — our team shares the final checklist before you buy.</p>
          </div>
          <div className="rounded-3xl border border-teal-100 bg-teal-50/60 p-6 md:p-8">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900">Claim help, step by step</h2>
            <ol className="mt-4 space-y-4">
              {CLAIM_STEPS.map((s, i) => (
                <li key={s.title} className="flex gap-3">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#0b3556] text-xs font-bold text-white">{i + 1}</span>
                  <span>
                    <span className="block text-sm font-bold text-slate-900">{s.title}</span>
                    <span className="block text-sm leading-6 text-slate-600">{s.desc}</span>
                  </span>
                </li>
              ))}
            </ol>
            <div className="mt-5">
              <a href="https://wa.me/919205559500" target="_blank" rel="noopener noreferrer" className="cc-btn cc-btn-primary">
                <FaWhatsapp aria-hidden="true" /> Get Claim Help
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full bg-linear-to-b from-white to-teal-50/70 px-4 py-14 md:px-6 md:py-16">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="cc-eyebrow">Our Insurance Partners</p>
              <h2 className="cc-h2 mt-2">Insurance Partners</h2>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
                Plans from these insurers, compared for cover, premium and claim support — so you buy with clarity.
              </p>
            </div>
            <span className="rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-800">{insurancePartners.length} Partners</span>
          </div>
          <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
            {insurancePartners.map((p) => (
              <div key={p.name} className="flex flex-col items-center rounded-2xl border border-slate-100 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
                <div className="relative mb-3 h-16 w-full overflow-hidden">
                  <Image src={p.logo} alt={p.name} fill className="object-contain" quality={75} sizes="220px" />
                </div>
                <p className="text-center text-sm font-semibold text-slate-700">{p.name}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 flex justify-center">
            <Link href="/partners#insurance-partners" className="cc-btn cc-btn-secondary">View Insurance Partners</Link>
          </div>
        </div>
      </section>
<section id="insurance-blogs" className="w-full scroll-mt-24 bg-sky-50/70 px-4 py-14 md:px-6 md:py-16">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 text-center">
            <p className="cc-eyebrow">Insurance Blogs</p>
            <h2 className="cc-h2 mt-2">Insurance guides, <span className="text-teal-700">explained simply</span></h2>
            <p className="cc-lead mx-auto mt-3 max-w-2xl">Policy lene se pehle claim, cover aur NCB jaise zaroori points samajh lein.</p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {INSURANCE_BLOGS.map((post) => (
              <article key={post.href} className="flex flex-col rounded-3xl border border-sky-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
                <span className="inline-flex w-fit rounded-full bg-teal-50 px-3 py-1 text-xs font-bold text-teal-800">{post.tag}</span>
                <h3 className="mt-4 text-lg font-bold leading-snug text-slate-900">{post.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-6 text-slate-600">{post.desc}</p>
                <Link href={post.href} className="mt-4 font-bold text-teal-700 hover:text-[#0b3556]">Padhein →</Link>
              </article>
            ))}
            <article className="flex flex-col justify-center rounded-3xl bg-linear-to-br from-[#0b3556] to-teal-700 p-6 text-white shadow-sm">
              <h3 className="text-lg font-bold">Saare loan &amp; insurance blogs</h3>
              <p className="mt-2 flex-1 text-sm leading-6 text-sky-100">Simple guides on every topic — PAN India.</p>
              <Link href="/blog" className="cc-btn cc-btn-light mt-4 w-fit">All Blogs Dekhein</Link>
            </article>
          </div>
        </div>
      </section>

      <FaqTeaser />
      <CtaBand />
    </main>

  );
}
