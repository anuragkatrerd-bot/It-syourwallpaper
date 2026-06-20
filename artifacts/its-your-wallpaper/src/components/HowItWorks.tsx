import { content } from "@/constants/content";
import { motion } from "framer-motion";

const stepIcons = [
  <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 md:w-12 md:h-12">
    <rect x="8" y="10" width="36" height="44" rx="4" fill="hsl(225 45% 32% / 0.08)" stroke="hsl(225 45% 32% / 0.35)" strokeWidth="1.5"/>
    <line x1="16" y1="22" x2="36" y2="22" stroke="hsl(225 45% 32% / 0.6)" strokeWidth="2" strokeLinecap="round"/>
    <line x1="16" y1="30" x2="36" y2="30" stroke="hsl(225 45% 32% / 0.35)" strokeWidth="2" strokeLinecap="round"/>
    <line x1="16" y1="38" x2="28" y2="38" stroke="hsl(225 45% 32% / 0.35)" strokeWidth="2" strokeLinecap="round"/>
    <circle cx="48" cy="48" r="10" fill="hsl(38 55% 48% / 0.12)" stroke="hsl(38 55% 48% / 0.5)" strokeWidth="1.5"/>
    <path d="M44 48 L47 51 L52 45" stroke="hsl(38 55% 48%)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>,
  <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 md:w-12 md:h-12">
    <rect x="6" y="16" width="32" height="32" rx="4" fill="hsl(225 45% 32% / 0.07)" stroke="hsl(225 45% 32% / 0.3)" strokeWidth="1.5"/>
    <rect x="14" y="24" width="32" height="32" rx="4" fill="hsl(225 45% 32% / 0.11)" stroke="hsl(225 45% 32% / 0.4)" strokeWidth="1.5"/>
    <circle cx="23" cy="34" r="4" fill="hsl(38 55% 48% / 0.4)"/>
    <path d="M14 44 L21 37 L27 43 L32 38 L46 50" stroke="hsl(38 55% 48% / 0.7)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>,
  <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 md:w-12 md:h-12">
    <path d="M20 44 C16 48 12 52 10 54 C12 54 16 52 20 48" fill="hsl(38 55% 48% / 0.3)" stroke="hsl(38 55% 48% / 0.6)" strokeWidth="1.5" strokeLinecap="round"/>
    <path d="M20 44 L44 20 C46 18 50 18 52 20 C54 22 54 26 52 28 L28 52 Z" fill="hsl(225 45% 32% / 0.1)" stroke="hsl(225 45% 32% / 0.45)" strokeWidth="1.5" strokeLinejoin="round"/>
    <circle cx="48" cy="16" r="6" fill="hsl(38 55% 48% / 0.15)" stroke="hsl(38 55% 48% / 0.5)" strokeWidth="1.5"/>
  </svg>,
  <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 md:w-12 md:h-12">
    <rect x="16" y="8" width="24" height="40" rx="4" fill="hsl(225 45% 32% / 0.08)" stroke="hsl(225 45% 32% / 0.35)" strokeWidth="1.5"/>
    <rect x="20" y="14" width="16" height="24" rx="2" fill="hsl(225 45% 32% / 0.12)"/>
    <circle cx="28" cy="44" r="2" fill="hsl(38 55% 48% / 0.6)"/>
    <path d="M28 18 L28 30 M24 26 L28 30 L32 26" stroke="hsl(38 55% 48%)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>,
];

const stepHighlights: React.ReactNode[] = [
  <><strong className="font-semibold" style={{ color: "hsl(225 45% 32%)" }}>Tell us</strong> your vision</>,
  <>Share <strong className="font-semibold" style={{ color: "hsl(225 45% 32%)" }}>references</strong></>,
  <>We <strong className="font-semibold" style={{ color: "hsl(38 55% 48%)" }}>craft</strong> your wallpaper</>,
  <>Receive <strong className="font-semibold" style={{ color: "hsl(38 55% 48%)" }}>and refine</strong></>,
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-12 md:py-20 lg:py-24 bg-background">
      <div className="container mx-auto max-w-6xl px-4">
        <div className="text-center mb-8 md:mb-14">
          <h2 className="text-2xl md:text-3xl lg:text-4xl mb-4">{content.howItWorks.title}</h2>
          <div className="w-12 h-1 mx-auto rounded-full" style={{ background: "hsl(38 55% 48% / 0.5)" }}></div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6 lg:gap-8">
          {content.howItWorks.steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-card border border-border/60 rounded-2xl p-4 md:p-6 lg:p-8 shadow-sm hover:shadow-md transition-shadow duration-300 relative group flex flex-col"
            >
              <div className="mb-3 md:mb-5">{stepIcons[i]}</div>
              <div className="flex items-center gap-2 md:gap-3 mb-2 md:mb-3">
                <span
                  className="inline-flex items-center justify-center w-6 h-6 md:w-7 md:h-7 rounded-full text-xs font-bold shrink-0"
                  style={{
                    background: "hsl(225 45% 32% / 0.1)",
                    color: "hsl(225 45% 32%)",
                  }}
                >
                  {step.number}
                </span>
                <h3 className="text-sm md:text-base lg:text-lg font-serif font-medium leading-tight">
                  {stepHighlights[i]}
                </h3>
              </div>
              <p className="text-muted-foreground leading-relaxed text-xs md:text-sm hidden sm:block">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
