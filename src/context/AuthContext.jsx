
import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../lib/firebase";

const AuthContext = createContext(null);

const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:3000";

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [userProfile, setUserProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    const unsubscribe = onAuthStateChanged(
      auth,
      async (currentUser) => {
        if (!active) return;

        setLoading(true);
        setUser(currentUser);
        setUserProfile(null);

        if (!currentUser) {
          setLoading(false);
          return;
        }

        try {
          const token = await currentUser.getIdToken();

          // Create or update user in database
          const createResponse = await fetch(
            `${API_URL}/api/users`,
            {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
              },
              body: JSON.stringify({
                name: currentUser.displayName || "",
                photoURL: currentUser.photoURL || "",
              }),
            }
          );

          if (!createResponse.ok) {
            throw new Error("Failed to create or update user.");
          }

          // Get user profile from backend
          const profileResponse = await fetch(
            `${API_URL}/api/users/me`,
            {
              method: "GET",
              headers: {
                Authorization: `Bearer ${token}`,
              },
            }
          );

          if (!profileResponse.ok) {
            throw new Error("Failed to load user profile.");
          }

          const responseData = await profileResponse.json();

          // Support different backend response structures
          const profile =
            responseData.user ||
            responseData.data?.user ||
            responseData.data ||
            responseData;

          if (!profile || typeof profile !== "object") {
            throw new Error("Invalid user profile response.");
          }

          if (active) {
            setUserProfile(profile);
          }

          console.log("User Profile:", profile);
          console.log("User Role:", profile.role);

        } catch (error) {
          console.error("Auth Error:", error);

          if (active) {
            setUserProfile(null);
          }
        } finally {
          if (active) {
            setLoading(false);
          }
        }
      }
    );

    return () => {
      active = false;
      unsubscribe();
    };
  }, []);

  const role =
    userProfile?.role?.toLowerCase()?.trim() || null;

  const authInfo = {
    user,
    userProfile,
    role,
    loading,
  };

  return (
    <AuthContext.Provider value={authInfo}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
