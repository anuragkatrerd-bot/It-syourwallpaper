import { Button } from "@/components/ui/button";
import { content } from "@/constants/content";
import { Link } from "wouter";
import { FcGoogle } from "react-icons/fc";
import { LogOut, Menu, X, ClipboardList } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useState, useEffect } from "react";
import { NavRabbit } from "@/components/NavRabbit";
import { motion, AnimatePresence } from "framer-motion";
import { supabase } from "@/lib/supabase";
import { CategoryRequestForm } from "@/components/CategoryRequestForm";

export function Header() {
  const { user, signIn, signOut } = useAuth();
  const [showMenu, setShowMenu] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [orderCount, setOrderCount] = useState<number | null>(null);
  const [showCategoryDropdown, setShowCategoryDropdown] = useState(false);
  const [isCategoryModalOpen, setIsCategoryModalOpen] = useState(false);
  const [modalCategory, setModalCategory] = useState<"sticker" | "online_card">("sticker");

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
    setShowMenu(false);
    setMobileOpen(false);
  };

  useEffect(() => {
    if (user) {
      const fetchOrderCount = async () => {
        try {
          const { count, error } = await supabase
            .from("wallpaper_requests")
            .select("*", { count: "exact", head: true })
            .eq("user_id", user.id);
          
          if (!error && count !== null) {
            setOrderCount(count);
          }
        } catch (e) {
          console.error("Error fetching order count:", e);
        }
      };
      fetchOrderCount();
    } else {
      setOrderCount(null);
    }
  }, [user]);

  // Fetch count on menu open too just to keep it fresh
  useEffect(() => {
    if (showMenu && user) {
      const refreshCount = async () => {
        const { count } = await supabase
          .from("wallpaper_requests")
          .select("*", { count: "exact", head: true })
          .eq("user_id", user.id);
        if (count !== null) setOrderCount(count);
      };
      refreshCount();
    }
  }, [showMenu, user]);

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/90 backdrop-blur-md transition-all duration-300">
        {/* Rabbit — desktop only */}
        <div className="hidden md:block">
          <NavRabbit />
        </div>

        <div className="relative container mx-auto max-w-6xl px-4 h-14 md:h-16 flex items-center justify-between z-10">
          {/* Logo */}
          <Link href="/" className="text-foreground hover:opacity-80 transition-opacity shrink-0">
            <span style={{ fontFamily: "'Dancing Script', cursive", fontSize: "1.55rem", fontWeight: 700, letterSpacing: "-0.01em", lineHeight: 1 }}>
              {content.header.logo}
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-6 lg:gap-8">
            <button
              onClick={() => scrollTo("how-it-works")}
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
            >
              How It Works
            </button>

            <button
              onClick={() => {
                setModalCategory("online_card");
                setIsCategoryModalOpen(true);
              }}
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
            >
              Online Cards
            </button>

            <button
              onClick={() => scrollTo("testimonials")}
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
            >
              Testimonials
            </button>
            <button
              onClick={() => scrollTo("pricing")}
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
            >
              Pricing
            </button>
            <button
              onClick={() => scrollTo("privacy")}
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
            >
              Privacy
            </button>
          </nav>

          {/* Desktop right actions */}
          <div className="hidden md:flex items-center gap-3">
            {!user ? (
              <button
                data-testid="button-header-signin"
                onClick={signIn}
                className="flex items-center gap-2 h-9 px-3 lg:px-4 rounded-full text-sm font-medium border transition-all duration-200 hover:shadow-sm"
                style={{ background: "white", border: "1px solid hsl(225 12% 88%)", color: "hsl(220 20% 20%)" }}
              >
                <FcGoogle className="w-4 h-4 shrink-0" />
                <span>Sign In</span>
              </button>
            ) : (
              <div className="relative">
                <button
                  data-testid="button-header-profile"
                  onClick={() => setShowMenu((v) => !v)}
                  className="flex items-center gap-2 h-9 px-3 rounded-full border text-sm font-medium transition-all hover:shadow-sm"
                  style={{ border: "1px solid hsl(225 12% 88%)", background: "hsl(225 15% 96%)", color: "hsl(225 45% 32%)" }}
                >
                  <span className="flex items-center justify-center w-6 h-6 rounded-full text-xs font-bold text-white shrink-0" style={{ background: "hsl(225 45% 32%)" }}>
                    {user.initials}
                  </span>
                  <span className="max-w-[100px] truncate">{user.name}</span>
                </button>
                
                {showMenu && (
                  <div className="absolute right-0 top-11 w-52 rounded-xl border bg-card shadow-lg p-1.5 z-50 animate-in fade-in slide-in-from-top-2 duration-150" style={{ borderColor: "hsl(225 12% 91%)" }}>
                    <div className="px-3 py-2 border-b mb-1" style={{ borderColor: "hsl(225 12% 91%)" }}>
                      <p className="text-xs font-semibold text-foreground truncate">{user.name}</p>
                      <p className="text-xs text-muted-foreground truncate">{user.email}</p>
                      <div className="flex items-center gap-1.5 mt-1.5 pt-1.5 border-t text-[11px] font-medium text-muted-foreground" style={{ borderColor: "hsl(225 12% 95%)" }}>
                        <ClipboardList className="w-3.5 h-3.5" />
                        <span>Orders submitted: <strong className="text-foreground">{orderCount !== null ? orderCount : "..."}</strong></span>
                      </div>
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
            
            {/* CTA Button - always visible in desktop */}
            <Button
              onClick={() => scrollTo("request")}
              className="rounded-full bg-primary hover:bg-primary/90 text-primary-foreground px-4 lg:px-6 text-sm shadow-sm hover:shadow transition-all"
              data-testid="button-header-cta"
            >
              {content.header.cta}
            </Button>
          </div>

          {/* Mobile right: CTA + hamburger */}
          <div className="flex md:hidden items-center gap-2">
            <Button
              onClick={() => scrollTo("request")}
              className="rounded-full bg-primary hover:bg-primary/90 text-primary-foreground px-4 h-8 text-xs shadow-sm"
              data-testid="button-header-cta-mobile"
            >
              Share Vision
            </Button>
            <button
              onClick={() => setMobileOpen((v) => !v)}
              className="flex items-center justify-center w-8 h-8 rounded-lg border text-foreground transition-colors hover:bg-secondary/60"
              style={{ borderColor: "hsl(225 12% 88%)" }}
              aria-label="Menu"
            >
              {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile slide-down menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: "easeInOut" }}
            className="md:hidden sticky top-14 z-40 w-full border-b border-border/40 bg-background/95 backdrop-blur-md overflow-hidden"
          >
            <div className="container mx-auto max-w-6xl px-4 py-4 flex flex-col gap-1">
              <button
                onClick={() => scrollTo("how-it-works")}
                className="text-left text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-secondary/50 rounded-lg px-3 py-2.5 transition-colors"
              >
                How It Works
              </button>

              <button
                onClick={() => {
                  setModalCategory("online_card");
                  setIsCategoryModalOpen(true);
                  setMobileOpen(false);
                }}
                className="text-left text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-secondary/50 rounded-lg px-3 py-2.5 transition-colors flex items-center justify-between"
              >
                <span>✉️ Online Cards</span>
                <span className="text-[10px] font-bold px-2 py-0.5 bg-primary/10 text-primary rounded-full">₹300</span>
              </button>

              <button
                onClick={() => scrollTo("testimonials")}
                className="text-left text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-secondary/50 rounded-lg px-3 py-2.5 transition-colors"
              >
                Testimonials
              </button>
              <button
                onClick={() => scrollTo("pricing")}
                className="text-left text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-secondary/50 rounded-lg px-3 py-2.5 transition-colors"
              >
                Pricing
              </button>
              <button
                onClick={() => scrollTo("privacy")}
                className="text-left text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-secondary/50 rounded-lg px-3 py-2.5 transition-colors"
              >
                Privacy
              </button>

              <div className="h-px bg-border/50 my-2" />

              {!user ? (
                <button
                  onClick={() => { signIn(); setMobileOpen(false); }}
                  className="flex items-center gap-2 h-10 px-3 rounded-lg text-sm font-medium border transition-all"
                  style={{ background: "white", border: "1px solid hsl(225 12% 88%)", color: "hsl(220 20% 20%)" }}
                >
                  <FcGoogle className="w-4 h-4 shrink-0" />
                  Continue with Google
                </button>
              ) : (
                <div className="flex flex-col gap-2 p-3 bg-secondary/20 rounded-xl border border-border/40">
                  <div className="flex items-center gap-2">
                    <span className="flex items-center justify-center w-7 h-7 rounded-full text-xs font-bold text-white" style={{ background: "hsl(225 45% 32%)" }}>
                      {user.initials}
                    </span>
                    <div>
                      <p className="text-xs font-semibold">{user.name}</p>
                      <p className="text-xs text-muted-foreground">{user.email}</p>
                      <p className="text-[10px] text-muted-foreground mt-0.5">Orders submitted: <strong className="text-foreground">{orderCount !== null ? orderCount : "..."}</strong></p>
                    </div>
                  </div>
                  <button
                    onClick={() => { signOut(); setMobileOpen(false); }}
                    className="flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-lg hover:bg-secondary border text-left mt-1"
                    style={{ color: "hsl(0 70% 50%)" }}
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    Sign out
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <CategoryRequestForm 
        isOpen={isCategoryModalOpen} 
        onClose={() => setIsCategoryModalOpen(false)} 
        defaultCategory={modalCategory} 
      />
    </>
  );
}
