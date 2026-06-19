import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

function RabbitSVG() {
  return (
    <svg viewBox="0 0 26 22" width="26" height="22" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Back ear */}
      <ellipse cx="9" cy="4.5" rx="2" ry="5.5" fill="hsl(225 45% 38%)" opacity="0.55" />
      {/* Front ear */}
      <ellipse cx="14" cy="3.5" rx="2.2" ry="6" fill="hsl(225 45% 32%)" opacity="0.85" />
      {/* Inner ear */}
      <ellipse cx="14" cy="4" rx="1" ry="3.5" fill="hsl(38 55% 75%)" opacity="0.6" />
      {/* Head */}
      <ellipse cx="17" cy="11" rx="4.5" ry="4" fill="hsl(225 45% 32%)" opacity="0.9" />
      {/* Body */}
      <ellipse cx="10" cy="15.5" rx="6" ry="4" fill="hsl(225 45% 32%)" opacity="0.85" />
      {/* Eye */}
      <circle cx="19.5" cy="10" r="1" fill="hsl(38 55% 72%)" />
      <circle cx="19.8" cy="9.8" r="0.4" fill="white" opacity="0.8" />
      {/* Nose */}
      <circle cx="21.5" cy="12.5" r="0.7" fill="hsl(350 60% 70%)" opacity="0.85" />
      {/* Tail */}
      <circle cx="3.5" cy="14.5" r="2.2" fill="hsl(225 40% 55%)" opacity="0.5" />
      {/* Front legs */}
      <ellipse cx="17" cy="19.5" rx="2" ry="1.2" fill="hsl(225 45% 36%)" opacity="0.75" />
      <ellipse cx="13" cy="20" rx="1.8" ry="1.1" fill="hsl(225 45% 36%)" opacity="0.65" />
    </svg>
  );
}

export function NavRabbit() {
  const [x, setX] = useState(260);
  const [scaleX, setScaleX] = useState(1);
  const prevXRef = useRef(260);
  const [hopping, setHopping] = useState(false);

  const pickNext = () => {
    const minX = 180;
    const maxX = Math.min(window.innerWidth - 380, 680);
    if (maxX <= minX) return;
    const nextX = Math.floor(Math.random() * (maxX - minX)) + minX;
    const newDir = nextX >= prevXRef.current ? 1 : -1;
    prevXRef.current = nextX;
    setScaleX(newDir);
    setX(nextX);
    setHopping(true);
  };

  useEffect(() => {
    const t = setTimeout(pickNext, 600);
    return () => clearTimeout(t);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* distance-based duration so it never looks laggy or too fast */
  const dist = Math.abs(x - prevXRef.current);
  const duration = Math.max(0.8, Math.min(2.4, dist / 180));

  return (
    <AnimatePresence>
      <motion.div
        className="absolute top-1/2 pointer-events-none select-none"
        style={{ translateY: "-50%" }}
        animate={{
          x,
          y: hopping ? [0, -7, 0, -4, 0, -2, 0] : 0,
        }}
        transition={{
          x: { duration, ease: [0.4, 0, 0.2, 1] },
          y: { duration: duration * 0.9, ease: "easeInOut" },
        }}
        onAnimationComplete={() => {
          setHopping(false);
          /* Pause a beat then pick next position */
          const pause = 300 + Math.random() * 900;
          setTimeout(pickNext, pause);
        }}
      >
        <motion.div style={{ scaleX, display: "flex" }}>
          <RabbitSVG />
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
