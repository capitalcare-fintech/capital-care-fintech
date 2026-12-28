import { HeroSlider } from "@/components/home/HeroSlider";
import { StatsSection } from "@/components/home/StatsSection";
import { ProductCards, PalwalBanner, FaqTeaser, CtaBand, InsuranceSection } from "@/components/home/HomeRichSections";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { LoanDetailSection } from "@/components/home/LoanDetailSection";
import { HowItWorks } from "@/components/home/HowItWorks";
import { InDemandLoans } from "@/components/home/InDemandLoans";
import { Reviews } from "@/components/home/Reviews";
import { Partners } from "@/components/home/Partners";
import EmiCalculatorSlider from "@/components/EmiCalculatorSlider";

export default function Home() {
  return (
    <>
      <HeroSlider />
      <StatsSection />
      <ProductCards />
      <EmiCalculatorSlider />
      <WhyChooseUs />
      <InDemandLoans />
      <PalwalBanner />
      <LoanDetailSection />
      <InsuranceSection />
      <HowItWorks />
      <FaqTeaser />
      <Reviews />
      <Partners />
      <CtaBand />
    </>
  );
}
