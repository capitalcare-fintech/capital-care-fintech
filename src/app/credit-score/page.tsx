"use client";

import { useState } from "react";
import Link from "next/link";

const WHATSAPP_NUMBER = "919205559500";

export default function CreditScorePage() {
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [city, setCity] = useState("");
  const [loanType, setLoanType] = useState("Personal Loan");
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return setError("Please enter your name.");
    if (!/^[6-9]\d{9}$/.test(mobile.replace(/\D/g, "").slice(-10)))
      return setError("Please enter a valid 10-digit mobile number.");
    if (!consent)
      return setError("Please give consent so our team can contact you.");
    setError("");
    const text = [
      "Hi Capital Care Fintech, I want help checking my official credit score and loan eligibility.",
      `Name: ${name.trim()}`,
      `Mobile: ${mobile.trim()}`,
      city.trim() ? `City: ${city.trim()}` : null,
      `Interested in: ${loanType}`,
    ]
      .filter(Boolean)
      .join("\n");
    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener,noreferrer",
    );
    setSubmitted(true);
  };

  const inputClass =
    "w-full rounded-lg border border-slate-300 px-4 py-3 text-base focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-100";

  return (
    <div className="min-h-screen bg-linear-to-b from-sky-50 to-white px-4 py-12">
      <div className="mx-auto max-w-3xl">
        <div className="text-center">
          <p className="cc-eyebrow">Credit Score Help</p>
          <h1 className="cc-h2 mt-2">Check Your Credit Score &amp; Loan Eligibility</h1>
          <p className="cc-lead mt-3">
            Share your details and our team will help you check your official credit score
            (CIBIL / Experian / CRIF) and understand which loan options you may be eligible for.
          </p>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {[
            ["1. Share details", "Name, mobile number and the loan you are planning."],
            ["2. Team guides you", "We help you check your official bureau score with your consent."],
            ["3. Compare options", "See indicative rates from our loan partners before you apply."],
          ].map(([title, body]) => (
            <div key={title} className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
              <h2 className="font-bold text-slate-900">{title}</h2>
              <p className="mt-1 text-sm leading-6 text-slate-600">{body}</p>
            </div>
          ))}
        </div>

        <form
          onSubmit={handleSubmit}
          className="mt-8 rounded-2xl border border-slate-100 bg-white p-6 shadow-lg md:p-8"
        >
          <h2 className="text-2xl font-bold text-slate-900">Request a callback</h2>
          <p className="mt-1 text-sm leading-6 text-slate-600">
            Submitting opens WhatsApp with your details filled in — just press send there.
          </p>

          {error && (
            <div className="mt-5 rounded-lg border-l-4 border-red-600 bg-red-50 p-4 text-red-700">
              {error}
            </div>
          )}
          {submitted && !error && (
            <div className="mt-5 rounded-lg border-l-4 border-teal-600 bg-teal-50 p-4 text-teal-900">
              WhatsApp should have opened with your details. Press send there and our team
              will get back to you.
            </div>
          )}

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <div>
              <label htmlFor="cs-name" className="mb-2 block text-sm font-medium text-slate-700">
                Full Name
              </label>
              <input
                id="cs-name"
                className={inputClass}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                autoComplete="name"
              />
            </div>
            <div>
              <label htmlFor="cs-mobile" className="mb-2 block text-sm font-medium text-slate-700">
                Mobile Number (WhatsApp)
              </label>
              <input
                id="cs-mobile"
                className={inputClass}
                value={mobile}
                onChange={(e) => setMobile(e.target.value)}
                placeholder="9876543210"
                inputMode="tel"
                autoComplete="tel"
              />
            </div>
            <div>
              <label htmlFor="cs-city" className="mb-2 block text-sm font-medium text-slate-700">
                City
              </label>
              <input
                id="cs-city"
                className={inputClass}
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="e.g. Faridabad"
                autoComplete="address-level2"
              />
            </div>
            <div>
              <label htmlFor="cs-loan" className="mb-2 block text-sm font-medium text-slate-700">
                I am planning a
              </label>
              <select
                id="cs-loan"
                className={inputClass}
                value={loanType}
                onChange={(e) => setLoanType(e.target.value)}
              >
                {[
                  "Personal Loan",
                  "Home Loan",
                  "Business Loan",
                  "Loan Against Property",
                  "Education Loan",
                  "Car Loan",
                  "Balance Transfer",
                  "Not sure yet",
                ].map((option) => (
                  <option key={option}>{option}</option>
                ))}
              </select>
            </div>
          </div>

          <label className="mt-5 flex items-start gap-3 text-sm leading-6 text-slate-600">
            <input
              type="checkbox"
              className="mt-1 h-4 w-4"
              checked={consent}
              onChange={(e) => setConsent(e.target.checked)}
            />
            <span>
              I agree that Capital Care Fintech may contact me on call/WhatsApp about my
              credit score and loan eligibility.
            </span>
          </label>

          <button type="submit" className="cc-btn cc-btn-primary mt-6 w-full">
            Continue on WhatsApp
          </button>

          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
              "Hi Capital Care Fintech, I want help checking my official credit score.",
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="cc-btn cc-btn-secondary mt-3 w-full"
          >
            WhatsApp 92055 59500
          </a>
        </form>

        <div className="mt-8 rounded-2xl bg-slate-50 p-5 text-sm leading-6 text-slate-600">
          <p>
            <strong className="text-slate-800">Please note:</strong> Capital Care Fintech is
            not a credit bureau. We do not generate or display a credit score on this page.
            Your official score is maintained by bureaus such as CIBIL, Experian, Equifax and
            CRIF High Mark, and can only be checked through official bureau channels with your
            consent. Our team will guide you through that process and help you understand how
            your score affects loan eligibility. Loan approval and interest rates are subject
            to bank/NBFC approval and your profile.
          </p>
          <p className="mt-3">
            Want to improve your score first? Read our guide:{" "}
            <Link href="/blog/cibil-score-improve-kaise-karein" className="font-semibold text-teal-700 underline">
              CIBIL score improve kaise karein
            </Link>
            .
          </p>
        </div>
      </div>
    </div>
  );
}
