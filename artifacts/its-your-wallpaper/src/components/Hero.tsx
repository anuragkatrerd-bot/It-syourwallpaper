import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

function WallpaperMockup() {
  return (
    <div className="relative w-full max-w-sm mx-auto" style={{ aspectRatio: "4/5" }}>
      {/* Back card — tilted */}
      <div
        className="absolute inset-0 rounded-3xl border border-border/60 shadow-lg"
        style={{
          transform: "rotate(4deg) translateY(8px)",
          background: "linear-gradient(145deg, hsl(225 45% 32% / 0.08) 0%, hsl(38 55% 48% / 0.12) 100%)",
        }}
      >
        <svg viewBox="0 0 300 400" className="w-full h-full rounded-3xl opacity-60" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="bgGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="hsl(225,45%,32%)" stopOpacity="0.15"/>
              <stop offset="100%" stopColor="hsl(38,55%,48%)" stopOpacity="0.2"/>
            </linearGradient>
          </defs>
          <rect width="300" height="400" fill="url(#bgGrad1)" rx="24"/>
          {/* Abstract mountain silhouette */}
          <path d="M0 320 L60 200 L120 260 L180 140 L240 220 L300 180 L300 400 L0 400Z"
            fill="hsl(225,45%,32%)" opacity="0.12"/>
          <path d="M0 360 L80 260 L150 310 L220 230 L300 280 L300 400 L0 400Z"
            fill="hsl(38,55%,48%)" opacity="0.15"/>
          <circle cx="220" cy="80" r="40" fill="hsl(38,55%,48%)" opacity="0.15"/>
        </svg>
      </div>

      {/* Middle card — slightly tilted */}
      <div
        className="absolute inset-0 rounded-3xl border border-border/50 shadow-xl overflow-hidden"
        style={{
          transform: "rotate(-2.5deg) translateY(4px)",
          background: "hsl(35 18% 98%)",
        }}
      >
        <svg viewBox="0 0 300 400" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="bgGrad2" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="hsl(225,45%,32%)" stopOpacity="0.06"/>
              <stop offset="100%" stopColor="hsl(38,55%,48%)" stopOpacity="0.10"/>
            </linearGradient>
            <radialGradient id="glow2" cx="70%" cy="30%" r="50%">
              <stop offset="0%" stopColor="hsl(38,55%,48%)" stopOpacity="0.18"/>
              <stop offset="100%" stopColor="hsl(38,55%,48%)" stopOpacity="0"/>
            </radialGradient>
          </defs>
          <rect width="300" height="400" fill="url(#bgGrad2)" rx="24"/>
          <rect width="300" height="400" fill="url(#glow2)" rx="24"/>
          {/* Flowing lines */}
          <path d="M-20 200 Q75 150 150 200 Q225 250 320 190"
            stroke="hsl(225,45%,32%)" strokeOpacity="0.2" strokeWidth="1.5" fill="none"/>
          <path d="M-20 230 Q75 180 150 230 Q225 280 320 220"
            stroke="hsl(225,45%,32%)" strokeOpacity="0.12" strokeWidth="1" fill="none"/>
          <path d="M-20 260 Q75 210 150 260 Q225 310 320 250"
            stroke="hsl(38,55%,48%)" strokeOpacity="0.18" strokeWidth="1" fill="none"/>
          <circle cx="200" cy="90" r="55" fill="hsl(38,55%,48%)" opacity="0.08"/>
          <circle cx="200" cy="90" r="30" fill="hsl(38,55%,48%)" opacity="0.1"/>
          {/* Goal text line placeholders */}
          <rect x="30" y="50" width="80" height="6" rx="3" fill="hsl(225,45%,32%)" opacity="0.25"/>
          <rect x="30" y="64" width="120" height="4" rx="2" fill="hsl(220,20%,15%)" opacity="0.10"/>
          <rect x="30" y="74" width="90" height="4" rx="2" fill="hsl(220,20%,15%)" opacity="0.08"/>
        </svg>
      </div>

      {/* Front card — the main phone screen */}
      <div
        className="absolute inset-0 rounded-3xl shadow-2xl overflow-hidden border border-border/30"
        style={{ background: "hsl(35 18% 98%)" }}
      >
        <svg viewBox="0 0 300 400" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="skyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="hsl(225,45%,92%)" stopOpacity="1"/>
              <stop offset="60%" stopColor="hsl(38,55%,93%)" stopOpacity="1"/>
              <stop offset="100%" stopColor="hsl(35,18%,98%)" stopOpacity="1"/>
            </linearGradient>
            <radialGradient id="sunGrad" cx="75%" cy="28%" r="30%">
              <stop offset="0%" stopColor="hsl(38,55%,75%)" stopOpacity="0.7"/>
              <stop offset="50%" stopColor="hsl(38,55%,70%)" stopOpacity="0.2"/>
              <stop offset="100%" stopColor="hsl(38,55%,48%)" stopOpacity="0"/>
            </radialGradient>
            <linearGradient id="mountainGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="hsl(225,45%,40%)" stopOpacity="0.5"/>
              <stop offset="100%" stopColor="hsl(225,45%,32%)" stopOpacity="0.8"/>
            </linearGradient>
            <linearGradient id="mountainGrad2" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="hsl(225,45%,55%)" stopOpacity="0.3"/>
              <stop offset="100%" stopColor="hsl(225,45%,42%)" stopOpacity="0.5"/>
            </linearGradient>
          </defs>
          {/* Sky */}
          <rect width="300" height="400" fill="url(#skyGrad)" rx="24"/>
          {/* Sun glow */}
          <ellipse cx="225" cy="112" rx="90" ry="90" fill="url(#sunGrad)"/>
          {/* Sun */}
          <circle cx="225" cy="110" r="22" fill="hsl(38,55%,68%)" opacity="0.85"/>
          {/* Far mountains */}
          <path d="M-10 300 L50 200 L100 240 L160 170 L220 230 L280 180 L310 210 L310 400 L-10 400Z"
            fill="url(#mountainGrad2)"/>
          {/* Near mountains */}
          <path d="M-10 340 L40 250 L90 290 L150 220 L200 270 L250 230 L310 260 L310 400 L-10 400Z"
            fill="url(#mountainGrad)"/>
          {/* Mist layer */}
          <rect x="0" y="310" width="300" height="50" fill="hsl(35,18%,98%)" opacity="0.25" rx="0"/>
          <rect x="0" y="350" width="300" height="50" fill="hsl(35,18%,98%)" opacity="0.4" rx="0"/>
          {/* Phone status bar dots */}
          <circle cx="150" cy="16" r="4" fill="hsl(220,20%,15%)" opacity="0.15"/>
          <rect x="20" y="12" width="30" height="6" rx="3" fill="hsl(220,20%,15%)" opacity="0.1"/>
          <rect x="250" y="12" width="30" height="6" rx="3" fill="hsl(220,20%,15%)" opacity="0.1"/>

          {/* Large typography overlay — the wallpaper IS the message */}
          {/* Soft scrim so text reads cleanly — REMOVED per user request */}
          {/* <rect x="0" y="140" width="300" height="130" fill="hsl(225,45%,20%)" opacity="0.28" rx="0"/> */}
 
          {/* Small label */}
          <text
            x="150" y="172"
            textAnchor="middle"
            fontFamily="'Plus Jakarta Sans', sans-serif"
            fontSize="12"
            fontWeight="600"
            letterSpacing="1"
            fill="hsl(38,55%,32%)"
            opacity="0.9"
          >
            this is place of
          </text>
 
          {/* Big "Your" -> "your wallpaper" */}
          <text
            x="150" y="218"
            textAnchor="middle"
            fontFamily="'Playfair Display', serif"
            fontSize="36"
            fontWeight="700"
            fontStyle="italic"
            fill="hsl(225,45%,32%)"
            opacity="0.95"
          >
            your wallpaper
          </text>
 
          {/* "Wallpaper." -> "not ours" */}
          <text
            x="150" y="254"
            textAnchor="middle"
            fontFamily="'Playfair Display', serif"
            fontSize="24"
            fontWeight="400"
            fill="hsl(225,45%,32%)"
            opacity="0.80"
            letterSpacing="1"
          >
            not ours
          </text>
 
          {/* Gold underline accent */}
          <rect x="110" y="262" width="80" height="2" rx="1" fill="hsl(38,55%,72%)" opacity="0.8"/>
        </svg>
      </div>
    </div>
  );
}

