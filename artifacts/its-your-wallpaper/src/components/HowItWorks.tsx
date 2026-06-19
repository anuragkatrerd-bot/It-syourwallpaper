import { content } from "@/constants/content";
import { motion } from "framer-motion";

const stepIcons = [
  // Step 1: Tell us your vision - pen writing
  <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-12 h-12">
    <rect x="8" y="10" width="36" height="44" rx="4" fill="hsl(38 60% 48% / 0.12)" stroke="hsl(38 60% 48% / 0.5)" strokeWidth="1.5"/>
    <line x1="16" y1="22" x2="36" y2="22" stroke="hsl(38 60% 48% / 0.7)" strokeWidth="2" strokeLinecap="round"/>
    <line x1="16" y1="30" x2="36" y2="30" stroke="hsl(38 60% 48% / 0.5)" strokeWidth="2" strokeLinecap="round"/>
    <line x1="16" y1="38" x2="28" y2="38" stroke="hsl(38 60% 48% / 0.5)" strokeWidth="2" strokeLinecap="round"/>
    <circle cx="48" cy="48" r="10" fill="hsl(38 60% 48% / 0.15)" stroke="hsl(38 60% 48% / 0.6)" strokeWidth="1.5"/>
    <path d="M44 48 L47 51 L52 45" stroke="hsl(38 60% 48%)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>,
  // Step 2: Share references - images
  <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-12 h-12">
    <rect x="6" y="16" width="32" height="32" rx="4" fill="hsl(38 60% 48% / 0.10)" stroke="hsl(38 60% 48% / 0.4)" strokeWidth="1.5"/>
    <rect x="14" y="24" width="32" height="32" rx="4" fill="hsl(38 60% 48% / 0.14)" stroke="hsl(38 60% 48% / 0.55)" strokeWidth="1.5"/>
    <circle cx="23" cy="34" r="4" fill="hsl(38 60% 48% / 0.4)"/>
    <path d="M14 44 L21 37 L27 43 L32 38 L46 50" stroke="hsl(38 60% 48% / 0.7)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>,
  // Step 3: Craft - brush/palette
  <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-12 h-12">
    <path d="M20 44 C16 48 12 52 10 54 C12 54 16 52 20 48" fill="hsl(38 60% 48% / 0.3)" stroke="hsl(38 60% 48% / 0.6)" strokeWidth="1.5" strokeLinecap="round"/>
    <path d="M20 44 L44 20 C46 18 50 18 52 20 C54 22 54 26 52 28 L28 52 Z" fill="hsl(38 60% 48% / 0.15)" stroke="hsl(38 60% 48% / 0.6)" strokeWidth="1.5" strokeLinejoin="round"/>
    <circle cx="48" cy="16" r="6" fill="hsl(245 40% 45% / 0.2)" stroke="hsl(245 40% 45% / 0.5)" strokeWidth="1.5"/>
  </svg>,
  // Step 4: Receive - download/device
  <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-12 h-12">
    <rect x="16" y="8" width="24" height="40" rx="4" fill="hsl(38 60% 48% / 0.10)" stroke="hsl(38 60% 48% / 0.5)" strokeWidth="1.5"/>
    <rect x="20" y="14" width="16" height="24" rx="2" fill="hsl(38 60% 48% / 0.15)"/>
    <circle cx="28" cy="44" r="2" fill="hsl(38 60% 48% / 0.6)"/>
    <path d="M28 18 L28 30 M24 26 L28 30 L32 26" stroke="hsl(38 60% 48%)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>,
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 bg-background">
      <div className="container mx-auto max-w-6xl px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl mb-4">{content.howItWorks.title}</h2>
          <div className="w-12 h-1 bg-primary/40 mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {content.howItWorks.steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-card border border-border/60 rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow duration-300 relative group flex flex-col"
            >
              <div className="mb-5">{stepIcons[i]}</div>
              <div className="flex items-center gap-3 mb-3">
                <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-primary/15 text-primary text-xs font-bold shrink-0">
                  {step.number}
                </span>
                <h3 className="text-lg font-serif font-medium leading-tight">{step.title}</h3>
              </div>
              <p className="text-muted-foreground leading-relaxed text-sm">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
