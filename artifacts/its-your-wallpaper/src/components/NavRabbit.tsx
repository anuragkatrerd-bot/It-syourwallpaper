import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";

function RabbitSVG() {
  return (
    <svg viewBox="0 0 26 22" width="26" height="22" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="9" cy="4.5" rx="2" ry="5.5" fill="hsl(225 45% 38%)" opacity="0.55" />
      <ellipse cx="14" cy="3.5" rx="2.2" ry="6" fill="hsl(225 45% 32%)" opacity="0.85" />
      <ellipse cx="14" cy="4" rx="1" ry="3.5" fill="hsl(38 55% 75%)" opacity="0.6" />
      <ellipse cx="17" cy="11" rx="4.5" ry="4" fill="hsl(225 45% 32%)" opacity="0.9" />
      <ellipse cx="10" cy="15.5" rx="6" ry="4" fill="hsl(225 45% 32%)" opacity="0.85" />
      <circle cx="19.5" cy="10" r="1" fill="hsl(38 55% 72%)" />
      <circle cx="19.8" cy="9.8" r="0.4" fill="white" opacity="0.8" />
      <circle cx="21.5" cy="12.5" r="0.7" fill="hsl(350 60% 70%)" opacity="0.85" />
      <circle cx="3.5" cy="14.5" r="2.2" fill="hsl(225 40% 55%)" opacity="0.5" />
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
  const [isCaught, setIsCaught] = useState(false);
  const isCaughtRef = useRef(false);
  const dismissRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const moveTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const setCaughtState = (val: boolean) => {
    setIsCaught(val);
    isCaughtRef.current = val;
  };

  const [bubbleMessage, setBubbleMessage] = useState({
    title: "Hello cutie!",
    desc: "Get a few wallpapers to feed me food",
    icon: "🐰",
    extra: "🥕✨"
  });

  const cuteCatchMessages = [
    { title: "Catch me!", desc: "Can you click me before I hop away?", icon: "🐰", extra: "✨" },
    { title: "Too slow!", desc: "Boing! Can't catch me here!", icon: "💨", extra: "🥕" },
    { title: "Hop hop!", desc: "Try to tap me if you're fast enough!", icon: "⚡", extra: "💖" },
    { title: "Peek-a-boo!", desc: "Catch me for a bunny hug!", icon: "🐰", extra: "🌸" },
    { title: "Zoom!", desc: "Catch me if you can, human!", icon: "🤪", extra: "💨" }
  ];

  const pickNext = () => {
    if (isCaughtRef.current) return;
    
    // Dynamic boundaries that prevent stuck loops on small screens
    let minX = 80;
    let maxX = window.innerWidth - 100;
    
    if (window.innerWidth > 1000) {
      minX = 180;
      maxX = Math.min(window.innerWidth - 380, 680);
    }
    
    if (maxX <= minX) {
      minX = 20;
      maxX = window.innerWidth > 40 ? window.innerWidth - 40 : 50;
    }
    
    const nextX = Math.floor(Math.random() * (maxX - minX)) + minX;
    const newDir = nextX >= prevXRef.current ? 1 : -1;
    prevXRef.current = nextX;
    setScaleX(newDir);
    setX(nextX);
    setHopping(true);
  };

  useEffect(() => {
    moveTimeoutRef.current = setTimeout(pickNext, 600);
    return () => {
      if (moveTimeoutRef.current) clearTimeout(moveTimeoutRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => () => {
    if (dismissRef.current) clearTimeout(dismissRef.current);
    if (moveTimeoutRef.current) clearTimeout(moveTimeoutRef.current);
  }, []);

  // Interval to show a cute catch message every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      if (isCaughtRef.current) return;
      const randomMsg = cuteCatchMessages[Math.floor(Math.random() * cuteCatchMessages.length)];
      setBubbleMessage(randomMsg);
      setShowBubble(true);
      
      if (dismissRef.current) clearTimeout(dismissRef.current);
      dismissRef.current = setTimeout(() => {
        setShowBubble(false);
      }, 2000);
    }, 5000);

    return () => {
      clearInterval(interval);
      if (dismissRef.current) clearTimeout(dismissRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isCaught]);

  const resumeHopping = () => {
    if (!isCaughtRef.current) return;
    setCaughtState(false);
    setShowBubble(false);
    
    if (dismissRef.current) clearTimeout(dismissRef.current);
    if (moveTimeoutRef.current) clearTimeout(moveTimeoutRef.current);

    // Playful escape notification
    setBubbleMessage({
      title: "Zoom! 💨",
      desc: "Hehehe, you can't hold me for long!",
      icon: "🐰",
      extra: "✨"
    });
    setShowBubble(true);
    pickNext();

    dismissRef.current = setTimeout(() => {
      setShowBubble(false);
    }, 2000);
  };

  const handleClick = () => {
    if (isCaughtRef.current) {
      // Clicking a caught rabbit wakes it up immediately
      resumeHopping();
      return;
    }
    
    setCaughtState(true);
    setBubbleMessage({
      title: "Got me! 🐰💖",
      desc: "Please buy some wallpapers to feed me carrots! 🥕🥺",
      icon: "🐰",
      extra: "✨"
    });
    setShowBubble(true);
    setHopping(true);

    if (moveTimeoutRef.current) clearTimeout(moveTimeoutRef.current);
    if (dismissRef.current) clearTimeout(dismissRef.current);

    dismissRef.current = setTimeout(() => {
      setCaughtState(false);
      
      // Pick a random catch-me message to show as it resumes running
      const randomMsg = cuteCatchMessages[Math.floor(Math.random() * cuteCatchMessages.length)];
      setBubbleMessage(randomMsg);
      setShowBubble(true);
      
      pickNext();

      // Clear previous timeout and set to hide the new message after 2 seconds
      dismissRef.current = setTimeout(() => {
        setShowBubble(false);
      }, 2000);
    }, 4000);
  };

  const dist = Math.abs(x - prevXRef.current);
  const duration = Math.max(0.8, Math.min(2.4, dist / 180));

  /* Speech bubble — portaled to document.body so it escapes
     the header's backdrop-filter stacking context */
  const bubble = (
    <AnimatePresence>
      {showBubble && (
        <motion.div
          className="pointer-events-none select-none"
          style={{
            position: "fixed",
            zIndex: 99999,
            left: Math.min(Math.max(x - 14, 8), window.innerWidth - 230),
            top: 70,
          }}
          initial={{ opacity: 0, y: -8, scale: 0.85 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -6, scale: 0.9 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
        >
          {/* Arrow pointing up */}
          <div
            style={{
              position: "absolute",
              top: -8,
              left: 18,
              width: 0,
              height: 0,
              borderLeft: "8px solid transparent",
              borderRight: "8px solid transparent",
              borderBottom: "9px solid white",
              filter: "drop-shadow(0 -1px 1px hsl(225 45% 32% / 0.10))",
            }}
          />
          <div
            style={{
              background: "white",
              border: "1.5px solid hsl(225 45% 32% / 0.16)",
              borderRadius: 16,
              padding: "10px 14px",
              maxWidth: 215,
              boxShadow: "0 6px 24px hsl(225 45% 32% / 0.13), 0 1px 4px hsl(225 45% 32% / 0.07)",
              fontSize: 13,
              lineHeight: 1.5,
              color: "hsl(220 20% 22%)",
            }}
          >
            <span style={{ marginRight: 4 }}>{bubbleMessage.icon}</span>
            <strong style={{ color: "hsl(225 45% 28%)" }}>{bubbleMessage.title}</strong>
            <br />
            <span style={{ color: "hsl(220 12% 40%)" }}>
              {bubbleMessage.desc}
            </span>{" "}
            <span>{bubbleMessage.extra}</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  return (
    <>
      {/* Render bubble via portal — bypasses backdrop-filter stacking context */}
      {createPortal(bubble, document.body)}

      {/* Rabbit — sits inside the header, z-index above the nav container */}
      <motion.div
        className="absolute select-none cursor-pointer"
        style={{
          top: "50%",
          marginTop: -11, /* half of rabbit height (22px) to vertically center */
          zIndex: 30,
        }}
        animate={{
          x,
          y: hopping ? [0, -8, 0, -4, 0, -2, 0] : 0,
        }}
        transition={{
          x: { duration, ease: [0.4, 0, 0.2, 1] },
          y: { duration: duration * 0.85, ease: "easeInOut" },
        }}
        onAnimationComplete={() => {
          setHopping(false);
          if (!isCaughtRef.current) {
            moveTimeoutRef.current = setTimeout(pickNext, 300 + Math.random() * 900);
          }
        }}
        onClick={handleClick}
        onMouseEnter={resumeHopping}
        title="Click me!"
      >
        <motion.div
          style={{ scaleX, display: "flex", originX: "50%" }}
          whileHover={{ scale: 1.3 }}
          whileTap={{ scale: 0.85 }}
          transition={{ type: "spring", stiffness: 420, damping: 14 }}
        >
          <RabbitSVG />
        </motion.div>
      </motion.div>
    </>
  );
}
