import { useState } from "react";
import { X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function FloatingCloud() {
  const [open, setOpen] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="bg-card border border-border/60 rounded-2xl shadow-lg p-5 max-w-xs relative"
          >
            <button
              onClick={() => setDismissed(true)}
              className="absolute top-3 right-3 text-muted-foreground hover:text-foreground transition-colors"
              aria-label="Dismiss"
            >
              <X className="w-4 h-4" />
            </button>
            <div className="flex items-start gap-3">
              {/* Cloud SVG */}
              <div className="shrink-0 mt-0.5">
                <svg viewBox="0 0 40 28" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-10 h-7">
                  <path d="M32 22H10C6.686 22 4 19.314 4 16c0-2.757 1.865-5.078 4.42-5.768A8 8 0 0 1 24 8a8 8 0 0 1 7.98 7.42C34.205 15.95 36 17.835 36 20c0 1.105-.895 2-4 2z" fill="hsl(38 60% 48% / 0.18)" stroke="hsl(38 60% 48% / 0.6)" strokeWidth="1.5" strokeLinejoin="round"/>
                </svg>
              </div>
              <div>
                <p className="text-sm font-semibold text-foreground mb-1">Coming Soon</p>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  We're bringing <span className="text-primary font-medium">photo wallpapers</span> and <span className="text-primary font-medium">sticker packs</span> to ItsYourWallpaper. Stay tuned.
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Cloud button */}
      <motion.button
        onClick={() => setOpen(o => !o)}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.96 }}
        animate={{ y: [0, -5, 0] }}
        transition={{ y: { repeat: Infinity, duration: 3, ease: "easeInOut" } }}
        className="relative bg-card border border-primary/30 shadow-md hover:shadow-lg rounded-full px-4 py-2.5 flex items-center gap-2 text-sm font-medium text-foreground transition-shadow"
        aria-label="Announcement"
        data-testid="button-cloud-announcement"
      >
        {/* Notification dot */}
        <span className="absolute -top-1 -right-1 w-3 h-3 bg-primary rounded-full border-2 border-background" />
        {/* Cloud SVG icon */}
        <svg viewBox="0 0 24 18" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-6 h-4">
          <path d="M19 14H6C3.791 14 2 12.209 2 10c0-1.73 1.117-3.205 2.682-3.732A5 5 0 0 1 15 5a5 5 0 0 1 4.94 4.27C21.144 9.597 22 10.7 22 12c0 1.105-.895 2-3 2z" fill="hsl(38 60% 48% / 0.2)" stroke="hsl(38 60% 48% / 0.7)" strokeWidth="1.5" strokeLinejoin="round"/>
        </svg>
        <span className="text-primary">What's coming</span>
      </motion.button>
    </div>
  );
}
