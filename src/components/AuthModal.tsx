"use client";
import { useState } from "react";
import { useAuth } from "./AuthProvider";
import { signIn, signUp, signInWithOAuth } from "@/lib/auth";
import TuojieLogo from "./TuojieLogo";

export default function AuthModal() {
  const { showAuthModal, setShowAuthModal, refreshUser } = useAuth();
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  if (!showAuthModal) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      if (mode === "signup") {
        await signUp(email, password, name);
      } else {
        await signIn(email, password);
      }
      await refreshUser();
      setShowAuthModal(false);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Authentication failed");
    } finally {
      setLoading(false);
    }
  };

  const handleOAuth = async (provider: "google" | "github") => {
    setError("");
    try {
      await signInWithOAuth(provider);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "OAuth failed");
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm px-4 page-enter">
      <div className="bg-tuojie-card rounded-2xl w-full max-w-md shadow-2xl border border-tuojie-border overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-tuojie-blue-dark to-tuojie-blue p-6 text-white relative">
          <button
            onClick={() => setShowAuthModal(false)}
            className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/15 flex items-center justify-center hover:bg-white/25 transition-colors"
          >
            ✕
          </button>
          <div className="flex items-center gap-3 mb-3">
            <TuojieLogo size={40} className="rounded-full" />
            <span className="font-heading font-bold text-xl">Tuojie Jobs</span>
          </div>
          <p className="text-white/70 text-sm">
            {mode === "login" ? "Welcome back! Sign in to continue." : "Create your account and start connecting."}
          </p>
        </div>

        {/* Body */}
        <div className="p-6">
          {/* OAuth buttons */}
          <div className="flex gap-3 mb-6">
            <button
              onClick={() => handleOAuth("google")}
              className="flex-1 flex items-center justify-center gap-2 px-4 py-3 border border-tuojie-border rounded-xl text-sm font-semibold text-foreground/70 hover:border-tuojie-teal/40 hover:bg-tuojie-teal/5 transition-all"
            >
              <span className="text-lg">G</span> Google
            </button>
            <button
              onClick={() => handleOAuth("github")}
              className="flex-1 flex items-center justify-center gap-2 px-4 py-3 border border-tuojie-border rounded-xl text-sm font-semibold text-foreground/70 hover:border-tuojie-teal/40 hover:bg-tuojie-teal/5 transition-all"
            >
              <span className="text-lg">⌥</span> GitHub
            </button>
          </div>

          <div className="flex items-center gap-3 mb-6">
            <div className="flex-1 h-px bg-tuojie-border" />
            <span className="text-xs text-foreground/30 font-semibold">OR</span>
            <div className="flex-1 h-px bg-tuojie-border" />
          </div>

          {/* Email/Password Form */}
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {mode === "signup" && (
              <div>
                <label className="text-xs font-bold uppercase tracking-widest text-foreground/30 mb-1.5 block">Full Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  placeholder="e.g. Brian Mukasa"
                  className="w-full bg-tuojie-surface border border-tuojie-border rounded-xl px-4 py-3 text-sm outline-none focus:border-tuojie-teal/50 transition-colors text-foreground placeholder:text-foreground/30"
                  required
                />
              </div>
            )}
            <div>
              <label className="text-xs font-bold uppercase tracking-widest text-foreground/30 mb-1.5 block">Email</label>
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full bg-tuojie-surface border border-tuojie-border rounded-xl px-4 py-3 text-sm outline-none focus:border-tuojie-teal/50 transition-colors text-foreground placeholder:text-foreground/30"
                required
              />
            </div>
            <div>
              <label className="text-xs font-bold uppercase tracking-widest text-foreground/30 mb-1.5 block">Password</label>
              <input
                type="password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-tuojie-surface border border-tuojie-border rounded-xl px-4 py-3 text-sm outline-none focus:border-tuojie-teal/50 transition-colors text-foreground placeholder:text-foreground/30"
                required
                minLength={6}
              />
            </div>

            {error && (
              <div className="text-sm text-red-400 bg-red-500/10 border border-red-500/20 px-4 py-2.5 rounded-xl">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-tuojie-teal text-background font-bold py-3.5 rounded-badge btn-glow hover:bg-tuojie-teal-dark transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? "Please wait..." : mode === "login" ? "Sign In" : "Create Account"}
            </button>
          </form>

          <p className="text-center text-sm text-foreground/40 mt-5">
            {mode === "login" ? (
              <>Don&apos;t have an account?{" "}
                <button onClick={() => { setMode("signup"); setError(""); }} className="text-tuojie-teal font-semibold hover:underline">Sign up</button>
              </>
            ) : (
              <>Already have an account?{" "}
                <button onClick={() => { setMode("login"); setError(""); }} className="text-tuojie-teal font-semibold hover:underline">Sign in</button>
              </>
            )}
          </p>
        </div>
      </div>
    </div>
  );
}
