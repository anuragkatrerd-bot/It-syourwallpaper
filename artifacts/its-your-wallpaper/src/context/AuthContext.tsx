import { createContext, useContext, useState } from "react";

interface User {
  name: string;
  email: string;
  initials: string;
}

interface AuthContextValue {
  user: User | null;
  signIn: (user: User) => void;
  signOut: () => void;
}

const AuthContext = createContext<AuthContextValue>({
  user: null,
  signIn: () => {},
  signOut: () => {},
});

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  const signIn = (u: User) => setUser(u);
  const signOut = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}

/** Simulates Google OAuth — replace window.open with a real OAuth popup + callback */
export function mockGoogleSignIn(signIn: (u: User) => void) {
  // TODO: Replace with real Google OAuth2 flow (e.g. @react-oauth/google or Firebase Auth)
  // For now we simulate an immediate sign-in with a demo user
  signIn({
    name: "Demo User",
    email: "demo@example.com",
    initials: "DU",
  });
}
