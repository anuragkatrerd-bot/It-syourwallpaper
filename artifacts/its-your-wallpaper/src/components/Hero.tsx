import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

export function Hero() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative overflow-hidden pt-24 pb-20 md:pt-32 md:pb-28">
      <div className="container mx-auto max-w-6xl px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-2xl"
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl leading-[1.1] mb-6 text-foreground">
              What's the{" "}
              <span className="text-indigo font-serif italic">wallpaper</span>{" "}
              you've{" "}
              <strong className="font-bold not-italic" style={{ color: "hsl(225 45% 32%)" }}>always wanted</strong>{" "}
              but{" "}
              <span className="text-gold">never found?</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed max-w-lg">
              Share your{" "}
              <strong className="font-semibold text-foreground">idea, mood, story,</strong>{" "}
              or reference images. We'll understand your vision and create a wallpaper that feels{" "}
              <strong className="font-semibold text-foreground">truly yours.</strong>
            </p>
            <div className="flex flex-col sm:flex-row items-start gap-4">
              <Button
                onClick={() => scrollTo("request")}
                size="lg"
                className="w-full sm:w-auto rounded-full bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6 text-base shadow-md hover:shadow-lg transition-all duration-300"
                data-testid="button-hero-primary"
              >
                Share Your Vision
              </Button>
              <Button
                onClick={() => scrollTo("how-it-works")}
                variant="outline"
                size="lg"
                className="w-full sm:w-auto rounded-full px-8 py-6 text-base border-border hover:bg-secondary/50 transition-all duration-300"
                data-testid="button-hero-secondary"
              >
                See How It Works
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
            className="relative lg:h-[600px] flex items-center justify-center"
          >
            <div className="relative w-full max-w-md aspect-[4/5] mx-auto">
              <div className="absolute inset-0 bg-gradient-to-tr from-secondary to-card rounded-2xl shadow-xl transform rotate-3 border border-border/50"></div>
              <div className="absolute inset-0 bg-gradient-to-bl from-card to-background rounded-2xl shadow-lg transform -rotate-2 border border-border/60"></div>

              <div className="absolute inset-0 bg-card rounded-2xl shadow-md border border-border/80 overflow-hidden flex flex-col">
                <div className="flex-1 relative bg-secondary/30 p-8 flex flex-col justify-between">
                  <div className="w-12 h-12 rounded-full bg-primary/20 blur-xl absolute top-8 right-8"></div>
                  <div className="w-24 h-24 rounded-full bg-accent/10 blur-2xl absolute bottom-12 left-4"></div>

                  <div className="space-y-3 relative z-10">
                    <div className="w-16 h-1 bg-primary/40 rounded-full"></div>
                    <div className="w-32 h-1 bg-foreground/10 rounded-full"></div>
                    <div className="w-24 h-1 bg-foreground/10 rounded-full"></div>
                  </div>

                  <div className="relative z-10 w-full h-1/2 rounded-xl bg-gradient-to-t from-background to-secondary/50 border border-white/40 shadow-sm mt-auto backdrop-blur-sm flex items-center justify-center overflow-hidden">
                    <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary via-transparent to-transparent"></div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
