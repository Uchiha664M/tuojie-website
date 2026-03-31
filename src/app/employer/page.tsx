"use client";
import Link from "next/link";
import { useState } from "react";
import { JOBS } from "@/lib/data";
import TuojieLogo from "@/components/TuojieLogo";
import BottomNav from "@/components/BottomNav";

const PIPELINE_STAGES = ["Applied", "Screening", "Interview", "Hired"];

const postedJobs = [
  { id: 1, title: "Company Driver – Delivery Truck", status: "Active", applicants: 34, views: 256, posted: "2 days ago" },
  { id: 2, title: "Chinese–English Translator", status: "Active", applicants: 12, views: 189, posted: "3 days ago" },
  { id: 3, title: "Househelp / Domestic Assistant", status: "Paused", applicants: 28, views: 142, posted: "1 week ago" },
  { id: 4, title: "Sales Representative – Foam Products", status: "Closed", applicants: 45, views: 320, posted: "2 weeks ago" },
];

const candidates = [
  { name: "Brian Mukasa", role: "Truck Driver", stage: "Applied", skills: ["Class B License", "Delivery"], avatar: "B" },
  { name: "Grace Auma", role: "Translator", stage: "Screening", skills: ["Mandarin", "English"], avatar: "G" },
  { name: "Joseph Okiror", role: "Sales Rep", stage: "Interview", skills: ["B2B Sales", "Retail"], avatar: "J" },
  { name: "Sarah Nalwanga", role: "Househelp", stage: "Hired", skills: ["Cooking", "Childcare"], avatar: "S" },
  { name: "David Ssempala", role: "Driver", stage: "Screening", skills: ["Long-haul", "GPS"], avatar: "D" },
  { name: "Fatimah Namulindwa", role: "Office Admin", stage: "Applied", skills: ["QuickBooks", "Filing"], avatar: "F" },
  { name: "Peter Waiswa", role: "Site Supervisor", stage: "Interview", skills: ["Civil Works", "Safety"], avatar: "P" },
];

