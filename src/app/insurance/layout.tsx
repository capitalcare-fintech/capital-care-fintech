import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Insurance in Faridabad & Delhi NCR | Health, Life, Motor, Travel | Capital Care Fintech",
  description:
    "Health, life, motor and travel insurance with clear benefits, documents and claim help from partner insurers. Delhi NCR focus, service PAN India.",
  alternates: { canonical: "/insurance" },
};

export default function InsuranceLayout({ children }: { children: ReactNode }) {
  return children;
}
