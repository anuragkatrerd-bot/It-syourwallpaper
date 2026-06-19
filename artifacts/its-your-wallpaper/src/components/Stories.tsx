import { content } from "@/constants/content";
import { motion } from "framer-motion";

/* Unique SVG wallpaper art for each story */
function WallpaperArt1() {
  /* Discipline / minimal / architectural — clean lines, monochrome with gold line */
  return (
    <svg viewBox="0 0 90 160" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <defs>
        <linearGradient id="art1bg" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="hsl(220,15%,94%)"/>
          <stop offset="100%" stopColor="hsl(220,12%,88%)"/>
        </linearGradient>
      </defs>
      <rect width="90" height="160" fill="url(#art1bg)" rx="10"/>
      {/* Tall building facade */}
      <rect x="28" y="30" width="34" height="100" fill="hsl(220,20%,15%)" opacity="0.08"/>
      {/* Windows grid */}
      {[0,1,2,3,4,5,6].map(row =>
        [0,1,2].map(col => (
          <rect key={`${row}-${col}`}
            x={33 + col * 10} y={38 + row * 13}
            width="6" height="8" rx="1"
            fill="hsl(225,45%,32%)" opacity={0.1 + row * 0.03}
          />
        ))
      )}
      {/* Gold accent vertical line */}
      <rect x="44" y="20" width="2" height="120" rx="1" fill="hsl(38,55%,48%)" opacity="0.6"/>
      {/* Horizon */}
      <rect x="0" y="130" width="90" height="30" fill="hsl(220,20%,15%)" opacity="0.06" rx="0"/>
      {/* Morning light strip */}
      <rect x="0" y="128" width="90" height="4" fill="hsl(38,55%,48%)" opacity="0.35" rx="0"/>
    </svg>
  );
}

function WallpaperArt2() {
  /* Startup / financial freedom / horizon — abstract horizon, deep gold + cream */
  return (
    <svg viewBox="0 0 90 160" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <defs>
        <linearGradient id="art2sky" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="hsl(225,45%,22%)" stopOpacity="1"/>
          <stop offset="55%" stopColor="hsl(38,55%,60%)" stopOpacity="1"/>
          <stop offset="100%" stopColor="hsl(38,55%,80%)" stopOpacity="1"/>
        </linearGradient>
        <radialGradient id="art2sun" cx="50%" cy="58%" r="35%">
          <stop offset="0%" stopColor="hsl(38,55%,90%)" stopOpacity="1"/>
          <stop offset="60%" stopColor="hsl(38,55%,70%)" stopOpacity="0.4"/>
          <stop offset="100%" stopColor="hsl(38,55%,60%)" stopOpacity="0"/>
        </radialGradient>
      </defs>
      <rect width="90" height="160" fill="url(#art2sky)" rx="10"/>
      <rect width="90" height="160" fill="url(#art2sun)" rx="10"/>
      {/* Horizon line */}
      <rect x="0" y="95" width="90" height="2" fill="hsl(38,55%,90%)" opacity="0.6"/>
      {/* Reflection lines */}
      {[0,1,2,3].map(i => (
        <rect key={i} x={10 + i * 5} y={100 + i * 12} width={70 - i * 10} height="1.5"
          rx="1" fill="hsl(38,55%,90%)" opacity={0.3 - i * 0.05}/>
      ))}
      {/* Ground */}
      <path d="M0 140 Q45 130 90 140 L90 160 L0 160Z" fill="hsl(225,45%,18%)" opacity="0.8"/>
      {/* Stars */}
      {[[15,20],[70,15],[35,8],[55,30],[20,40],[75,35]].map(([cx,cy],i) => (
        <circle key={i} cx={cx} cy={cy} r="1" fill="white" opacity="0.5"/>
      ))}
    </svg>
  );
}

function WallpaperArt3() {
  /* Student / focus / mist path — ascending path, cool misty blues */
  return (
    <svg viewBox="0 0 90 160" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <defs>
        <linearGradient id="art3bg" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="hsl(210,30%,92%)"/>
          <stop offset="100%" stopColor="hsl(220,25%,82%)"/>
        </linearGradient>
        <linearGradient id="art3mist" x1="0%" y1="100%" x2="0%" y2="0%">
          <stop offset="0%" stopColor="hsl(210,30%,96%)" stopOpacity="0.9"/>
          <stop offset="100%" stopColor="hsl(210,30%,96%)" stopOpacity="0"/>
        </linearGradient>
      </defs>
      <rect width="90" height="160" fill="url(#art3bg)" rx="10"/>
      {/* Distant hills */}
      <path d="M-5 100 Q20 70 40 80 Q60 90 95 65 L95 160 L-5 160Z"
        fill="hsl(220,25%,70%)" opacity="0.4"/>
      <path d="M-5 120 Q25 90 50 100 Q70 108 95 90 L95 160 L-5 160Z"
        fill="hsl(220,30%,55%)" opacity="0.3"/>
      {/* Path — ascending from bottom center toward top */}
      <path d="M45 160 Q44 130 42 105 Q40 80 38 55 Q37 40 40 25"
        stroke="hsl(225,45%,32%)" strokeOpacity="0.5" strokeWidth="4"
        strokeLinecap="round" fill="none"/>
      {/* Path glow */}
      <path d="M45 160 Q44 130 42 105 Q40 80 38 55 Q37 40 40 25"
        stroke="white" strokeOpacity="0.4" strokeWidth="2"
        strokeLinecap="round" fill="none"/>
      {/* Mist overlay */}
      <rect x="0" y="0" width="90" height="160" fill="url(#art3mist)" rx="10"/>
      {/* Light at the end of path */}
      <circle cx="40" cy="22" r="12" fill="hsl(38,55%,80%)" opacity="0.55"/>
      <circle cx="40" cy="22" r="6" fill="hsl(38,55%,90%)" opacity="0.8"/>
    </svg>
  );
}

