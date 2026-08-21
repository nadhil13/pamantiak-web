"use client";

import { useState, useEffect } from "react";
import { Lock } from "lucide-react";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);
  
  // Checking local storage for session
  useEffect(() => {
    const session = localStorage.getItem("adminAuth");
    if (session === "true") {
      setIsAuthenticated(true);
    }
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Simple hardcoded PIN for now (as requested for simple login)
    if (password === "23242526") {
      setIsAuthenticated(true);
      localStorage.setItem("adminAuth", "true");
      setError(false);
    } else {
      setError(true);
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white p-8 rounded-3xl shadow-xl border border-slate-100 text-center">
          <div className="w-16 h-16 bg-sky-100 text-sky-500 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <Lock size={32} />
          </div>
          <h1 className="text-2xl font-black text-slate-900 mb-2">Admin Akses</h1>
          <p className="text-slate-500 mb-8">Masukkan PIN rahasia untuk mengakses panel kontrol.</p>
          
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Masukkan PIN" 
                className={`w-full px-4 py-3 rounded-xl border ${error ? 'border-red-500 bg-red-50 focus:ring-red-200' : 'border-slate-200 focus:border-sky-500 focus:ring-sky-200'} focus:outline-none focus:ring-4 transition-all text-center text-lg tracking-widest font-bold`}
                autoFocus
              />
              {error && <p className="text-red-500 text-sm mt-2 font-medium">PIN yang Anda masukkan salah.</p>}
            </div>
            <button type="submit" className="w-full py-3 bg-slate-900 hover:bg-sky-500 text-white font-bold rounded-xl shadow-lg transition-colors">
              Masuk
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {children}
    </div>
  );
}
