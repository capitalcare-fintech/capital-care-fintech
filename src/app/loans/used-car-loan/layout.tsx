import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Used Car Loan in Faridabad & Delhi NCR",
  description:
    "Used and second-hand car loans in Faridabad and Delhi NCR with flexible EMI options and quick documentation support.",
  keywords: [
    "used car loan in faridabad",
    "used car loan in delhi ncr",
    "used car loan",
    "second hand car loan",
    "pre owned car loan",
    "used car finance",
    "car loan for used car",
    "used car loan interest rate",
    "used car loan emi",
    "used vehicle loan",
    "apply used car loan online",
    "old car loan",
    "best used car loan",
    "used car loan documents",
  ],
  alternates: {
    canonical: "https://www.capitalcarefintech.com/loans/used-car-loan",
  },
  openGraph: {
    title: "Used Car Loan in Faridabad & Delhi NCR | Capital Care Fintech",
    description:
      "Finance your pre-owned car with flexible EMI and transparent used car loan processing.",
    url: "https://www.capitalcarefintech.com/loans/used-car-loan",
    siteName: "Capital Care Fintech",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Used Car Loan in Faridabad & Delhi NCR | Capital Care Fintech",
    description: "Apply for second hand car loan online with easy eligibility and documentation.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function UsedCarLoanLayout({ children }: { children: ReactNode }) {
  return children;
}
