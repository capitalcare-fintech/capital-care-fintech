import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Personal Loan in Faridabad & Delhi NCR",
  description:
    "Apply for a personal loan in Faridabad, Delhi NCR, Gurugram and Noida. Compare rates and EMI, check eligibility quickly, subject to bank/NBFC approval.",
  keywords: [
    "personal loan in faridabad",
    "personal loan in delhi ncr",
    "personal loan",
    "instant personal loan",
    "personal loan online",
    "quick personal loan",
    "salary loan",
    "unsecured personal loan",
    "personal loan interest rate",
    "personal loan eligibility",
    "best personal loan in india",
    "apply personal loan online",
    "low interest personal loan",
    "personal loan emi calculator",
  ],
  alternates: {
    canonical: "https://www.capitalcarefintech.com/loans/personal-loan",
  },
  openGraph: {
    title: "Personal Loan in Faridabad & Delhi NCR | Capital Care Fintech",
    description:
      "Get quick personal loan eligibility check with flexible tenure and transparent charges.",
    url: "https://www.capitalcarefintech.com/loans/personal-loan",
    siteName: "Capital Care Fintech",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Personal Loan in Faridabad & Delhi NCR | Capital Care Fintech",
    description:
      "Apply for a personal loan online with quick eligibility checks and easy documentation.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function PersonalLoanLayout({
  children,
}: {
  children: ReactNode;
}) {
  return children;
}
