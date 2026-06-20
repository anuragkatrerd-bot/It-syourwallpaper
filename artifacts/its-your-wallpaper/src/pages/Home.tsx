import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { TrustStrip } from "@/components/TrustStrip";
import { HowItWorks } from "@/components/HowItWorks";
import { RequestForm } from "@/components/RequestForm";
import { Testimonials } from "@/components/Testimonials";
import { Pricing } from "@/components/Pricing";
import { PrivacyCTA } from "@/components/PrivacyCTA";
import { Footer } from "@/components/Footer";
import { FloatingCloud } from "@/components/FloatingCloud";
import { CursorFollower } from "@/components/CursorFollower";
import { AuthProvider } from "@/context/AuthProvider";
import { PageLoader } from "@/components/PageLoader";
import { useState } from "react";

export default function Home() {
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);

  return (
    <AuthProvider>
      <div className="min-h-screen bg-background text-foreground selection:bg-primary/20">
        <PageLoader />
        <CursorFollower />
        <Header />
        <main>
          <Hero />
          <TrustStrip />
          <HowItWorks />
          <RequestForm selectedPlan={selectedPlan} onResetPlan={() => setSelectedPlan(null)} />
          <Testimonials />
          <Pricing onSelectPlan={setSelectedPlan} />
          <PrivacyCTA />
        </main>
        <Footer />
        <FloatingCloud />
      </div>
    </AuthProvider>
  );
}
