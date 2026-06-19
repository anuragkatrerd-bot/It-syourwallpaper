import { Button } from "@/components/ui/button";
import { content } from "@/constants/content";
import { Link } from "wouter";

export function Header() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-md transition-all duration-300">
      <div className="container mx-auto max-w-6xl px-4 h-16 flex items-center justify-between">
        <Link href="/" className="text-foreground hover:opacity-80 transition-opacity">
          <span style={{ fontFamily: "'Dancing Script', cursive", fontSize: "1.75rem", fontWeight: 700, letterSpacing: "-0.01em", lineHeight: 1 }}>
            {content.header.logo}
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {content.header.navLinks.map((link) => (
            <button
              key={link.name}
              onClick={() => scrollTo(link.href.substring(1))}
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              {link.name}
            </button>
          ))}
        </nav>

        <div className="flex items-center">
          <Button
            onClick={() => scrollTo("request")}
            className="rounded-full bg-primary hover:bg-primary/90 text-primary-foreground px-6 shadow-sm hover:shadow transition-all"
          >
            {content.header.cta}
          </Button>
        </div>
      </div>
    </header>
  );
}
