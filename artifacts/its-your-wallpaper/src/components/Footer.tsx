import { content } from "@/constants/content";
import { Link } from "wouter";
import { Instagram, ExternalLink, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-background border-t border-border/60 py-14">
      <div className="container mx-auto max-w-6xl px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
          {/* Brand */}
          <div>
            <Link href="/" className="text-foreground hover:opacity-80 transition-opacity block mb-2">
              <span style={{ fontFamily: "'Dancing Script', cursive", fontSize: "1.8rem", fontWeight: 700 }}>
                {content.footer.logo}
              </span>
            </Link>
            <p className="text-sm text-muted-foreground">{content.footer.tagline}</p>
          </div>

          {/* Contact */}
          <div className="flex flex-col gap-3">
            <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-1">Contact</p>
            <a
              href={`mailto:${content.footer.email}`}
              className="flex items-center gap-2 text-sm text-foreground hover:text-primary transition-colors"
              data-testid="link-footer-email"
            >
              <Mail className="w-4 h-4 shrink-0" />
              {content.footer.email}
            </a>
          </div>

          {/* Social */}
          <div className="flex flex-col gap-3">
            <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-1">Follow Us</p>
            <a
              href="https://instagram.com/itsyourwallpaper"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-foreground hover:text-primary transition-colors"
              data-testid="link-footer-instagram"
            >
              <Instagram className="w-4 h-4 shrink-0" />
              @itsyourwallpaper
            </a>
            <a
              href="https://itsyourwallpaper.in"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-foreground hover:text-primary transition-colors"
              data-testid="link-footer-website"
            >
              <ExternalLink className="w-4 h-4 shrink-0" />
              itsyourwallpaper.in
            </a>
          </div>
        </div>

        <div className="border-t border-border/40 pt-6 text-center">
          <p className="text-xs text-muted-foreground">{content.footer.privacy}</p>
        </div>
      </div>
    </footer>
  );
}
