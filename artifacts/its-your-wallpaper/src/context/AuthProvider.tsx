import { useState, useEffect } from "react";
import { 
  signInWithPopup, 
  signOut as firebaseSignOut, 
  onAuthStateChanged 
} from "firebase/auth";
import { auth, googleProvider } from "@/lib/firebase";
import { toast } from "@/hooks/use-toast";
import { supabase } from "@/lib/supabase";
import { AuthContext, User } from "./AuthContext";

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      if (firebaseUser) {
        setUser({
          id: firebaseUser.uid,
          name: firebaseUser.displayName || "User",
          email: firebaseUser.email || "",
          initials: firebaseUser.displayName
            ? firebaseUser.displayName.split(" ").map(n => n[0]).join("").toUpperCase()
            : "U",
          photoURL: firebaseUser.photoURL || undefined
        });

        // Register user profile on Supabase on first sign-in
        const checkUserProfile = async () => {
          try {
            const { data, error } = await supabase
              .from("users_custom")
              .select("id")
              .eq("id", firebaseUser.uid)
              .maybeSingle();

            if (error) throw error;

            if (!data) {
              // First time signing in!
              const { error: insertError } = await supabase
                .from("users_custom")
                .insert({
                  id: firebaseUser.uid,
                  name: firebaseUser.displayName || "User",
                  email: firebaseUser.email || "",
                  photo_url: firebaseUser.photoURL || null,
                  first_login_at: new Date().toISOString(),
                });

              if (insertError) throw insertError;

              toast({
                title: "Welcome! 🎉",
                description: `Successfully registered profile for ${firebaseUser.displayName || "User"}!`,
              });
            }
          } catch (err: any) {
            console.error("Supabase Profile Sync Error:", err);
          }
        };

        checkUserProfile();
      } else {
        setUser(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const signIn = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (error: any) {
      console.error("Google Sign-In Error:", error);
      toast({
        title: "Sign-In Failed",
        description: error.message || "Failed to authenticate with Google.",
        variant: "destructive"
      });
    }
  };

  const signOut = async () => {
    try {
      await firebaseSignOut(auth);
    } catch (error) {
      console.error("Sign-Out Error:", error);
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, signIn, signOut }}>
      {!loading && children}
    </AuthContext.Provider>
  );
}
