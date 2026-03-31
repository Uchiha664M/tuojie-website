"use client";
import Link from "next/link";
import { useState } from "react";
import TuojieLogo from "@/components/TuojieLogo";

const allSkills = [
  "Driving License", "Customer Service", "Mandarin", "Cooking",
  "Excel", "Accounting", "Sales", "Welding", "Security",
  "Translation", "Admin", "Logistics", "Google Workspace",
  "Cleaning", "Agriculture", "Teaching", "First Aid", "Childcare",
];

export default function ProfileBuilder() {
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [intent, setIntent] = useState<"active" | "passive">("active");
  const [step, setStep] = useState(1);

  const toggleSkill = (skill: string) => {
    setSelectedSkills(prev =>
      prev.includes(skill) ? prev.filter(s => s !== skill) : [...prev, skill]
    );
  };

  const completion = Math.min(100, Math.round(
    (selectedSkills.length > 0 ? 33 : 0) + (intent ? 33 : 0) + (step >= 3 ? 34 : 0)
  ));

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <header className="flex items-center justify-between px-8 py-4 bg-tuojie-surface border-b border-tuojie-border w-full">
        <Link href="/" className="flex items-center gap-2">
          <TuojieLogo size={32} />
          <span className="font-heading font-bold text-xl tracking-tight hidden sm:block text-white">Tuojie Jobs</span>
        </Link>
        <div className="flex items-center gap-3">
          <span className="text-sm font-semibold text-tuojie-teal">{completion}% complete</span>
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-tuojie-teal to-tuojie-blue flex items-center justify-center text-white font-bold text-sm">U</div>
        </div>
      </header>

      <main className="flex-1 w-full max-w-4xl mx-auto px-6 py-12">
        {/* Progress Steps */}
        <div className="flex items-center justify-center gap-2 mb-10">
          {[1, 2, 3].map(s => (
            <div key={s} className="flex items-center gap-2">
              <button onClick={() => setStep(s)} className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold transition-all ${s <= step ? "bg-tuojie-teal text-background shadow-md" : "bg-tuojie-card text-foreground/30"}`}>
                {s < step ? "✓" : s}
              </button>
              <span className={`text-xs font-semibold hidden sm:block ${s <= step ? "text-tuojie-teal" : "text-foreground/30"}`}>
                {s === 1 ? "Skills" : s === 2 ? "Intent" : "Details"}
              </span>
              {s < 3 && <div className={`w-12 h-0.5 rounded-full ${s < step ? "bg-tuojie-teal" : "bg-tuojie-card"}`} />}
            </div>
          ))}
        </div>

        {/* Completion Ring */}
        <div className="flex justify-center mb-8">
          <div className="relative w-20 h-20">
            <svg className="w-20 h-20 transform -rotate-90" viewBox="0 0 80 80">
              <circle cx="40" cy="40" r="35" fill="none" stroke="#1E3044" strokeWidth="6" />
              <circle cx="40" cy="40" r="35" fill="none" stroke="#2DD4A8" strokeWidth="6"
                strokeDasharray={`${completion * 2.2} 220`} strokeLinecap="round" className="transition-all duration-700" />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-lg font-extrabold text-tuojie-teal">{completion}%</span>
            </div>
          </div>
        </div>

        <h1 className="text-3xl font-heading font-bold mb-2 text-center text-white">Build Your Profile</h1>
        <p className="text-foreground/50 mb-10 text-center">Get matched with verified Chinese employers in under 5 minutes.</p>

        <div className="bg-tuojie-card rounded-2xl border border-tuojie-border p-8 shadow-sm">
          {/* Step 1: Skills */}
          {step === 1 && (
            <>
              <h2 className="text-lg font-bold mb-2 text-white">Select Your Core Skills</h2>
              <p className="text-sm text-foreground/40 mb-6">Choose the skills that best describe your expertise.</p>
              <div className="flex flex-wrap gap-3 mb-8">
                {allSkills.map(skill => (
                  <button key={skill} onClick={() => toggleSkill(skill)}
                    className={`px-4 py-2 rounded-badge border text-sm font-medium transition-all ${
                      selectedSkills.includes(skill)
                        ? "bg-tuojie-teal text-background border-tuojie-teal shadow-sm"
                        : "border-tuojie-border text-foreground/60 hover:border-tuojie-teal hover:bg-tuojie-teal/5"
                    }`}>
                    {selectedSkills.includes(skill) ? "✓ " : "+ "}{skill}
                  </button>
                ))}
              </div>
              <div className="flex justify-end pt-6 border-t border-tuojie-border">
                <button onClick={() => setStep(2)} className="bg-tuojie-teal text-background px-8 py-3 rounded-badge font-bold hover:bg-tuojie-teal-dark transition-colors btn-glow">
                  Next: Set Intent →
                </button>
              </div>
            </>
          )}

          {/* Step 2: Intent */}
          {step === 2 && (
            <>
              <h2 className="text-lg font-bold mb-2 text-white">Set Your Intent</h2>
              <p className="text-sm text-foreground/40 mb-6">Let employers know your availability.</p>
              <div className="grid sm:grid-cols-2 gap-4 mb-10">
                <button onClick={() => setIntent("active")} className={`p-6 rounded-2xl border-2 text-left transition-all ${intent === "active" ? "border-tuojie-teal bg-tuojie-teal/5" : "border-transparent bg-tuojie-surface hover:bg-tuojie-surface/80"}`}>
                  <div className={`w-5 h-5 rounded-full mb-3 flex items-center justify-center ${intent === "active" ? "bg-tuojie-green" : "bg-tuojie-border"}`}>
                    {intent === "active" && <span className="text-white text-xs">✓</span>}
                  </div>
                  <h3 className={`font-bold ${intent === "active" ? "text-tuojie-teal" : "text-foreground/60"}`}>Active Candidate</h3>
                  <p className="text-sm text-foreground/40 mt-1">I&apos;m ready to interview and accept offers immediately.</p>
                </button>
                <button onClick={() => setIntent("passive")} className={`p-6 rounded-2xl border-2 text-left transition-all ${intent === "passive" ? "border-tuojie-teal bg-tuojie-teal/5" : "border-transparent bg-tuojie-surface hover:bg-tuojie-surface/80"}`}>
                  <div className={`w-5 h-5 rounded-full mb-3 flex items-center justify-center ${intent === "passive" ? "bg-tuojie-green" : "bg-tuojie-border"}`}>
                    {intent === "passive" && <span className="text-white text-xs">✓</span>}
                  </div>
                  <h3 className={`font-bold ${intent === "passive" ? "text-tuojie-teal" : "text-foreground/60"}`}>Passive Listener</h3>
                  <p className="text-sm text-foreground/40 mt-1">Open to exceptional opportunities matching my skills.</p>
                </button>
              </div>
              <div className="flex justify-between pt-6 border-t border-tuojie-border">
                <button onClick={() => setStep(1)} className="text-sm font-semibold text-foreground/40 hover:text-foreground transition-colors">← Back</button>
                <button onClick={() => setStep(3)} className="bg-tuojie-teal text-background px-8 py-3 rounded-badge font-bold hover:bg-tuojie-teal-dark transition-colors btn-glow">
                  Next: Details →
                </button>
              </div>
            </>
          )}

          {/* Step 3: Details */}
          {step === 3 && (
            <>
              <h2 className="text-lg font-bold mb-2 text-white">Your Details</h2>
              <p className="text-sm text-foreground/40 mb-6">Set your salary expectations and location.</p>
              <div className="space-y-6 mb-10">
                <div>
                  <label className="text-xs font-bold uppercase tracking-widest text-foreground/30 mb-2 block">Expected Salary Range</label>
                  <select className="w-full bg-tuojie-surface border border-tuojie-border rounded-xl px-4 py-3 text-sm outline-none focus:border-tuojie-teal/50 text-foreground">
                    <option>UGX 500K – 1M / month</option>
                    <option>UGX 1M – 2M / month</option>
                    <option>UGX 2M – 5M / month</option>
                    <option>UGX 5M+ / month</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-bold uppercase tracking-widest text-foreground/30 mb-2 block">Location</label>
                  <select className="w-full bg-tuojie-surface border border-tuojie-border rounded-xl px-4 py-3 text-sm outline-none focus:border-tuojie-teal/50 text-foreground">
                    <option>🇺🇬 Kampala, Uganda</option>
                    <option>🇺🇬 Jinja, Uganda</option>
                    <option>🇺🇬 Entebbe, Uganda</option>
                    <option>🇺🇬 Mbarara, Uganda</option>
                    <option>🌍 Remote / International</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-bold uppercase tracking-widest text-foreground/30 mb-2 block">Work Preference</label>
                  <div className="flex gap-3">
                    {["On-site", "Hybrid", "Remote"].map(wp => (
                      <button key={wp} className="flex-1 py-3 rounded-xl border border-tuojie-border text-sm font-semibold text-foreground/60 hover:border-tuojie-teal hover:bg-tuojie-teal/5 hover:text-tuojie-teal transition-colors">{wp}</button>
                    ))}
                  </div>
                </div>
              </div>
              <div className="flex justify-between pt-6 border-t border-tuojie-border">
                <button onClick={() => setStep(2)} className="text-sm font-semibold text-foreground/40 hover:text-foreground transition-colors">← Back</button>
                <Link href="/" className="bg-tuojie-teal text-background px-8 py-3 rounded-badge font-bold hover:bg-tuojie-teal-dark transition-colors btn-glow shadow-md">
                  Save & Activate Profile ✓
                </Link>
              </div>
            </>
          )}
        </div>
      </main>
    </div>
  );
}
