export const RATE_DISCLAIMER =
  "Rates indicative, subject to bank/NBFC approval and profile. Final rate, charges and approval depend on eligibility, credit profile and lender policy — no rate or approval is guaranteed.";

export default function LoanRateNote({ label, rate }: { label: string; rate: string }) {
  return (
    <section className="w-full px-4 py-8 md:px-10 lg:px-16" aria-label={`${label} indicative interest rate`}>
      <div className="mx-auto max-w-5xl rounded-3xl bg-linear-to-r from-[#0b3556] to-teal-700 px-6 py-8 text-center text-white shadow-lg">
        <p className="text-xs font-bold uppercase tracking-widest text-teal-200">{label} — Indicative Interest Rate</p>
        <p className="mt-2 text-3xl font-extrabold md:text-4xl">{rate} <span className="text-lg font-semibold text-sky-100">onwards*</span></p>
        <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-sky-50/90">
          Compare starting rates across our bank and NBFC partners and choose the best option for your profile.
          Balance transfer options for home loans are also available from 8.35% onwards*.
        </p>
        <p className="mx-auto mt-3 max-w-2xl text-xs leading-5 text-sky-100/75">* {RATE_DISCLAIMER}</p>
      </div>
    </section>
  );
}
