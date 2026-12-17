import Contact from "@/components/home/Contact";
import Eligibility from "@/components/home/Eligibility";
import Hero from "@/components/home/Hero";
import HowItWorks from "@/components/home/HowItWorks";
import ImpactStats from "@/components/home/ImpactStats";
import UrgentRequests from "@/components/home/UrgentRequests";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ImpactStats />
      <HowItWorks />
      <UrgentRequests />
      <Eligibility />
      <Contact />
    </>
  );
}
