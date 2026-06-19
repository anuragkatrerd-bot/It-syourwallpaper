import { useEffect } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export function CursorFollower() {
  const mouseX = useMotionValue(-300);
  const mouseY = useMotionValue(-300);

  /* Outer slow glow — heavy damping, feels like a trailing warmth */
  const outerX = useSpring(mouseX, { damping: 30, stiffness: 80, mass: 1.2 });
  const outerY = useSpring(mouseY, { damping: 30, stiffness: 80, mass: 1.2 });

  /* Inner ember — faster, snappier */
  const innerX = useSpring(mouseX, { damping: 18, stiffness: 180, mass: 0.6 });
  const innerY = useSpring(mouseY, { damping: 18, stiffness: 180, mass: 0.6 });

  useEffect(() => {
    const move = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, [mouseX, mouseY]);

  return (
    <>
      {/* Large soft glow — indigo hue */}
      <motion.div
        className="pointer-events-none fixed z-[9998] rounded-full"
        style={{
          x: outerX,
          y: outerY,
          translateX: "-50%",
          translateY: "-50%",
          width: 320,
          height: 320,
          background:
            "radial-gradient(circle, hsl(225 45% 32% / 0.10) 0%, hsl(225 45% 32% / 0.04) 50%, transparent 70%)",
          filter: "blur(20px)",
        }}
      />

      {/* Medium flame glow — warm gold */}
      <motion.div
        className="pointer-events-none fixed z-[9998] rounded-full"
        style={{
          x: innerX,
          y: innerY,
          translateX: "-50%",
          translateY: "-50%",
          width: 120,
          height: 120,
          background:
            "radial-gradient(circle, hsl(38 55% 48% / 0.18) 0%, hsl(38 55% 48% / 0.06) 55%, transparent 75%)",
          filter: "blur(8px)",
        }}
      />

      {/* Tiny ember core */}
      <motion.div
        className="pointer-events-none fixed z-[9999] rounded-full"
        style={{
          x: innerX,
          y: innerY,
          translateX: "-50%",
          translateY: "-50%",
          width: 10,
          height: 10,
          background: "hsl(38 55% 62% / 0.55)",
          filter: "blur(2px)",
        }}
      />
    </>
  );
}
