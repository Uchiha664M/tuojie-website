"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import TuojieLogo from "@/components/TuojieLogo";
import { ONBOARDING_STEPS } from "@/lib/data";

type Role = "jobseeker" | "employer";

export default function OnboardingPage() {
  const [phase, setPhase] = useState<"splash" | "steps" | "role">("splash");
  const [activeStep, setActiveStep] = useState(0);
  const [role, setRole] = useState<Role>("jobseeker");

  // Splash → steps after 2.2s
  useEffect(() => {
    const t = setTimeout(() => setPhase("steps"), 2200);
    return () => clearTimeout(t);
  }, []);

  // Auto-advance steps
  useEffect(() => {
    if (phase !== "steps") return;
    if (activeStep < ONBOARDING_STEPS.length - 1) {
      const t = setTimeout(() => setActiveStep((s) => s + 1), 1200);
      return () => clearTimeout(t);
    }
  }, [phase, activeStep]);

  /* ── Splash Screen ── */
  if (phase === "splash") {
    return (
      <div className="fixed inset-0 bg-gradient-to-br from-background via-tuojie-surface to-background flex items-center justify-center">
        <div className="animate-splash-fade flex flex-col items-center gap-5">
          <div className="w-24 h-24 rounded-full bg-tuojie-teal/15 backdrop-blur-lg flex items-center justify-center shadow-2xl border border-tuojie-teal/20">
            <TuojieLogo size={48} />
          </div>
          <h1 className="text-white text-3xl font-heading font-extrabold tracking-tight">
            Tuojie Jobs
          </h1>
          <p className="text-foreground/40 text-sm">Your Bridge to Opportunity</p>
          <div className="mt-6 w-32 h-1 rounded-full bg-tuojie-border overflow-hidden">
            <div
              className="h-full bg-tuojie-teal rounded-full animate-progress-fill"
              style={{ "--progress-width": "100%" } as React.CSSProperties}
            />
          </div>
        </div>
      </div>
    );
  }

  /* ── 3-Step Plan ── */
  if (phase === "steps") {
    return (
      <div className="fixed inset-0 bg-gradient-to-br from-background via-tuojie-surface to-background flex flex-col items-center justify-center px-6">
        <div className="animate-fade-up opacity-0 text-center mb-10">
          <p className="text-sm font-semibold text-tuojie-teal uppercase tracking-widest mb-2">
            How it works
          </p>
          <h2 className="text-white text-3xl md:text-4xl font-extrabold">
            Your 3-Step Plan
          </h2>
        </div>

        <div className="flex flex-col md:flex-row gap-6 max-w-3xl w-full mb-12">
          {ONBOARDING_STEPS.map((s, i) => (
            <div
              key={s.step}
              className={`animate-slide-up opacity-0 flex-1 bg-tuojie-card backdrop-blur-md rounded-2xl p-6 border transition-all duration-500 ${
                i <= activeStep
                  ? "border-tuojie-teal/30 scale-100 opacity-100"
                  : "border-tuojie-border scale-95"
              }`}
              style={{ animationDelay: `${i * 0.2}s` }}
            >
              <div className="flex items-center gap-3 mb-3">
                <span
                  className={`w-10 h-10 rounded-full flex items-center justify-center text-xl transition-colors duration-500 ${
                    i <= activeStep
                      ? "bg-tuojie-teal text-background"
                      : "bg-tuojie-surface text-foreground/30"
                  }`}
                >
                  {i <= activeStep ? "✓" : s.icon}
                </span>
                <span className="text-foreground/30 text-xs font-bold uppercase tracking-widest">
                  Step {s.step}
                </span>
              </div>
              <h3 className="text-white font-bold text-lg mb-2">{s.title}</h3>
              <p className="text-foreground/50 text-sm leading-relaxed">
                {s.description}
              </p>
            </div>
          ))}
        </div>

        <button
          onClick={() => setPhase("role")}
          className="animate-fade-up opacity-0 delay-700 bg-tuojie-teal text-background font-bold px-10 py-4 rounded-badge btn-glow shadow-xl hover:shadow-2xl transition-all text-base"
        >
          Get Started →
        </button>
      </div>
    );
  }

  /* ── Role Selection ── */
  return (
    <div className="fixed inset-0 bg-background flex items-center justify-center px-6">
      <div className="w-full max-w-md animate-fade-up opacity-0">
        {/* Logo */}
        <div className="flex flex-col items-center mb-10">
          <TuojieLogo size={64} className="mb-4 shadow-lg rounded-full" />
          <h1 className="text-2xl font-heading font-extrabold text-white">
            Welcome to Tuojie Jobs
          </h1>
          <p className="text-foreground/40 text-sm mt-1">
            Choose how you want to use the platform
          </p>
        </div>

        {/* Role Toggle */}
        <div className="bg-tuojie-card rounded-2xl border border-tuojie-border p-8 shadow-sm">
          <div className="flex bg-tuojie-surface rounded-badge p-1 mb-8">
            <button
              onClick={() => setRole("jobseeker")}
              className={`flex-1 py-3 rounded-badge text-sm font-bold transition-all ${
                role === "jobseeker"
                  ? "bg-tuojie-teal text-background shadow-md"
                  : "text-foreground/40 hover:text-foreground/60"
              }`}
            >
              🎯 I&apos;m a Jobseeker
            </button>
            <button
              onClick={() => setRole("employer")}
              className={`flex-1 py-3 rounded-badge text-sm font-bold transition-all ${
                role === "employer"
                  ? "bg-tuojie-teal text-background shadow-md"
                  : "text-foreground/40 hover:text-foreground/60"
              }`}
            >
              🏢 I&apos;m an Employer
            </button>
          </div>

          {/* Location Dropdown */}
          <div className="mb-8">
            <label className="text-xs font-bold uppercase tracking-widest text-foreground/30 mb-2 block">
              Your Location
            </label>
            <div className="flex items-center gap-3 bg-tuojie-surface border border-tuojie-border rounded-xl px-4 py-3">
              <svg className="w-5 h-5 text-foreground/30" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              </svg>
              <select className="flex-1 bg-transparent outline-none text-sm font-medium text-foreground" defaultValue="uganda">
                <option value="uganda">🇺🇬 Uganda</option>
                <option value="kenya">🇰🇪 Kenya</option>
                <option value="tanzania">🇹🇿 Tanzania</option>
                <option value="rwanda">🇷🇼 Rwanda</option>
                <option value="other">🌍 Other</option>
              </select>
            </div>
          </div>

          {/* Description */}
          <div className="bg-tuojie-teal/5 rounded-xl p-4 mb-8 border border-tuojie-teal/10">
            <p className="text-sm text-foreground/50 leading-relaxed">
              {role === "jobseeker" ? (
                <>
                  <span className="font-semibold text-tuojie-teal">As a Jobseeker,</span>{" "}
                  you&apos;ll get matched with verified Chinese employers, build a professional profile, and chat directly with hiring managers.
                </>
              ) : (
                <>
                  <span className="font-semibold text-tuojie-teal">As an Employer,</span>{" "}
                  you&apos;ll access pre-screened Ugandan talent, manage your job postings, and connect with candidates through direct messaging.
                </>
              )}
            </p>
          </div>

          {/* CTA */}
          <Link
            href={role === "jobseeker" ? "/" : "/employer"}
            className="block w-full text-center bg-tuojie-teal text-background font-bold py-4 rounded-badge btn-glow hover:bg-tuojie-teal-dark transition-colors text-base shadow-md"
          >
            Continue as {role === "jobseeker" ? "Jobseeker" : "Employer"} →
          </Link>
        </div>

        <p className="text-center text-foreground/20 text-xs mt-6">
          By continuing, you agree to our Terms of Service & Privacy Policy
        </p>
      </div>
    </div>
  );
}