export default function EmployerDashboard() {
  const [profileOpen, setProfileOpen] = useState(false);

  const statusColor = (s: string) => {
    if (s === "Active") return "bg-tuojie-green/10 text-tuojie-green border-tuojie-green/20";
    if (s === "Paused") return "bg-yellow-500/10 text-yellow-400 border-yellow-500/20";
    return "bg-foreground/5 text-foreground/30 border-foreground/10";
  };

  const stageColor = (s: string) => {
    if (s === "Applied") return "border-tuojie-teal/20 bg-tuojie-teal/5";
    if (s === "Screening") return "border-yellow-500/20 bg-yellow-500/5";
    if (s === "Interview") return "border-purple-500/20 bg-purple-500/5";
    return "border-tuojie-green/20 bg-tuojie-green/5";
  };

  return (
    <div className="flex flex-col min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-tuojie-surface/90 backdrop-blur-lg border-b border-tuojie-border">
        <div className="max-w-7xl mx-auto px-4 md:px-8 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <TuojieLogo size={32} />
            <span className="font-heading font-bold text-lg tracking-tight text-white">Tuojie Jobs</span>
            <span className="text-xs font-semibold text-tuojie-teal bg-tuojie-teal/10 px-2 py-0.5 rounded-badge ml-1">Employer</span>
          </Link>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-foreground/50">
            <Link href="/employer" className="text-tuojie-teal font-semibold">Dashboard</Link>
            <Link href="/jobs" className="hover:text-tuojie-teal transition-colors">Browse Talent</Link>
            <Link href="/chat" className="hover:text-tuojie-teal transition-colors">Messages</Link>
          </nav>

          <div className="relative">
            <button
              onClick={() => setProfileOpen(!profileOpen)}
              className="w-9 h-9 rounded-full bg-gradient-to-br from-tuojie-teal to-tuojie-blue flex items-center justify-center text-white text-sm font-bold hover:ring-2 hover:ring-tuojie-teal/30 transition-all"
            >
              E
            </button>
            {profileOpen && (
              <div className="absolute right-0 mt-2 w-52 bg-tuojie-card rounded-xl shadow-xl border border-tuojie-border py-2 z-50">
                <Link href="/" className="block px-4 py-2.5 text-sm text-foreground/60 hover:bg-tuojie-surface" onClick={() => setProfileOpen(false)}>
                  🎯 Switch to Jobseeker
                </Link>
                <Link href="/profile" className="block px-4 py-2.5 text-sm text-foreground/60 hover:bg-tuojie-surface" onClick={() => setProfileOpen(false)}>
                  👤 Company Profile
                </Link>
                <div className="border-t border-tuojie-border my-1" />
                <button className="w-full text-left px-4 py-2.5 text-sm text-red-400 hover:bg-red-500/10">
                  🚪 Log Out
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 md:px-8 py-8">
        {/* Welcome */}
        <div className="mb-8">
          <h1 className="text-2xl font-extrabold mb-1 text-white">Employer Dashboard</h1>
          <p className="text-foreground/40 text-sm">Manage your listings, review applicants, and hire top talent.</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          {[
            { value: "4", label: "Active Listings", icon: "📋", color: "text-tuojie-teal" },
            { value: "94", label: "Total Applicants", icon: "👥", color: "text-purple-400" },
            { value: "12", label: "Interviews Scheduled", icon: "📅", color: "text-yellow-400" },
            { value: "3", label: "Hires Made", icon: "🏆", color: "text-tuojie-green" },
          ].map((s, i) => (
            <div key={i} className="bg-tuojie-card border border-tuojie-border rounded-2xl p-5 card-lift">
              <div className="flex items-center justify-between mb-3">
                <span className="text-2xl">{s.icon}</span>
                <span className="text-xs text-foreground/30">This month</span>
              </div>
              <p className={`text-3xl font-extrabold ${s.color}`}>{s.value}</p>
              <p className="text-xs text-foreground/40 mt-1">{s.label}</p>
            </div>
          ))}
        </div>

        {/* Job Postings Table */}
        <section className="mb-10">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-xl font-bold text-white">Your Job Postings</h2>
            <Link href="/jobs" className="bg-tuojie-teal text-background font-bold px-5 py-2.5 rounded-badge btn-glow hover:bg-tuojie-teal-dark transition-colors text-sm flex items-center gap-2">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
              Post New Job
            </Link>
          </div>
          <div className="bg-tuojie-card border border-tuojie-border rounded-2xl overflow-hidden">
            {/* Table header */}
            <div className="hidden md:grid grid-cols-12 gap-4 px-6 py-3 border-b border-tuojie-border text-xs font-bold uppercase tracking-widest text-foreground/30">
              <div className="col-span-4">Job Title</div>
              <div className="col-span-2">Status</div>
              <div className="col-span-2">Applicants</div>
              <div className="col-span-2">Views</div>
              <div className="col-span-2">Posted</div>
            </div>
            {postedJobs.map(job => (
              <div key={job.id} className="grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-4 px-6 py-4 border-b border-tuojie-border/50 last:border-b-0 hover:bg-tuojie-surface transition-colors cursor-pointer items-center">
                <div className="col-span-4">
                  <p className="font-semibold text-sm text-foreground/80">{job.title}</p>
                </div>
                <div className="col-span-2">
                  <span className={`inline-flex px-2.5 py-1 rounded-badge text-[11px] font-bold border ${statusColor(job.status)}`}>
                    {job.status}
                  </span>
                </div>
                <div className="col-span-2 text-sm text-foreground/50">{job.applicants} candidates</div>
                <div className="col-span-2 text-sm text-foreground/50">{job.views} views</div>
                <div className="col-span-2 text-sm text-foreground/30">{job.posted}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Candidate Pipeline */}
        <section>
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-xl font-bold text-white">Candidate Pipeline</h2>
            <span className="text-sm text-foreground/40">{candidates.length} total candidates</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {PIPELINE_STAGES.map(stage => {
              const stageCandidates = candidates.filter(c => c.stage === stage);
              return (
                <div key={stage} className="flex flex-col">
                  <div className="flex items-center gap-2 mb-3">
                    <h3 className="font-bold text-sm text-foreground/70">{stage}</h3>
                    <span className="text-xs bg-tuojie-surface text-foreground/40 px-2 py-0.5 rounded-badge font-semibold">{stageCandidates.length}</span>
                  </div>
                  <div className="flex flex-col gap-3 flex-1">
                    {stageCandidates.map((c, i) => (
                      <div key={i} className={`rounded-xl p-4 border ${stageColor(stage)} card-lift cursor-pointer`}>
                        <div className="flex items-center gap-3 mb-3">
                          <div className="w-9 h-9 rounded-full bg-tuojie-teal/15 flex items-center justify-center text-sm font-bold text-tuojie-teal">
                            {c.avatar}
                          </div>
                          <div>
                            <p className="font-semibold text-sm text-foreground/80">{c.name}</p>
                            <p className="text-xs text-foreground/40">{c.role}</p>
                          </div>
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {c.skills.map(s => (
                            <span key={s} className="px-2 py-0.5 bg-tuojie-surface rounded-badge text-[10px] font-semibold text-foreground/50 border border-tuojie-border">{s}</span>
                          ))}
                        </div>
                      </div>
                    ))}
                    {stageCandidates.length === 0 && (
                      <div className="flex-1 rounded-xl border-2 border-dashed border-tuojie-border flex items-center justify-center p-6 text-foreground/20 text-xs">
                        No candidates
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </main>
      <BottomNav />
    </div>
  );
}
