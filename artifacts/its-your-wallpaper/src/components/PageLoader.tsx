import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const BRAND = "ITS YOUR WALLPAPER";
const letters = BRAND.split("");

export function PageLoader() {
  const [visible, setVisible] = useState(true);
  const [animateSweep, setAnimateSweep] = useState(false);

  useEffect(() => {
    /* Start sweep animation shortly after mount */
    const sweepTimer = setTimeout(() => setAnimateSweep(true), 400);

    const hide = () => {
      setTimeout(() => setVisible(false), 600);
    };

    if (document.readyState === "complete") {
      hide();
    } else {
      window.addEventListener("load", hide, { once: true });
      /* Fallback — never block longer than 3.5 s */
      const fallback = setTimeout(hide, 3500);
      return () => {
        clearTimeout(sweepTimer);
        clearTimeout(fallback);
        window.removeEventListener("load", hide);
      };
    }

    return () => {
      clearTimeout(sweepTimer);
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 flex flex-col items-center justify-center"
          style={{
            background: "hsl(225 30% 98%)",
            zIndex: 99998,
          }}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.55, ease: "easeInOut" } }}
        >
          {/* Brand letters — wave in */}
          <div className="flex items-end gap-[2px] mb-5">
            {letters.map((char, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: 0.08 + i * 0.042,
                  duration: 0.38,
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{
                  fontFamily: "'Dancing Script', cursive",
                  fontSize: char === " " ? "0.6rem" : "1.9rem",
                  fontWeight: 700,
                  color: "hsl(225 45% 32%)",
                  lineHeight: 1,
                  minWidth: char === " " ? 8 : undefined,
                  letterSpacing: "-0.01em",
                  display: "inline-block",
                }}
              >
                {char === " " ? "\u00A0" : char}
              </motion.span>
            ))}
          </div>

          {/* Sweeping gold line */}
          <div
            style={{
              position: "relative",
              width: 240,
              height: 2,
              background: "hsl(225 20% 88%)",
              borderRadius: 9999,
              overflow: "hidden",
            }}
          >
            <motion.div
              style={{
                position: "absolute",
                inset: 0,
                background: "linear-gradient(90deg, transparent 0%, hsl(38 55% 48%) 40%, hsl(38 65% 62%) 60%, transparent 100%)",
                borderRadius: 9999,
              }}
              initial={{ x: "-100%" }}
              animate={animateSweep ? { x: ["-100%", "100%"] } : { x: "-100%" }}
              transition={{
                duration: 1.1,
                ease: "easeInOut",
                repeat: Infinity,
                repeatDelay: 0.3,
              }}
            />
          </div>

          {/* Subtle tagline */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.5 }}
            style={{
              marginTop: 16,
              fontSize: 11,
              fontWeight: 500,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: "hsl(220 10% 60%)",
            }}
          >
            Loading your experience…
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
