import { content } from "@/constants/content";
import { ShieldCheck } from "lucide-react";

export function PrivacySection() {
  return (
    <section id="privacy" className="py-24 bg-card">
      <div className="container mx-auto max-w-4xl px-4">
        <div className="flex flex-col md:flex-row gap-12 items-center">
          <div className="md:w-1/3 flex justify-center">
            <div className="w-32 h-32 rounded-full bg-secondary/50 flex items-center justify-center">
              <ShieldCheck className="w-16 h-16 text-primary/70" />
            </div>
          </div>
          
          <div className="md:w-2/3 space-y-6">
            <h2 className="text-3xl font-serif">{content.privacy.headline}</h2>
            <p className="text-lg text-muted-foreground">{content.privacy.body}</p>
            
            <ul className="space-y-4 pt-4">
              {content.privacy.bullets.map((bullet, i) => (
                <li key={i} className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary/60 mt-2 shrink-0"></div>
                  <span className="text-foreground/90">{bullet}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
