import { createContext, useContext, useEffect, useState } from "react";
import type { ReactNode } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../firebase";
import type { AppUser } from "../types/user";

// --- 1️⃣ Define the shape of the context ---
interface AuthContextProps {
  user: AppUser | null;
  loading: boolean;
}

// --- 2️⃣ Create the context with default values ---
const AuthContext = createContext<AuthContextProps>({
  user: null,
  loading: true,
});

// --- 3️⃣ Create the provider component ---
export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<AppUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      if (!firebaseUser) {
        setUser(null);
        setLoading(false);
        return;
      }
    });

    // Cleanup listener on unmount
    return () => unsubscribe();
  }, []);

  // --- 5️⃣ Provide the context value ---
  return (
    <AuthContext.Provider value={{ user, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

// --- 6️⃣ Export a custom hook for easier usage ---
export const useAuthContext = () => useContext(AuthContext);