export function Hero() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative overflow-hidden pt-10 pb-8 sm:pt-16 sm:pb-12 md:pt-24 md:pb-20 lg:pt-32 lg:pb-28">
      <div className="container mx-auto max-w-6xl px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-2xl"
          >
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl leading-[1.1] mb-4 md:mb-6 text-foreground">
              What's the{" "}
              <span className="text-indigo font-serif italic">wallpaper</span>{" "}
              you've{" "}
              <strong className="font-bold not-italic" style={{ color: "hsl(225 45% 32%)" }}>always wanted</strong>{" "}
              but{" "}
              <span className="text-gold">never found?</span>
            </h1>
            <p className="text-base md:text-lg lg:text-xl text-muted-foreground mb-6 md:mb-8 leading-relaxed max-w-lg">
              Share your{" "}
              <strong className="font-semibold text-foreground">idea, mood, story,</strong>{" "}
              or reference images. We'll understand your vision and create a wallpaper that feels{" "}
              <strong className="font-semibold text-foreground">truly yours.</strong>
            </p>
            <div className="flex flex-row sm:flex-row items-center gap-3">
              <Button
                onClick={() => scrollTo("request")}
                size="lg"
                className="flex-1 sm:flex-none rounded-full bg-primary hover:bg-primary/90 text-primary-foreground px-6 sm:px-8 py-5 sm:py-6 text-sm sm:text-base shadow-md hover:shadow-lg transition-all duration-300"
                data-testid="button-hero-primary"
              >
                Share Your Vision
              </Button>
              <Button
                onClick={() => scrollTo("how-it-works")}
                variant="outline"
                size="lg"
                className="flex-1 sm:flex-none rounded-full px-6 sm:px-8 py-5 sm:py-6 text-sm sm:text-base border-border hover:bg-secondary/50 transition-all duration-300"
                data-testid="button-hero-secondary"
              >
                How It Works
              </Button>
            </div>
          </motion.div>

          {/* Mockup — hidden on mobile to reduce scroll, visible md+ */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
            className="hidden md:flex relative md:h-[420px] lg:h-[520px] items-center justify-center"
          >
            <WallpaperMockup />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
