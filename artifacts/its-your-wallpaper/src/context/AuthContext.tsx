import { createContext, useContext } from "react";

export interface User {
  id: string;
  name: string;
  email: string;
  initials: string;
  photoURL?: string;
}

export interface AuthContextValue {
  loading: boolean;
  user: User | null;
  signIn: () => Promise<void>;
  signOut: () => Promise<void>;
}

export const AuthContext = createContext<AuthContextValue>({
  user: null,
  loading: true,
  signIn: async () => {},
  signOut: async () => {},
});

export function useAuth() {
  return useContext(AuthContext);
}
