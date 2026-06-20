import { content } from "@/constants/content";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";

interface PricingProps {
  onSelectPlan?: (planName: string) => void;
}

export function Pricing({ onSelectPlan }: PricingProps) {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="pricing" className="py-12 md:py-20 lg:py-24 bg-background">
      <div className="container mx-auto max-w-6xl px-4">
        <div className="text-center mb-8 md:mb-14 max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl mb-4 font-serif">
            Simple, <strong style={{ color: "hsl(225 45% 32%)" }}>honest</strong> pricing.
          </h2>
          <p className="text-lg" style={{ color: "hsl(220 10% 45%)" }}>
            Pay only for what you need. <strong className="font-semibold text-foreground">No subscriptions,</strong> no hidden fees.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6 lg:gap-8">
          {content.pricing.packages.map((pkg, i) => (
            <div
              key={i}
              className={`bg-card border rounded-2xl md:rounded-3xl p-5 md:p-7 lg:p-8 flex flex-col ${
                i === 1 ? "shadow-md relative" : "shadow-sm"
              }`}
              style={{
                borderColor: i === 1 ? "hsl(225 45% 32% / 0.35)" : "hsl(225 12% 91%)",
              }}
            >
              {i === 1 && (
                <div
                  className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 px-4 py-1 rounded-full text-xs font-bold tracking-wide whitespace-nowrap text-white"
                  style={{ background: "hsl(38 55% 48%)" }}
                >
                  BEST VALUE
                </div>
              )}

              <h3 className="text-lg md:text-xl lg:text-2xl font-serif mb-1" style={{ color: "hsl(225 45% 32%)" }}>
                {pkg.name}
              </h3>
              <p className="text-xs md:text-sm mb-3 md:mb-4 min-h-[28px] md:min-h-[36px]" style={{ color: "hsl(220 10% 45%)" }}>
                {pkg.description}
              </p>

              <div className="mb-6">
                {pkg.price ? (
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-bold text-foreground">{pkg.price}</span>
                    {pkg.wallpapers && (
                      <span
                        className="text-sm font-semibold px-2 py-0.5 rounded-full"
                        style={{
                          background: "hsl(38 55% 48% / 0.12)",
                          color: "hsl(38 55% 48%)",
                        }}
                      >
                        {pkg.wallpapers}
                      </span>
                    )}
                  </div>
                ) : (
                  <span
                    className="text-base font-medium italic"
                    style={{ color: "hsl(225 45% 32%)" }}
                  >
                    {pkg.priceNote}
                  </span>
                )}
              </div>

              <ul className="space-y-3 mb-8 flex-1">
                {pkg.features.map((feature, j) => (
                  <li key={j} className="flex items-start gap-3">
                    <Check className="w-4 h-4 shrink-0 mt-0.5" style={{ color: "hsl(38 55% 48%)" }} />
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              <Button
                onClick={() => {
                  if (onSelectPlan) onSelectPlan(pkg.name);
                  scrollTo("request");
                }}
                variant={i === 1 ? "default" : "outline"}
                className="w-full rounded-full"
                style={i === 1 ? { background: "hsl(225 45% 32%)", color: "white" } : {}}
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
