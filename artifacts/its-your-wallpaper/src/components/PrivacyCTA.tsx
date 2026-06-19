import { content } from "@/constants/content";
import { Button } from "@/components/ui/button";
import { ShieldCheck } from "lucide-react";

function CtaBackground() {
  return (
    <svg
      viewBox="0 0 600 480"
      xmlns="http://www.w3.org/2000/svg"
      className="absolute inset-0 w-full h-full"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="ctaSky" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="hsl(225,45%,22%)" />
          <stop offset="45%" stopColor="hsl(225,40%,30%)" />
          <stop offset="100%" stopColor="hsl(225,35%,38%)" />
        </linearGradient>
        <radialGradient id="ctaMoon" cx="72%" cy="22%" r="20%">
          <stop offset="0%" stopColor="hsl(38,55%,82%)" stopOpacity="0.9" />
          <stop offset="50%" stopColor="hsl(38,55%,70%)" stopOpacity="0.25" />
          <stop offset="100%" stopColor="hsl(38,55%,60%)" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="ctaGlow" cx="50%" cy="80%" r="60%">
          <stop offset="0%" stopColor="hsl(38,55%,48%)" stopOpacity="0.15" />
          <stop offset="100%" stopColor="hsl(38,55%,48%)" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="ctaMountain1" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="hsl(225,45%,28%)" stopOpacity="0.9" />
          <stop offset="100%" stopColor="hsl(225,45%,20%)" stopOpacity="1" />
        </linearGradient>
        <linearGradient id="ctaMountain2" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="hsl(225,40%,35%)" stopOpacity="0.7" />
          <stop offset="100%" stopColor="hsl(225,42%,24%)" stopOpacity="0.9" />
        </linearGradient>
      </defs>

      {/* Deep indigo night sky */}
      <rect width="600" height="480" fill="url(#ctaSky)" />
      {/* Moon glow */}
      <ellipse cx="432" cy="106" rx="120" ry="96" fill="url(#ctaMoon)" />
      {/* Crescent moon */}
      <circle cx="432" cy="104" r="28" fill="hsl(38,55%,80%)" opacity="0.82" />
      <circle cx="445" cy="96" r="22" fill="hsl(225,45%,24%)" opacity="0.9" />

      {/* Stars */}
      {[
        [60,40],[130,25],[200,55],[300,20],[380,48],[480,30],[540,60],
        [90,90],[170,75],[260,100],[350,80],[510,95],[45,130],[140,115],
        [320,135],[440,120],[580,105],[20,160],[240,150],[560,145],
      ].map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r={i % 3 === 0 ? 1.5 : 1} fill="white" opacity={0.3 + (i % 4) * 0.1} />
      ))}

      {/* Bottom horizon glow */}
      <ellipse cx="300" cy="480" rx="350" ry="120" fill="url(#ctaGlow)" />

      {/* Far mountains */}
      <path d="M-20 380 L80 260 L160 310 L260 220 L360 290 L460 230 L560 280 L620 260 L620 480 L-20 480Z"
        fill="url(#ctaMountain2)" />
      {/* Near mountains */}
      <path d="M-20 420 L60 320 L130 360 L220 280 L310 340 L400 285 L490 330 L580 295 L620 320 L620 480 L-20 480Z"
        fill="url(#ctaMountain1)" />

      {/* Subtle mist at base */}
      <rect x="0" y="430" width="600" height="50" fill="hsl(225,45%,18%)" opacity="0.4" />
    </svg>
  );
}

export function PrivacyCTA() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative overflow-hidden">
      <div className="grid grid-cols-1 md:grid-cols-2 min-h-[480px]">

        {/* Left: Privacy */}
        <div id="privacy" className="bg-card border-r border-border/40 py-10 md:py-16 lg:py-20 px-6 md:px-10 lg:px-14 flex flex-col justify-center">
          <div className="flex items-center gap-3 mb-6">
            <div
              className="w-10 h-10 rounded-full flex items-center justify-center shrink-0"
              style={{ background: "hsl(38 55% 48% / 0.12)" }}
            >
              <ShieldCheck className="w-5 h-5" style={{ color: "hsl(38 55% 48%)" }} />
            </div>
            <span className="text-xs font-bold uppercase tracking-widest" style={{ color: "hsl(38 55% 48%)" }}>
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
                <div className="w-1.5 h-1.5 rounded-full mt-2 shrink-0" style={{ background: "hsl(38 55% 48% / 0.7)" }} />
                <span className="text-sm leading-relaxed text-foreground/85">{bullet}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Right: Final CTA with wallpaper background */}
        <div className="relative overflow-hidden flex flex-col justify-center py-10 md:py-16 lg:py-20 px-6 md:px-10 lg:px-14">
          {/* SVG wallpaper background */}
          <CtaBackground />

          {/* Dark overlay for text readability */}
          <div className="absolute inset-0 bg-gradient-to-br from-black/30 via-black/20 to-transparent pointer-events-none" />

          {/* Content */}
          <div className="relative z-10">
            <p className="text-xs font-bold uppercase tracking-widest mb-4" style={{ color: "hsl(38 55% 75%)" }}>
              Your Screen
            </p>
            <h2 className="text-2xl md:text-3xl font-serif mb-5 leading-snug text-white">
              Your screen should{" "}
              <strong style={{ color: "hsl(38 55% 78%)" }}>feel like yours.</strong>
            </h2>
            <p className="mb-8 leading-relaxed text-white/75">
              Start with a <strong className="font-semibold text-white/90">thought, a feeling,</strong> a memory, or a reference.
              We'll help shape it into something you'll{" "}
              <strong className="font-semibold text-white/90">want to see every day.</strong>
            </p>
            <Button
              onClick={() => scrollTo("request")}
              size="lg"
              className="rounded-full px-8 py-6 text-base shadow-lg hover:shadow-xl transition-all duration-300 w-fit border border-white/20"
              style={{ background: "hsl(38 55% 48%)", color: "white" }}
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
