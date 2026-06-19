import { content } from "@/constants/content";
import { Check } from "lucide-react";

export function Pricing() {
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
              className={`bg-card border ${i === 1 ? 'border-primary/40 shadow-md relative' : 'border-border/60 shadow-sm'} rounded-3xl p-8 flex flex-col`}
            >
              {i === 1 && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary text-primary-foreground px-4 py-1 rounded-full text-xs font-medium tracking-wide">
                  MOST POPULAR
                </div>
              )}
              <h3 className="text-2xl font-serif mb-2">{pkg.name}</h3>
              <p className="text-sm text-muted-foreground mb-8 min-h-[40px]">{pkg.description}</p>
              
              <ul className="space-y-4 mb-8 flex-1">
                {pkg.features.map((feature, j) => (
                  <li key={j} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-primary shrink-0" />
                    <span className="text-sm font-medium">{feature}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-auto pt-6 border-t border-border/50 text-center">
                <span className="text-sm font-medium text-muted-foreground">{content.pricing.cta}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
