import { Button } from "@/components/ui/button";
import { content } from "@/constants/content";
import { Link } from "wouter";
import { FcGoogle } from "react-icons/fc";
import { LogOut } from "lucide-react";
import { useAuth, mockGoogleSignIn } from "@/context/AuthContext";
import { useState } from "react";
import { NavRabbit } from "@/components/NavRabbit";

export function Header() {
  const { user, signIn, signOut } = useAuth();
  const [showMenu, setShowMenu] = useState(false);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
    setShowMenu(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-md transition-all duration-300 overflow-hidden">
      {/* Wandering rabbit */}
      <NavRabbit />
      <div className="relative container mx-auto max-w-6xl px-4 h-16 flex items-center justify-between z-10">
        {/* Logo */}
        <Link href="/" className="text-foreground hover:opacity-80 transition-opacity">
          <span style={{ fontFamily: "'Dancing Script', cursive", fontSize: "1.75rem", fontWeight: 700, letterSpacing: "-0.01em", lineHeight: 1 }}>
            {content.header.logo}
          </span>
        </Link>

        {/* Nav */}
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

        {/* Right actions */}
        <div className="flex items-center gap-3">
          {!user ? (
            <>
              {/* Sign In button */}
              <button
                data-testid="button-header-signin"
                onClick={() => mockGoogleSignIn(signIn)}
                className="hidden sm:flex items-center gap-2 h-9 px-4 rounded-full text-sm font-medium border transition-all duration-200 hover:shadow-sm"
                style={{
                  background: "white",
                  border: "1px solid hsl(225 12% 88%)",
                  color: "hsl(220 20% 20%)",
                }}
              >
                <FcGoogle className="w-4 h-4 shrink-0" />
                Sign In
              </button>
              <Button
                onClick={() => scrollTo("request")}
                className="rounded-full bg-primary hover:bg-primary/90 text-primary-foreground px-6 shadow-sm hover:shadow transition-all"
                data-testid="button-header-cta"
              >
                {content.header.cta}
              </Button>
            </>
          ) : (
            /* Profile avatar when signed in */
            <div className="relative">
              <button
                data-testid="button-header-profile"
                onClick={() => setShowMenu((v) => !v)}
                className="flex items-center gap-2 h-9 px-3 rounded-full border text-sm font-medium transition-all hover:shadow-sm"
                style={{
                  border: "1px solid hsl(225 12% 88%)",
                  background: "hsl(225 15% 96%)",
                  color: "hsl(225 45% 32%)",
                }}
              >
                {/* Avatar circle */}
                <span
                  className="flex items-center justify-center w-6 h-6 rounded-full text-xs font-bold text-white shrink-0"
                  style={{ background: "hsl(225 45% 32%)" }}
                >
                  {user.initials}
                </span>
                <span className="hidden sm:inline max-w-[100px] truncate">{user.name}</span>
              </button>

              {/* Dropdown */}
              {showMenu && (
                <div
                  className="absolute right-0 top-11 w-48 rounded-xl border bg-card shadow-lg p-1.5 z-50"
                  style={{ borderColor: "hsl(225 12% 91%)" }}
                >
                  <div className="px-3 py-2 border-b mb-1" style={{ borderColor: "hsl(225 12% 91%)" }}>
                    <p className="text-xs font-semibold text-foreground truncate">{user.name}</p>
                    <p className="text-xs text-muted-foreground truncate">{user.email}</p>
                  </div>
                  <button
                    onClick={() => { signOut(); setShowMenu(false); }}
                    className="w-full flex items-center gap-2 px-3 py-2 text-sm rounded-lg hover:bg-secondary/60 transition-colors text-left"
                    style={{ color: "hsl(0 70% 50%)" }}
                    data-testid="button-signout"
                  >
                    <LogOut className="w-4 h-4" />
                    Sign out
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
