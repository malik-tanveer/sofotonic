import { useEffect, useState, type ReactNode } from "react";
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  type User,
} from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { auth, db, isFirebaseConfigured } from "../lib/firebase";
import { logAdminActivity } from "../lib/cmsService";
import { AuthContext } from "./authContextDef";

async function verifyAdminUid(uid: string): Promise<boolean> {
  if (!db) return false;
  try {
    const adminSnap = await getDoc(doc(db, "admins", uid));
    return adminSnap.exists() && adminSnap.data()?.active === true;
  } catch {
    return false;
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(isFirebaseConfigured);
  const [authError, setAuthError] = useState<string | null>(null);

  useEffect(() => {
    if (!auth || !isFirebaseConfigured) {
      return;
    }
    const authInstance = auth;

    const unsubscribe = onAuthStateChanged(authInstance, async (firebaseUser) => {
      if (!firebaseUser) {
        setUser(null);
        setIsAdmin(false);
        setLoading(false);
        return;
      }

      const authorized = await verifyAdminUid(firebaseUser.uid);
      if (authorized) {
        setUser(firebaseUser);
        setIsAdmin(true);
      } else {
        await signOut(authInstance);
        setUser(null);
        setIsAdmin(false);
        setAuthError(
          "Access denied. This account is not authorized as a Sofotonic admin."
        );
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    setAuthError(null);
    if (!auth || !isFirebaseConfigured) {
      setAuthError(
        "Firebase is not configured. Add your VITE_FIREBASE_* keys to .env first."
      );
      return false;
    }

    try {
      const cred = await signInWithEmailAndPassword(auth, email.trim(), password);
      const authorized = await verifyAdminUid(cred.user.uid);
      if (!authorized) {
        await signOut(auth);
        setUser(null);
        setIsAdmin(false);
        setAuthError(
          "This account is not authorized as an admin. Verify your UID in Firestore admins/{uid}."
        );
        return false;
      }
      setUser(cred.user);
      setIsAdmin(true);
      await logAdminActivity("Admin signed in", cred.user.email || cred.user.uid, "auth");
      return true;
    } catch (err: unknown) {
      const code =
        typeof err === "object" && err && "code" in err
          ? String((err as { code: unknown }).code)
          : "";
      if (
        code === "auth/invalid-credential" ||
        code === "auth/wrong-password" ||
        code === "auth/user-not-found"
      ) {
        setAuthError("Invalid email address or password.");
      } else if (code === "auth/too-many-requests") {
        setAuthError("Too many failed attempts. Please wait a moment and try again.");
      } else {
        setAuthError("Authentication failed. Please check your credentials and try again.");
      }
      return false;
    }
  };

  const logout = async (): Promise<void> => {
    if (!auth) return;
    await signOut(auth);
    setUser(null);
    setIsAdmin(false);
  };

  const clearAuthError = () => setAuthError(null);

  return (
    <AuthContext.Provider
      value={{ user, isAdmin, loading, authError, login, logout, clearAuthError }}
    >
      {children}
    </AuthContext.Provider>
  );
}
