import Link from "next/link";

type Variant = "health" | "life" | "motor" | "travel";

const DATA: Record<Variant, {
  title: string; intro: string; benefits: string[]; types: string[]; documents: string[]; faqs: { q: string; a: string }[];
}> = {
  health: {
    title: "Health Insurance — Detailed Guide",
    intro: "Health insurance helps pay hospital and treatment costs so a medical emergency does not disturb your savings. We compare plans from partner insurers, explain waiting periods, room-rent limits and cashless hospital networks, and help you at claim time.",
    benefits: ["Cashless treatment at network hospitals (as per policy terms)", "Hospitalisation, day-care procedures and ambulance cover options", "Pre- and post-hospitalisation expenses in many plans", "Annual health check-up and no-claim bonus options", "Tax benefits may apply under Section 80D, as per prevailing law"],
    types: ["Individual health policy", "Family floater (spouse, children, parents)", "Senior citizen plans", "Top-up / super top-up for extra cover at lower premium", "Critical illness cover for specified illnesses"],
    documents: ["KYC: Aadhaar / PAN and address proof", "Age proof of all members", "Medical history / past reports if asked by insurer", "Nominee details and bank details for reimbursement claims"],
    faqs: [
      { q: "What is a waiting period?", a: "Some illnesses and pre-existing conditions are covered only after a specified period. We explain this before you buy so there are no surprises." },
      { q: "Cashless or reimbursement claim?", a: "At a network hospital, cashless approval is requested before/at admission. Elsewhere, you pay first and claim reimbursement with bills and reports. We guide you on documents in both cases." },
      { q: "How much cover should I take?", a: "It depends on family size, age, city and existing employer cover. Talk to us on WhatsApp 92055 59500 for a practical recommendation." },
    ],
  },
  life: {
    title: "Life Insurance — Detailed Guide",
    intro: "Life insurance protects your family's income and goals if something happens to you. We help you choose between pure protection (term) and savings-linked plans based on your income, liabilities and family needs — without pressure.",
    benefits: ["Financial protection for spouse, children and dependent parents", "Cover for home loan and other liabilities", "Optional riders: accidental, critical illness, waiver of premium (plan-specific)", "Maturity / money-back benefits in savings and ULIP plans (market-linked where applicable)", "Tax benefits may apply under Sections 80C and 10(10D), as per prevailing law"],
    types: ["Term insurance — high cover at low premium", "Whole life plans", "Endowment / money-back plans", "ULIP (insurance + market investment)", "Child and retirement/pension plans"],
    documents: ["KYC: Aadhaar / PAN, address and age proof", "Income proof (salary slips / ITR) for higher cover", "Medical tests if required by insurer", "Nominee details and bank details"],
    faqs: [
      { q: "Term plan or savings plan?", a: "If your goal is maximum family protection at low cost, term insurance usually fits. Savings/ULIP plans combine cover with returns but cost more. We compare both openly." },
      { q: "How much life cover do I need?", a: "A common starting point is 10–15 times annual income, adjusted for loans and goals. We calculate it with you." },
      { q: "Will you help my family at claim time?", a: "Yes. We guide nominees on claim intimation and documents with the insurer. Claim approval is as per policy terms and insurer verification." },
    ],
  },
  motor: {
    title: "Motor Insurance — Detailed Guide",
    intro: "Motor insurance is mandatory for third-party liability and essential to protect your car or bike from accident, theft and damage costs. We compare comprehensive plans, IDV and add-ons, and help with renewals and claims.",
    benefits: ["Third-party liability cover as required by law", "Own-damage cover for accident, fire, theft and natural calamities (comprehensive plans)", "Cashless repairs at network garages (insurer-specific)", "No-claim bonus up to 50% for claim-free years", "Add-ons: zero depreciation, engine protection, roadside assistance, return to invoice"],
    types: ["Third-party only policy", "Comprehensive policy (third-party + own damage)", "Standalone own-damage policy", "Car, two-wheeler and commercial vehicle plans"],
    documents: ["RC (registration certificate) copy", "Previous policy copy for renewal / NCB", "KYC of owner", "For claims: FIR if required, photos, repair estimate and bills"],
    faqs: [
      { q: "What is IDV?", a: "Insured Declared Value is the maximum amount payable on total loss/theft. Keeping IDV realistic avoids under-insurance." },
      { q: "My policy expired — can I renew?", a: "Yes, usually after vehicle inspection if there is a break. Message us on WhatsApp 92055 59500 and we will arrange it." },
      { q: "How do I claim after an accident?", a: "Inform the insurer promptly, take photos, and use a network garage for cashless repair where available. We guide you step by step." },
    ],
  },
  travel: {
    title: "Travel Insurance — Detailed Guide",
    intro: "Travel insurance covers medical emergencies abroad, trip cancellation, baggage loss and delays. It is often mandatory for Schengen and other visas. Ask us before your trip and we will arrange a suitable plan.",
    benefits: ["Overseas medical treatment and evacuation cover", "Trip cancellation / interruption benefits", "Loss or delay of baggage and passport assistance", "Personal liability cover in many plans"],
    types: ["Single-trip international plans", "Multi-trip annual plans", "Domestic travel plans", "Student travel insurance"],
    documents: ["Passport copy", "Travel dates and destination", "KYC and nominee details"],
    faqs: [
      { q: "Is travel insurance mandatory?", a: "For Schengen visas and some countries, yes. Even where optional, overseas medical costs can be very high, so cover is strongly recommended." },
      { q: "When should I buy?", a: "As soon as tickets are booked, so cancellation benefits apply from the start." },
    ],
  },
};

