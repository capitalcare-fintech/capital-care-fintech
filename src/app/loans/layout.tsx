import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Loans in Faridabad & Delhi NCR | Personal, Home, Business Loan | Capital Care Fintech",
  description:
    "Compare personal, home, business, education and car loans and Loan Against Property with indicative interest rates, documents and eligibility. Delhi NCR focus, service PAN India.",
  alternates: { canonical: "/loans" },
};

export default function LoansLayout({ children }: { children: ReactNode }) {
  return children;
}
