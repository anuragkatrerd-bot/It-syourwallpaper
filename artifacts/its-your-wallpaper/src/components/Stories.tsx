import { content } from "@/constants/content";
import { motion } from "framer-motion";

const storyAccents = [
  { bg: "hsl(225 45% 32% / 0.06)", bar: "hsl(225 45% 32% / 0.4)" },
  { bg: "hsl(38 55% 48% / 0.07)", bar: "hsl(38 55% 48% / 0.5)" },
  { bg: "hsl(225 45% 32% / 0.06)", bar: "hsl(225 45% 32% / 0.4)" },
  { bg: "hsl(38 55% 48% / 0.07)", bar: "hsl(38 55% 48% / 0.5)" },
];

export function Stories() {
  return (
    <section id="stories" className="py-24 bg-secondary/20 border-y border-border/30">
      <div className="container mx-auto max-w-6xl px-4">
        <div className="max-w-2xl mb-16">
          <h2 className="text-3xl md:text-4xl mb-4">
            <strong style={{ color: "hsl(225 45% 32%)" }}>Stories</strong>{" "}
            <span className="font-normal text-muted-foreground">over pixels</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Real visions. <strong className="font-semibold text-foreground">Real people.</strong> Screens that mean something.
          </p>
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
                  <div
                    className="text-xs font-bold tracking-widest uppercase mb-1"
                    style={{ color: "hsl(38 55% 48%)" }}
                  >
                    The Intention
                  </div>
                  <p className="text-foreground font-medium">"{card.intention}"</p>
                </div>
                <div>
                  <div
                    className="text-xs font-bold tracking-widest uppercase mb-1"
                    style={{ color: "hsl(225 45% 32% / 0.7)" }}
                  >
                    The Mood
                  </div>
                  <p className="text-sm text-foreground/80">{card.mood}</p>
                </div>
                <div>
                  <div
                    className="text-xs font-bold tracking-widest uppercase mb-1"
                    style={{ color: "hsl(225 45% 32% / 0.7)" }}
                  >
                    The Result
                  </div>
                  <p className="text-sm italic" style={{ color: "hsl(220 10% 45%)" }}>
                    {card.result}
                  </p>
                </div>
              </div>
              <div
                className="w-full sm:w-32 aspect-[9/16] sm:aspect-[3/4] rounded-xl border border-border/40 shadow-inner overflow-hidden relative shrink-0"
                style={{ background: storyAccents[i].bg }}
              >
                <div
                  className="absolute bottom-0 left-0 right-0 h-1 rounded-b-xl"
                  style={{ background: storyAccents[i].bar }}
                />
                <div className="w-full h-full flex items-center justify-center">
                  <div className="w-14 h-14 rounded-full blur-xl opacity-30" style={{ background: storyAccents[i].bar }} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
