import { content } from "@/constants/content";
import { motion } from "framer-motion";

export function Stories() {
  return (
    <section id="stories" className="py-24 bg-secondary/20 border-y border-border/30">
      <div className="container mx-auto max-w-6xl px-4">
        <div className="max-w-2xl mb-16">
          <h2 className="text-3xl md:text-4xl mb-4">{content.stories.title}</h2>
          <p className="text-lg text-muted-foreground">{content.stories.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {content.stories.cards.map((card, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="bg-card border border-border/50 rounded-2xl p-6 md:p-8 flex flex-col sm:flex-row gap-6 hover:shadow-md transition-shadow"
            >
              <div className="flex-1 space-y-4">
                <div>
                  <div className="text-xs font-semibold tracking-wider text-muted-foreground uppercase mb-1">THE INTENTION</div>
                  <p className="text-foreground font-medium">"{card.intention}"</p>
                </div>
                <div>
                  <div className="text-xs font-semibold tracking-wider text-muted-foreground uppercase mb-1">THE MOOD</div>
                  <p className="text-sm text-foreground/80">{card.mood}</p>
                </div>
                <div>
                  <div className="text-xs font-semibold tracking-wider text-muted-foreground uppercase mb-1">THE RESULT</div>
                  <p className="text-sm text-foreground/80 italic">{card.result}</p>
                </div>
              </div>
              <div className="w-full sm:w-32 aspect-[9/16] sm:aspect-[3/4] rounded-xl bg-gradient-to-b from-secondary to-background border border-border/40 shadow-inner overflow-hidden relative shrink-0">
                <div className="absolute inset-0 bg-primary/5"></div>
                {/* Abstract placeholder instead of actual image to keep it safe & generic */}
                <div className="w-full h-full opacity-30 flex items-center justify-center">
                  <div className="w-16 h-16 rounded-full bg-foreground/10 blur-xl"></div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
