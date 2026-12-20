import { HeroSection } from "@/components/home/HeroSection";
import { FeaturedSpecialists } from "@/components/home/FeaturedSpecialists";
import { BrowseDepartments } from "@/components/home/BrowseDepartments";
import { HowItWorksSection } from "@/components/home/HowItWorksSection";
import { TrustMetricsSection } from "@/components/home/TrustMetricsSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <FeaturedSpecialists />
      <BrowseDepartments />
      <HowItWorksSection />
      <TrustMetricsSection />
    </>
  );
}
