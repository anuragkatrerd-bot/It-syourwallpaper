import { content } from "@/constants/content";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Pricing() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="pricing" className="py-24 bg-background">
      <div className="container mx-auto max-w-6xl px-4">
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl mb-4 font-serif">{content.pricing.title}</h2>
          <p className="text-lg text-muted-foreground">{content.pricing.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {content.pricing.packages.map((pkg, i) => (
            <div
              key={i}
              className={`bg-card border ${i === 1 ? "border-primary/40 shadow-md relative" : "border-border/60 shadow-sm"} rounded-3xl p-8 flex flex-col`}
            >
              {i === 1 && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary text-primary-foreground px-4 py-1 rounded-full text-xs font-medium tracking-wide whitespace-nowrap">
                  BEST VALUE
                </div>
              )}

              <h3 className="text-2xl font-serif mb-1">{pkg.name}</h3>
              <p className="text-sm text-muted-foreground mb-3 min-h-[36px]">{pkg.description}</p>

              {/* Price badge */}
              <div className="mb-6">
                {pkg.price ? (
                  <div className="flex items-baseline gap-1">
                    <span className="text-3xl font-bold text-foreground">{pkg.price}</span>
                    {pkg.wallpapers && (
                      <span className="text-sm text-muted-foreground ml-2">{pkg.wallpapers}</span>
                    )}
                  </div>
                ) : (
                  <span className="text-base font-medium text-muted-foreground italic">{pkg.priceNote}</span>
                )}
              </div>

              <ul className="space-y-3 mb-8 flex-1">
                {pkg.features.map((feature, j) => (
                  <li key={j} className="flex items-start gap-3">
                    <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              <Button
                onClick={() => scrollTo("request")}
                variant={i === 1 ? "default" : "outline"}
                className="w-full rounded-full"
                data-testid={`button-pricing-${i}`}
              >
                {i === 2 ? "Discuss Requirement" : "Request This"}
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
