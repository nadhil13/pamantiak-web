"use client";

import { useEffect, useState } from "react";
import { onAuthStateChanged, signInWithEmailAndPassword, signOut, type User } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { FirebaseError } from "firebase/app";
import { Loader2, Lock } from "lucide-react";
import { auth, db } from "@/lib/firebase";

type Access = "checking" | "signed-out" | "denied" | "granted";

/**
 * This screen only decides what to show. The data itself is protected by
 * firestore.rules, which checks the same admins/{uid} document on the server.
 */
async function isAdmin(user: User) {
  try {
    return (await getDoc(doc(db, "admins", user.uid))).exists();
  } catch (error) {
    console.error("Error checking admin access:", error);
    return false;
  }
}

function loginMessage(error: unknown) {
  const code = error instanceof FirebaseError ? error.code : "";
  if (code === "auth/too-many-requests") return "Terlalu banyak percobaan. Coba lagi beberapa menit lagi.";
  if (code === "auth/network-request-failed") return "Koneksi internet terputus. Coba lagi.";
  if (code === "auth/operation-not-allowed" || code === "auth/configuration-not-found") {
    return "Login email belum diaktifkan di Firebase.";
  }
  return "Email atau kata sandi salah.";
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const [access, setAccess] = useState<Access>("checking");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    let latest = 0;
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      const check = ++latest;
      if (!user) {
        setAccess("signed-out");
        return;
      }
      setAccess("checking");
      const allowed = await isAdmin(user);
      if (check === latest) setAccess(allowed ? "granted" : "denied");
    });
    return () => {
      latest = -1;
      unsubscribe();
    };
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      await signInWithEmailAndPassword(auth, email.trim(), password);
      setPassword("");
    } catch (err) {
      setError(loginMessage(err));
    } finally {
      setSubmitting(false);
    }
  };

  if (access === "granted") {
    return <div className="min-h-screen bg-slate-50">{children}</div>;
  }

  if (access === "checking") {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center" role="status">
        <Loader2 className="animate-spin text-sky-500" size={32} aria-hidden="true" />
        <span className="sr-only">Memeriksa akses admin</span>
      </div>
    );
  }

  const fieldClass =
    "w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-sky-500 focus:ring-sky-200 focus:outline-none focus:ring-4 transition-all";

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white p-8 rounded-3xl shadow-xl border border-slate-100 text-center">
        <div className="w-16 h-16 bg-sky-100 text-sky-500 rounded-2xl flex items-center justify-center mx-auto mb-6">
          <Lock size={32} aria-hidden="true" />
        </div>
        <h1 className="text-2xl font-black text-slate-900 mb-2">Admin Akses</h1>

        {access === "denied" ? (
          <>
            <p className="text-slate-500 mb-8">Akun ini belum terdaftar sebagai admin panitia.</p>
            <button
              type="button"
              onClick={() => signOut(auth)}
              className="w-full py-3 bg-slate-900 hover:bg-sky-500 text-white font-bold rounded-xl shadow-lg transition-colors"
            >
              Masuk dengan akun lain
            </button>
          </>
        ) : (
          <>
            <p className="text-slate-500 mb-8">Masuk dengan akun admin panitia.</p>
            <form onSubmit={handleLogin} className="space-y-4 text-left">
              <div>
                <label htmlFor="admin-email" className="block text-sm font-bold text-slate-700 mb-1">Email</label>
                <input
                  id="admin-email"
                  type="email"
                  autoComplete="username"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={fieldClass}
                />
              </div>
              <div>
                <label htmlFor="admin-password" className="block text-sm font-bold text-slate-700 mb-1">Kata sandi</label>
                <input
                  id="admin-password"
                  type="password"
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className={fieldClass}
                />
              </div>
              {error && <p role="alert" className="text-red-600 text-sm font-medium">{error}</p>}
              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3 bg-slate-900 hover:bg-sky-500 disabled:opacity-60 text-white font-bold rounded-xl shadow-lg transition-colors"
              >
                {submitting ? "Memeriksa..." : "Masuk"}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
