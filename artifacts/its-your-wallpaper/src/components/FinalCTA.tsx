import { content } from "@/constants/content";
import { Button } from "@/components/ui/button";

export function FinalCTA() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="py-32 bg-secondary/30 border-t border-border/40 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-full flex items-center justify-center pointer-events-none opacity-20">
        <div className="w-[800px] h-[400px] bg-primary/20 blur-[120px] rounded-[100%] absolute"></div>
      </div>

      <div className="container mx-auto max-w-3xl px-4 text-center relative z-10">
        <h2 className="text-4xl md:text-5xl font-serif mb-6 text-foreground">
          {content.finalCTA.headline}
        </h2>
        <p className="text-xl text-muted-foreground mb-10 leading-relaxed">
          {content.finalCTA.subheadline}
        </p>
        <Button 
          onClick={() => scrollTo("request")}
          size="lg" 
          className="rounded-full bg-foreground text-background hover:bg-foreground/90 px-10 py-7 text-lg shadow-lg hover:shadow-xl transition-all duration-300"
        >
          {content.finalCTA.button}
        </Button>
      </div>
    </section>
  );
}