export default function InsuranceDetails({ variant }: { variant: Variant }) {
  const d = DATA[variant];
  return (
    <section className="w-full bg-linear-to-b from-white to-sky-50/70 px-4 py-14 md:px-10 lg:px-16" aria-label={d.title}>
      <div className="mx-auto max-w-6xl">
        <h2 className="text-2xl font-bold text-slate-900 md:text-3xl">{d.title}</h2>
        <p className="mt-3 max-w-3xl text-base leading-7 text-slate-600">{d.intro}</p>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {[
            { h: "Key Benefits", items: d.benefits },
            { h: "Types of Cover", items: d.types },
            { h: "Documents Needed", items: d.documents },
          ].map((col) => (
            <article key={col.h} className="rounded-3xl border border-sky-100 bg-white p-6 shadow-sm">
              <h3 className="text-lg font-bold text-[#0b3556]">{col.h}</h3>
              <ul className="mt-3 space-y-2 text-sm leading-6 text-slate-600">
                {col.items.map((i) => <li key={i} className="flex gap-2"><span className="text-teal-700">✓</span>{i}</li>)}
              </ul>
            </article>
          ))}
        </div>
        <div className="mt-8 rounded-3xl border border-teal-100 bg-teal-50/70 p-6">
          <h3 className="text-lg font-bold text-[#0b3556]">Claim Help</h3>
          <p className="mt-2 text-sm leading-6 text-slate-700">
            At claim time, message us on WhatsApp <a className="font-semibold text-teal-800" href="https://wa.me/919205559500">92055 59500</a> —
            we help with claim intimation, document checklist and follow-up with the insurer. Claim approval and amount are
            subject to policy terms, exclusions and insurer verification. Please read the policy wording carefully before buying.
          </p>
        </div>
        <div className="mt-8 space-y-3">
          {d.faqs.map((f) => (
            <details key={f.q} className="rounded-2xl border border-sky-100 bg-white p-5 shadow-sm">
              <summary className="cursor-pointer list-none font-semibold text-slate-900">{f.q}<span className="float-right text-teal-700">+</span></summary>
              <p className="mt-3 text-sm leading-6 text-slate-600">{f.a}</p>
            </details>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="https://wa.me/919205559500" target="_blank" rel="noopener noreferrer" className="cc-btn cc-btn-primary">Get Insurance Guidance on WhatsApp</a>
          <Link href="/contact-us" className="cc-btn cc-btn-secondary">Contact Us</Link>
        </div>
      </div>
    </section>
  );
}
