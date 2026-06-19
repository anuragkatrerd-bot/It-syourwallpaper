import { content } from "@/constants/content";
import { Link } from "wouter";
import { Instagram, ExternalLink, Mail } from "lucide-react";

function GeometricBackground() {
  return (
    <svg
      viewBox="0 0 1200 280"
      xmlns="http://www.w3.org/2000/svg"
      className="absolute inset-0 w-full h-full"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      {/* Large hollow hexagon — top left */}
      <polygon
        points="80,20 140,20 170,72 140,124 80,124 50,72"
        fill="none" stroke="hsl(225 45% 28% / 0.22)" strokeWidth="1.8"
      />
      <polygon
        points="80,20 140,20 170,72 140,124 80,124 50,72"
        fill="hsl(225 45% 28% / 0.07)"
      />
      {/* Small hexagon nested */}
      <polygon
        points="95,42 125,42 140,68 125,94 95,94 80,68"
        fill="none" stroke="hsl(38 55% 42% / 0.28)" strokeWidth="1.2"
      />

      {/* Triangle cluster — upper right */}
      <polygon points="1050,10 1100,80 1000,80" fill="none" stroke="hsl(225 45% 28% / 0.20)" strokeWidth="1.8"/>
      <polygon points="1075,35 1112,100 1038,100" fill="hsl(38 55% 42% / 0.09)" stroke="hsl(38 55% 42% / 0.24)" strokeWidth="1.2"/>
      <polygon points="1120,5 1155,60 1085,60" fill="none" stroke="hsl(225 45% 28% / 0.16)" strokeWidth="1.2"/>

      {/* Circle rings — center */}
      <circle cx="600" cy="50" r="60" fill="none" stroke="hsl(225 45% 28% / 0.14)" strokeWidth="1.5"/>
      <circle cx="600" cy="50" r="38" fill="none" stroke="hsl(38 55% 42% / 0.20)" strokeWidth="1.2"/>
      <circle cx="600" cy="50" r="18" fill="hsl(225 45% 28% / 0.08)" stroke="hsl(225 45% 28% / 0.22)" strokeWidth="1.2"/>

      {/* Diagonal line grid — left quarter */}
      {[-40, -20, 0, 20, 40, 60, 80].map((offset, i) => (
        <line
          key={i}
          x1={200 + offset} y1={0}
          x2={300 + offset} y2={280}
          stroke="hsl(225 45% 28% / 0.13)" strokeWidth="0.9"
        />
      ))}

      {/* Diagonal line grid — right quarter */}
      {[-40, -20, 0, 20, 40, 60, 80].map((offset, i) => (
        <line
          key={i}
          x1={820 + offset} y1={0}
          x2={920 + offset} y2={280}
          stroke="hsl(38 55% 42% / 0.14)" strokeWidth="0.9"
        />
      ))}

      {/* Large outlined diamond — bottom center-left */}
      <polygon
        points="350,200 400,155 450,200 400,245"
        fill="none" stroke="hsl(225 45% 28% / 0.20)" strokeWidth="1.8"
      />
      <polygon
        points="365,200 400,170 435,200 400,230"
        fill="hsl(38 55% 42% / 0.09)" stroke="hsl(38 55% 42% / 0.24)" strokeWidth="1.2"
      />

      {/* Floating dots */}
      {[
        [160, 160], [220, 240], [500, 220], [680, 170], [760, 250],
        [900, 190], [970, 140], [1140, 200], [1170, 250],
      ].map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r={i % 2 === 0 ? 3.5 : 2.5}
          fill={i % 3 === 0 ? "hsl(38 55% 42% / 0.32)" : "hsl(225 45% 28% / 0.24)"}
        />
      ))}

      {/* Cross marks */}
      {[[480, 130], [730, 100], [1060, 230]].map(([cx, cy], i) => (
        <g key={i}>
          <line x1={cx - 7} y1={cy} x2={cx + 7} y2={cy} stroke="hsl(225 45% 28% / 0.28)" strokeWidth="1.4"/>
          <line x1={cx} y1={cy - 7} x2={cx} y2={cy + 7} stroke="hsl(225 45% 28% / 0.28)" strokeWidth="1.4"/>
        </g>
      ))}

      {/* Long horizontal accent lines */}
      <line x1="0" y1="270" x2="320" y2="270" stroke="hsl(225 45% 28% / 0.16)" strokeWidth="1.2"/>
      <line x1="880" y1="270" x2="1200" y2="270" stroke="hsl(38 55% 42% / 0.18)" strokeWidth="1.2"/>
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="relative border-t border-border/60 py-14 overflow-hidden"
      style={{ background: "hsl(225 20% 98%)" }}>
      <GeometricBackground />

      <div className="relative z-10 container mx-auto max-w-6xl px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
          {/* Brand */}
          <div>
            <Link href="/" className="hover:opacity-80 transition-opacity block mb-2">
              <span style={{ fontFamily: "'Dancing Script', cursive", fontSize: "1.8rem", fontWeight: 700, color: "hsl(225 45% 32%)" }}>
                {content.footer.logo}
              </span>
            </Link>
            <p className="text-sm" style={{ color: "hsl(220 10% 45%)" }}>
              {content.footer.tagline}
            </p>
          </div>

          {/* Contact */}
          <div className="flex flex-col gap-3">
            <p className="text-xs font-bold uppercase tracking-widest mb-1" style={{ color: "hsl(38 55% 48%)" }}>
              Contact
            </p>
            <a
              href={`mailto:${content.footer.email}`}
              className="flex items-center gap-2 text-sm hover:opacity-70 transition-opacity"
              style={{ color: "hsl(225 45% 32%)" }}
              data-testid="link-footer-email"
            >
              <Mail className="w-4 h-4 shrink-0" />
              {content.footer.email}
            </a>
          </div>

          {/* Social */}
          <div className="flex flex-col gap-3">
            <p className="text-xs font-bold uppercase tracking-widest mb-1" style={{ color: "hsl(38 55% 48%)" }}>
              Follow Us
            </p>
            <a
              href="https://instagram.com/itsyourwallpaper"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm hover:opacity-70 transition-opacity"
              style={{ color: "hsl(225 45% 32%)" }}
              data-testid="link-footer-instagram"
            >
              <Instagram className="w-4 h-4 shrink-0" />
              @itsyourwallpaper
            </a>
            <a
              href="https://itsyourwallpaper.in"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm hover:opacity-70 transition-opacity"
              style={{ color: "hsl(225 45% 32%)" }}
              data-testid="link-footer-website"
            >
              <ExternalLink className="w-4 h-4 shrink-0" />
              itsyourwallpaper.in
            </a>
          </div>
        </div>

        <div className="border-t border-border/40 pt-6 text-center">
          <p className="text-xs" style={{ color: "hsl(220 10% 60%)" }}>{content.footer.privacy}</p>
        </div>
      </div>
    </footer>
  );
}
