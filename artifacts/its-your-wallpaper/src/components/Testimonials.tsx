import { motion } from "framer-motion";
import { MessageSquare, Heart, ArrowUpRight } from "lucide-react";

export function Testimonials() {
  const scrollToRequest = () => {
    const el = document.getElementById("request");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="testimonials" className="py-12 md:py-20 lg:py-24 bg-secondary/10 border-y border-border/30 overflow-hidden relative">
      {/* Background soft glowing decorative circles */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-72 h-72 rounded-full bg-primary/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-1/4 w-80 h-80 rounded-full bg-accent/5 blur-3xl pointer-events-none" />

      <div className="container mx-auto max-w-4xl px-4 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-10 md:mb-16">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider mb-3"
            style={{ backgroundColor: "hsl(38 55% 48% / 0.1)", color: "hsl(38 55% 48%)" }}
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Testimonials</span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-2xl md:text-3xl lg:text-4xl mb-4 font-serif"
          >
            <strong style={{ color: "hsl(225 45% 32%)" }}>Client Voices</strong>{" "}
            <span className="font-normal text-muted-foreground">& feedback</span>
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="text-muted-foreground text-sm md:text-base"
          >
            Here is what our clients think of their custom-crafted wallpapers.
          </motion.p>
        </div>

        {/* Premium Waiting State Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-card/60 backdrop-blur-sm border border-border/60 rounded-3xl p-8 md:p-12 text-center shadow-lg max-w-2xl mx-auto flex flex-col items-center relative overflow-hidden"
        >
          {/* Decorative frame elements */}
          <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-primary/20 rounded-tl-lg" />
          <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-primary/20 rounded-tr-lg" />
          <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-primary/20 rounded-bl-lg" />
          <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-primary/20 rounded-br-lg" />

          {/* Micro-animated Waiting Illustration */}
          <div className="relative mb-6">
            <motion.div
              animate={{ 
                y: [0, -8, 0],
                rotate: [0, -3, 3, 0]
              }}
              transition={{ 
                duration: 6, 
                repeat: Infinity, 
                ease: "easeInOut" 
              }}
              className="w-20 h-20 rounded-full flex items-center justify-center relative"
              style={{ backgroundColor: "hsl(225 45% 32% / 0.05)" }}
            >
              <Heart className="w-10 h-10" style={{ color: "hsl(225 45% 32%)" }} />
              
              {/* Little floating question/waiting bubbles */}
              <motion.span 
                animate={{ opacity: [0, 1, 0], y: [0, -15, -20], x: [0, 8, 12] }}
                transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
                className="absolute text-sm select-none"
                style={{ top: "10%", right: "-5%" }}
              >
                💭
              </motion.span>
              <motion.span 
                animate={{ opacity: [0, 1, 0], y: [0, -10, -15], x: [0, -8, -12] }}
                transition={{ duration: 3, repeat: Infinity, delay: 2 }}
                className="absolute text-xs select-none"
                style={{ top: "25%", left: "-5%" }}
              >
                ✨
              </motion.span>
            </motion.div>
          </div>

          <h3 className="text-xl md:text-2xl font-serif font-medium mb-3 text-foreground">
            No reviews yet
          </h3>

          <p className="text-muted-foreground max-w-md mx-auto mb-8 leading-relaxed text-sm md:text-base">
            We are waiting for your orders and feedback. Share your vision, receive your unique design, and be the first to tell us your story!
          </p>

          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={scrollToRequest}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold transition-all shadow-sm hover:shadow"
            style={{ 
              backgroundColor: "hsl(225 45% 32%)", 
              color: "white"
            }}
          >
            <span>Start Your Order</span>
            <ArrowUpRight className="w-4 h-4" />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
