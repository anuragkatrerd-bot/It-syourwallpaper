import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { TrustStrip } from "@/components/TrustStrip";
import { HowItWorks } from "@/components/HowItWorks";
import { RequestForm } from "@/components/RequestForm";
import { Stories } from "@/components/Stories";
import { PrivacySection } from "@/components/PrivacySection";
import { Pricing } from "@/components/Pricing";
import { FinalCTA } from "@/components/FinalCTA";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/20">
      <Header />
      <main>
        <Hero />
        <TrustStrip />
        <HowItWorks />
        <RequestForm />
        <Stories />
        <Pricing />
        <PrivacySection />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
