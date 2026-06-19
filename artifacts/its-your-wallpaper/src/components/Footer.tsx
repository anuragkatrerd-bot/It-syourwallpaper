import { content } from "@/constants/content";
import { Link } from "wouter";

export function Footer() {
  return (
    <footer className="bg-background border-t border-border/60 py-12">
      <div className="container mx-auto max-w-6xl px-4">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <Link href="/" className="font-serif font-medium text-2xl text-foreground block mb-2">
              {content.footer.logo}
            </Link>
            <p className="text-sm text-muted-foreground">{content.footer.tagline}</p>
          </div>
          
          <div className="flex flex-col items-center md:items-end gap-2">
            <a href={`mailto:${content.footer.email}`} className="text-sm font-medium hover:text-primary transition-colors">
              {content.footer.email}
            </a>
            <p className="text-xs text-muted-foreground">{content.footer.privacy}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
