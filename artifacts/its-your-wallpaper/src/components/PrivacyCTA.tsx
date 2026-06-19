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
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5 text-primary" />
            </div>
            <span className="text-xs font-semibold uppercase tracking-widest text-primary">Privacy</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-serif mb-4 leading-snug">{content.privacy.headline}</h2>
          <p className="text-muted-foreground mb-7 leading-relaxed">{content.privacy.body}</p>
          <ul className="space-y-3">
            {content.privacy.bullets.map((bullet, i) => (
              <li key={i} className="flex items-start gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-primary/60 mt-2 shrink-0" />
                <span className="text-sm text-foreground/90 leading-relaxed">{bullet}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Right: Final CTA */}
        <div className="bg-secondary/30 py-20 px-10 md:px-14 flex flex-col justify-center relative overflow-hidden">
          {/* Decorative blob */}
          <div className="absolute -bottom-20 -right-20 w-72 h-72 rounded-full bg-primary/10 blur-3xl pointer-events-none" />
          <div className="relative z-10">
            <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-4">Your Screen</p>
            <h2 className="text-2xl md:text-3xl font-serif mb-5 leading-snug">{content.finalCTA.headline}</h2>
            <p className="text-muted-foreground mb-8 leading-relaxed">{content.finalCTA.subheadline}</p>
            <Button
              onClick={() => scrollTo("request")}
              size="lg"
              className="rounded-full bg-foreground text-background hover:bg-foreground/90 px-8 py-6 text-base shadow-md hover:shadow-lg transition-all duration-300 w-fit"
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
