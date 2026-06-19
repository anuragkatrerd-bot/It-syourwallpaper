import { content } from "@/constants/content";
import { CheckCircle2 } from "lucide-react";

export function TrustStrip() {
  return (
    <div className="border-y border-border/50 bg-secondary/30 py-8">
      <div className="container mx-auto max-w-6xl px-4">
        <div className="flex flex-col md:flex-row justify-center items-center gap-6 md:gap-12">
          {content.trustStrip.map((text, i) => (
            <div key={i} className="flex items-center gap-3 text-muted-foreground">
              <CheckCircle2 className="w-5 h-5 text-primary/70" />
              <span className="font-medium text-sm md:text-base">{text}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
