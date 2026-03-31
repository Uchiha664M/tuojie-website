"use client";
import { Suspense, useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import NavBar from "@/components/NavBar";
import BottomNav from "@/components/BottomNav";
import FOMOTicker from "@/components/FOMOTicker";
import JobCard from "@/components/JobCard";
import { JOBS, CATEGORIES } from "@/lib/data";

const SALARY_FILTERS = ["Any", "UGX 500K–1M", "UGX 1M–2M", "UGX 2M–5M", "UGX 5M+"];
const FUNDING_FILTERS = ["Any", "Private", "Seed", "Series A", "Series B", "Series C+"];
const TYPE_FILTERS = ["Any", "Transport", "Technology", "Customer Service", "Hospitality", "Agriculture", "Construction", "Marketing"];

function JobsContent() {
  const searchParams = useSearchParams();
  const [search, setSearch] = useState(searchParams.get("q") || "");
  const [funding, setFunding] = useState("Any");
  const [jobType, setJobType] = useState("Any");
  const [salary, setSalary] = useState("Any");
  const [sortBy, setSortBy] = useState("newest");
  const [visibleCount, setVisibleCount] = useState(6);

  useEffect(() => {
    const q = searchParams.get("q");
    if (q) setSearch(q);
  }, [searchParams]);

  const filtered = JOBS.filter(job => {
    const q = search.toLowerCase();
    const matchSearch = !q || job.title.toLowerCase().includes(q) || job.company.toLowerCase().includes(q) || job.tags.some(t => t.toLowerCase().includes(q));
    const matchFunding = funding === "Any" || job.funding === funding;
    const matchType = jobType === "Any" || job.industry.toLowerCase().includes(jobType.toLowerCase()) || job.tags.some(t => t.toLowerCase().includes(jobType.toLowerCase()));
    return matchSearch && matchFunding && matchType;
  });

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <NavBar />
      <FOMOTicker />

      <div className="bg-tuojie-surface border-b border-tuojie-border px-4 md:px-8 py-6">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-2xl font-extrabold mb-1 text-white">Browse Jobs in Uganda</h1>
          <p className="text-sm text-foreground/40">Showing {filtered.length} verified opportunities</p>
          <div className="mt-4 flex flex-col sm:flex-row gap-3">
            <div className="flex-1 flex items-center gap-3 bg-tuojie-card border border-tuojie-border rounded-xl px-4 py-3 focus-within:border-tuojie-teal/50 transition-all">
              <svg className="w-4 h-4 text-foreground/30 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
              <input type="text" value={search} onChange={e => setSearch(e.target.value)} placeholder="Search by title, skill, or company..." className="flex-1 bg-transparent outline-none text-sm text-foreground placeholder:text-foreground/40" />
            </div>
            <select value={sortBy} onChange={e => setSortBy(e.target.value)} className="bg-tuojie-card border border-tuojie-border rounded-xl px-4 py-3 text-sm outline-none text-foreground">
              <option value="newest">Sort: Newest</option>
              <option value="salary">Sort: Highest Salary</option>
              <option value="online">Sort: Boss Online</option>
            </select>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto w-full px-4 md:px-8 py-8 flex flex-col lg:flex-row gap-8 pb-safe">
        {/* Sidebar Filters */}
        <aside className="lg:w-64 shrink-0">
          <div className="bg-tuojie-card border border-tuojie-border rounded-2xl p-5 sticky top-20">
            <div className="flex items-center justify-between mb-5">
              <h3 className="font-bold text-base text-white">Filters</h3>
              <button onClick={() => { setSalary("Any"); setFunding("Any"); setJobType("Any"); }} className="text-xs text-tuojie-teal hover:underline">Clear all</button>
            </div>
            <div className="mb-6">
              <h4 className="text-xs font-bold uppercase tracking-widest text-foreground/30 mb-3">Category</h4>
              <div className="flex flex-col gap-1.5">
                {TYPE_FILTERS.map(t => (
                  <button key={t} onClick={() => setJobType(t)} className={`text-left text-sm px-3 py-2 rounded-lg transition-colors ${jobType === t ? "bg-tuojie-teal/10 text-tuojie-teal font-semibold" : "text-foreground/50 hover:bg-tuojie-surface"}`}>{t}</button>
                ))}
              </div>
            </div>
            <div className="mb-6">
              <h4 className="text-xs font-bold uppercase tracking-widest text-foreground/30 mb-3">Company Type</h4>
              <div className="flex flex-col gap-1.5">
                {FUNDING_FILTERS.map(f => (
                  <button key={f} onClick={() => setFunding(f)} className={`text-left text-sm px-3 py-2 rounded-lg transition-colors ${funding === f ? "bg-tuojie-teal/10 text-tuojie-teal font-semibold" : "text-foreground/50 hover:bg-tuojie-surface"}`}>{f}</button>
                ))}
              </div>
            </div>
            <div className="mb-6">
              <h4 className="text-xs font-bold uppercase tracking-widest text-foreground/30 mb-3">Salary Range</h4>
              <div className="flex flex-col gap-1.5">
                {SALARY_FILTERS.map(s => (
                  <button key={s} onClick={() => setSalary(s)} className={`text-left text-sm px-3 py-2 rounded-lg transition-colors ${salary === s ? "bg-tuojie-teal/10 text-tuojie-teal font-semibold" : "text-foreground/50 hover:bg-tuojie-surface"}`}>{s}</button>
                ))}
              </div>
            </div>
            <div className="pt-4 border-t border-tuojie-border">
              <label className="flex items-center gap-3 cursor-pointer">
                <div className="w-9 h-5 rounded-full bg-tuojie-teal/20 flex items-center px-0.5 relative"><div className="w-4 h-4 rounded-full bg-tuojie-teal shadow-sm ml-auto" /></div>
                <span className="text-sm font-medium text-foreground/60">Boss is online</span>
              </label>
            </div>
          </div>
        </aside>

        {/* Job Cards */}
        <div className="flex-1 min-w-0">
          <div className="flex gap-2 flex-wrap mb-6">
            {CATEGORIES.slice(0, 8).map(cat => (
              <button key={cat.label} className="flex items-center gap-1.5 px-3 py-1.5 bg-tuojie-card border border-tuojie-border rounded-badge text-xs font-semibold hover:border-tuojie-teal/40 hover:text-tuojie-teal transition-colors text-foreground/60">
                <span>{cat.icon}</span><span>{cat.label}</span>
              </button>
            ))}
          </div>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <span className="font-bold text-sm text-white">{filtered.length} jobs found</span>
              <span className="w-2 h-2 rounded-full bg-tuojie-green animate-pulse" />
              <span className="text-xs text-foreground/40">Live board</span>
            </div>
          </div>
          {filtered.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-24 text-center">
              <div className="text-5xl mb-4">🔍</div>
              <h3 className="font-bold text-lg mb-2 text-white">No results found</h3>
              <p className="text-foreground/40 text-sm max-w-xs">Try adjusting your search or filters.</p>
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              {filtered.slice(0, visibleCount).map(job => (<JobCard key={job.id} job={job} />))}
            </div>
          )}
          {filtered.length > visibleCount && (
            <div className="mt-8 text-center">
              <button onClick={() => setVisibleCount(c => c + 6)} className="bg-tuojie-card border border-tuojie-border text-foreground/60 font-semibold px-8 py-3 rounded-badge hover:border-tuojie-teal/40 hover:text-tuojie-teal transition-colors text-sm">Load more jobs ({filtered.length - visibleCount} remaining)</button>
            </div>
          )}
        </div>
      </div>
      <BottomNav />
    </div>
  );
}

export default function JobsPage() {
  return (
    <Suspense fallback={
      <div className="flex flex-col min-h-screen bg-background items-center justify-center">
        <div className="w-8 h-8 border-2 border-tuojie-teal/30 border-t-tuojie-teal rounded-full animate-spin" />
      </div>
    }>
      <JobsContent />
    </Suspense>
  );
}
