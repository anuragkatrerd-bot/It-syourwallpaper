import { useEffect, useRef } from "react";

const TRAIL_MAX = 20;
const FADE_INTERVAL = 40; // ms between fade ticks when idle

export function CursorFollower() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const trailRef = useRef<{ x: number; y: number }[]>([]);
  const rafRef = useRef<number>(0);
  const lastMoveRef = useRef<number>(0);
  const fadeTimerRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d")!;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const onMove = (e: MouseEvent) => {
      trailRef.current.push({ x: e.clientX, y: e.clientY });
      if (trailRef.current.length > TRAIL_MAX) trailRef.current.shift();
      lastMoveRef.current = performance.now();
    };
    window.addEventListener("mousemove", onMove);

    /* Gradually fade trail away when mouse is idle */
    fadeTimerRef.current = window.setInterval(() => {
      const idle = performance.now() - lastMoveRef.current > 120;
      if (idle && trailRef.current.length > 0) {
        trailRef.current.shift();
      }
    }, FADE_INTERVAL);

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const trail = trailRef.current;

      if (trail.length >= 2) {
        /* --- Draw the glowing line trail --- */
        for (let i = 1; i < trail.length; i++) {
          const t = i / (trail.length - 1); // 0 = tail, 1 = tip
          const alpha = Math.pow(t, 1.4) * 0.72;
          const lw = 0.8 + t * 2.4;

          ctx.beginPath();
          ctx.moveTo(trail[i - 1].x, trail[i - 1].y);
          ctx.lineTo(trail[i].x, trail[i].y);
          ctx.strokeStyle = `hsla(38, 55%, 60%, ${alpha})`;
          ctx.lineWidth = lw;
          ctx.lineCap = "round";
          ctx.lineJoin = "round";
          ctx.shadowColor = "hsl(38, 55%, 58%)";
          ctx.shadowBlur = t * 10;
          ctx.stroke();
        }

        /* Outer glow pass (wider, lower opacity) for bloom effect */
        ctx.save();
        ctx.globalCompositeOperation = "lighter";
        for (let i = Math.max(0, trail.length - 8); i < trail.length - 1; i++) {
          const t = (i - (trail.length - 8)) / 8;
          ctx.beginPath();
          ctx.moveTo(trail[i].x, trail[i].y);
          ctx.lineTo(trail[i + 1].x, trail[i + 1].y);
          ctx.strokeStyle = `hsla(225, 45%, 42%, ${t * 0.18})`;
          ctx.lineWidth = 6 + t * 8;
          ctx.lineCap = "round";
          ctx.shadowBlur = 0;
          ctx.stroke();
        }
        ctx.restore();

        /* Glowing tip dot */
        const tip = trail[trail.length - 1];
        ctx.beginPath();
        ctx.arc(tip.x, tip.y, 3.5, 0, Math.PI * 2);
        ctx.fillStyle = "hsla(38, 65%, 70%, 0.92)";
        ctx.shadowColor = "hsl(38, 65%, 65%)";
        ctx.shadowBlur = 10;
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      rafRef.current = requestAnimationFrame(draw);
    };

    rafRef.current = requestAnimationFrame(draw);

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(rafRef.current);
      clearInterval(fadeTimerRef.current);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0"
      style={{ zIndex: 9999 }}
    />
  );
}
