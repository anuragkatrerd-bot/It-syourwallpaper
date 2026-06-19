import { ShieldCheck, UserCheck, RefreshCw } from "lucide-react";

const items = [
  {
    icon: ShieldCheck,
    pre: "Your ideas",
    bold: "stay private",
  },
  {
    icon: UserCheck,
    pre: "",
    bold: "Human-reviewed",
    post: " requests",
  },
  {
    icon: RefreshCw,
    pre: "Refined until it",
    bold: " feels right",
  },
];

export function TrustStrip() {
  return (
    <div className="border-y border-border/50 bg-secondary/30 py-8">
      <div className="container mx-auto max-w-6xl px-4">
        <div className="flex flex-col md:flex-row justify-center items-center gap-6 md:gap-16">
          {items.map((item, i) => (
            <div key={i} className="flex items-center gap-3">
              <item.icon
                className="w-5 h-5 shrink-0"
                style={{ color: "hsl(38 55% 48%)" }}
              />
              <span className="text-sm md:text-base text-muted-foreground">
                {item.pre}
                <strong
                  className="font-semibold"
                  style={{ color: "hsl(220 20% 15%)" }}
                >
                  {item.bold}
                </strong>
                {item.post}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