function WallpaperArt4() {
  /* Anime / train station / nostalgic — warm painted dusk, arch silhouette */
  return (
    <svg viewBox="0 0 90 160" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <defs>
        <linearGradient id="art4sky" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="hsl(20,35%,20%)"/>
          <stop offset="40%" stopColor="hsl(25,55%,40%)"/>
          <stop offset="75%" stopColor="hsl(35,65%,55%)"/>
          <stop offset="100%" stopColor="hsl(38,55%,68%)"/>
        </linearGradient>
        <radialGradient id="art4sun" cx="50%" cy="65%" r="40%">
          <stop offset="0%" stopColor="hsl(38,75%,75%)" stopOpacity="0.9"/>
          <stop offset="70%" stopColor="hsl(38,65%,65%)" stopOpacity="0.3"/>
          <stop offset="100%" stopColor="hsl(38,55%,55%)" stopOpacity="0"/>
        </radialGradient>
      </defs>
      <rect width="90" height="160" fill="url(#art4sky)" rx="10"/>
      <rect width="90" height="160" fill="url(#art4sun)" rx="10"/>
      {/* Platform/ground */}
      <rect x="0" y="130" width="90" height="30" fill="hsl(20,30%,12%)" opacity="0.9" rx="0"/>
      {/* Station arch */}
      <path d="M15 130 L15 80 Q15 55 45 55 Q75 55 75 80 L75 130Z"
        fill="hsl(20,25%,10%)" opacity="0.85"/>
      {/* Arch opening (glowing from inside) */}
      <path d="M22 130 L22 83 Q22 62 45 62 Q68 62 68 83 L68 130Z"
        fill="hsl(38,55%,68%)" opacity="0.4"/>
      {/* Track lines */}
      <rect x="38" y="110" width="4" height="20" fill="hsl(38,55%,80%)" opacity="0.5"/>
      <rect x="48" y="110" width="4" height="20" fill="hsl(38,55%,80%)" opacity="0.5"/>
      {/* Light poles */}
      <rect x="20" y="70" width="2" height="60" fill="hsl(20,25%,10%)" opacity="0.7"/>
      <rect x="68" y="70" width="2" height="60" fill="hsl(20,25%,10%)" opacity="0.7"/>
      <circle cx="21" cy="68" r="4" fill="hsl(38,55%,80%)" opacity="0.8"/>
      <circle cx="69" cy="68" r="4" fill="hsl(38,55%,80%)" opacity="0.8"/>
    </svg>
  );
}

const wallpaperArts = [WallpaperArt1, WallpaperArt2, WallpaperArt3, WallpaperArt4];

export function Stories() {
  return (
    <section id="stories" className="py-12 md:py-20 lg:py-24 bg-secondary/20 border-y border-border/30">
      <div className="container mx-auto max-w-6xl px-4">
        <div className="max-w-2xl mb-8 md:mb-14">
          <h2 className="text-2xl md:text-3xl lg:text-4xl mb-3 md:mb-4">
            <strong style={{ color: "hsl(225 45% 32%)" }}>Stories</strong>{" "}
            <span className="font-normal text-muted-foreground">over pixels</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Real visions, brought to <strong className="font-semibold text-foreground">your screen.</strong>
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
          {content.stories.cards.map((card, i) => {
            const Art = wallpaperArts[i];
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.98 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="bg-card border border-border/50 rounded-2xl p-4 md:p-6 lg:p-8 flex flex-row gap-4 md:gap-6 hover:shadow-md transition-shadow"
              >
                <div className="flex-1 space-y-2 md:space-y-4">
                  <div>
                    <div
                      className="text-xs font-bold tracking-widest uppercase mb-1"
                      style={{ color: "hsl(38 55% 48%)" }}
                    >
                      The Intention
                    </div>
                    <p className="text-foreground font-medium">"{card.intention}"</p>
                  </div>
                  <div>
                    <div
                      className="text-xs font-bold tracking-widest uppercase mb-1"
                      style={{ color: "hsl(225 45% 32% / 0.7)" }}
                    >
                      The Mood
                    </div>
                    <p className="text-sm text-foreground/80">{card.mood}</p>
                  </div>
                  <div>
                    <div
                      className="text-xs font-bold tracking-widest uppercase mb-1"
                      style={{ color: "hsl(225 45% 32% / 0.7)" }}
                    >
                      The Result
                    </div>
                    <p className="text-sm italic" style={{ color: "hsl(220 10% 45%)" }}>
                      {card.result}
                    </p>
                  </div>
                </div>

                {/* Wallpaper preview */}
                <div className="w-16 sm:w-20 md:w-28 shrink-0 aspect-[9/16] rounded-xl overflow-hidden border border-border/30 shadow-sm">
                  <Art />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
