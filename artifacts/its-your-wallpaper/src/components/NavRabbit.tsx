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
  const [showBubble, setShowBubble] = useState(false);
  const dismissRef = useRef<ReturnType<typeof setTimeout> | null>(null);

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

  const handleClick = () => {
    setShowBubble(true);
    setHopping(true); // excited hop on click
    if (dismissRef.current) clearTimeout(dismissRef.current);
    dismissRef.current = setTimeout(() => setShowBubble(false), 4000);
  };

  // Clean up on unmount
  useEffect(() => () => {
    if (dismissRef.current) clearTimeout(dismissRef.current);
  }, []);

  const dist = Math.abs(x - prevXRef.current);
  const duration = Math.max(0.8, Math.min(2.4, dist / 180));

  return (
    <>
      {/* Speech bubble — fixed so it escapes the header's overflow:hidden */}
      <AnimatePresence>
        {showBubble && (
          <motion.div
            className="fixed z-[9997] pointer-events-none select-none"
            style={{
              left: Math.min(Math.max(x - 10, 10), window.innerWidth - 220),
              top: 68,
            }}
            initial={{ opacity: 0, y: -6, scale: 0.88 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.92 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
          >
            {/* Bubble body */}
            <div
              className="rounded-2xl px-4 py-3 shadow-lg text-sm leading-snug max-w-[210px]"
              style={{
                background: "white",
                border: "1.5px solid hsl(225 45% 32% / 0.18)",
                color: "hsl(220 20% 20%)",
                boxShadow: "0 4px 20px hsl(225 45% 32% / 0.12), 0 1px 4px hsl(225 45% 32% / 0.08)",
              }}
            >
              {/* Triangle pointer — points up toward the navbar */}
              <div
                className="absolute -top-2 left-5"
                style={{
                  width: 0, height: 0,
                  borderLeft: "7px solid transparent",
                  borderRight: "7px solid transparent",
                  borderBottom: "8px solid white",
                  filter: "drop-shadow(0 -1px 1px hsl(225 45% 32% / 0.12))",
                }}
              />
              <span className="mr-1">🐰</span>
              <span className="font-semibold" style={{ color: "hsl(225 45% 28%)" }}>
                Hello cutie!
              </span>
              <br />
              <span style={{ color: "hsl(220 12% 38%)" }}>
                Get a few wallpapers to feed me food
              </span>{" "}
              <span>🥕✨</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Rabbit in navbar */}
      <motion.div
        className="absolute top-1/2 select-none cursor-pointer"
        style={{ translateY: "-50%", zIndex: 20 }}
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
          const pause = 300 + Math.random() * 900;
          setTimeout(pickNext, pause);
        }}
        onClick={handleClick}
        title="Click me!"
      >
        <motion.div
          style={{ scaleX, display: "flex" }}
          whileHover={{ scale: 1.25 }}
          whileTap={{ scale: 0.9, rotate: -10 }}
          transition={{ type: "spring", stiffness: 400, damping: 15 }}
        >
          <RabbitSVG />
        </motion.div>
      </motion.div>
    </>
  );
}
