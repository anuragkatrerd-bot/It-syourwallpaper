import { content } from "@/constants/content";
import { Button } from "@/components/ui/button";
import { ShieldCheck } from "lucide-react";

export function PrivacyCTA() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative overflow-hidden">
      <div className="grid grid-cols-1 md:grid-cols-2 min-h-[480px]">

        {/* Left: Privacy */}
        <div id="privacy" className="bg-card border-r border-border/40 py-20 px-10 md:px-14 flex flex-col justify-center">
          <div className="flex items-center gap-3 mb-6">
            <div
              className="w-10 h-10 rounded-full flex items-center justify-center shrink-0"
              style={{ background: "hsl(38 55% 48% / 0.12)" }}
            >
              <ShieldCheck className="w-5 h-5" style={{ color: "hsl(38 55% 48%)" }} />
            </div>
            <span
              className="text-xs font-bold uppercase tracking-widest"
              style={{ color: "hsl(38 55% 48%)" }}
            >
              Privacy
            </span>
          </div>
          <h2 className="text-2xl md:text-3xl font-serif mb-4 leading-snug">
            A <strong style={{ color: "hsl(225 45% 32%)" }}>safe space</strong> for your thoughts and references.
          </h2>
          <p className="mb-7 leading-relaxed" style={{ color: "hsl(220 10% 45%)" }}>
            Some wallpapers are <strong className="font-semibold text-foreground">deeply personal</strong> — connected to your goals, memories, or emotions.
            We treat every request with <strong className="font-semibold text-foreground">care and discretion.</strong>
          </p>
          <ul className="space-y-3">
            {content.privacy.bullets.map((bullet, i) => (
              <li key={i} className="flex items-start gap-3">
                <div
                  className="w-1.5 h-1.5 rounded-full mt-2 shrink-0"
                  style={{ background: "hsl(38 55% 48% / 0.7)" }}
                />
                <span className="text-sm leading-relaxed text-foreground/85">{bullet}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Right: Final CTA */}
        <div className="bg-secondary/30 py-20 px-10 md:px-14 flex flex-col justify-center relative overflow-hidden">
          <div
            className="absolute -bottom-20 -right-20 w-72 h-72 rounded-full blur-3xl pointer-events-none"
            style={{ background: "hsl(225 45% 32% / 0.08)" }}
          />
          <div className="relative z-10">
            <p
              className="text-xs font-bold uppercase tracking-widest mb-4"
              style={{ color: "hsl(38 55% 48%)" }}
            >
              Your Screen
            </p>
            <h2 className="text-2xl md:text-3xl font-serif mb-5 leading-snug">
              Your screen should{" "}
              <strong style={{ color: "hsl(225 45% 32%)" }}>feel like yours.</strong>
            </h2>
            <p className="mb-8 leading-relaxed" style={{ color: "hsl(220 10% 45%)" }}>
              Start with a <strong className="font-semibold text-foreground">thought, a feeling,</strong> a memory, or a reference.
              We'll help shape it into something you'll{" "}
              <strong className="font-semibold text-foreground">want to see every day.</strong>
            </p>
            <Button
              onClick={() => scrollTo("request")}
              size="lg"
              className="rounded-full px-8 py-6 text-base shadow-md hover:shadow-lg transition-all duration-300 w-fit"
              style={{
                background: "hsl(225 45% 32%)",
                color: "white",
              }}
              data-testid="button-final-cta"
            >
              {content.finalCTA.button}
            </Button>
          </div>
        </div>

      </div>
    </section>
  );
}
