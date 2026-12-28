import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Travel Insurance in Faridabad & Delhi NCR | Capital Care Fintech",
  description:
    "Travel insurance for international and domestic trips — overseas medical cover, trip cancellation, baggage loss and visa-mandatory plans. Service across Delhi NCR and PAN India.",
  alternates: { canonical: "/insurance/travel-insurance" },
};

export default function TravelInsuranceLayout({ children }: { children: ReactNode }) {
  return children;
}
