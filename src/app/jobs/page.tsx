"use client";
import { useState } from "react";
import NavBar from "@/components/NavBar";
import JobCard from "@/components/JobCard";
import { JOBS, CATEGORIES } from "@/lib/data";

const SALARY_FILTERS = ["Any", "$60k–$100k", "$100k–$140k", "$140k–$180k", "$180k+"];
const FUNDING_FILTERS = ["Any", "Seed", "Series A", "Series B", "Series C", "Series D+"];
const TYPE_FILTERS = ["Any", "Engineering", "Product", "Data & AI", "Design", "Marketing", "DevOps", "Finance"];

export default function JobsPage() {
  const [search, setSearch] = useState("");
  const [salary, setSalary] = useState("Any");
  const [funding, setFunding] = useState("Any");
  const [jobType, setJobType] = useState("Any");
  const [sortBy, setSortBy] = useState("newest");

  const filtered = JOBS.filter(job => {
    const q = search.toLowerCase();
    const matchSearch = !q || job.title.toLowerCase().includes(q) || job.company.toLowerCase().includes(q) || job.tags.some(t => t.toLowerCase().includes(q));
    const matchFunding = funding === "Any" || job.funding === funding;
    const matchType = jobType === "Any" || job.industry.toLowerCase().includes(jobType.toLowerCase()) || job.tags.some(t => t.toLowerCase().includes(jobType.toLowerCase()));
    return matchSearch && matchFunding && matchType;
  });

  return (
    <div className="flex flex-col min-h-screen bg-[#F7F8FA]">
      <NavBar />

      {/* Sub-header */}
      <div className="bg-white border-b border-tuojie-gray/60 px-4 md:px-8 py-6">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-2xl font-extrabold mb-1">Browse Remote Jobs</h1>
          <p className="text-sm text-foreground/50">Showing {filtered.length} verified opportunities</p>

          {/* Search + Sort row */}
          <div className="mt-4 flex flex-col sm:flex-row gap-3">
            <div className="flex-1 flex items-center gap-3 bg-[#F7F8FA] border border-tuojie-gray/60 rounded-xl px-4 py-3 focus-within:border-tuojie-blue/50 focus-within:bg-white transition-all">
              <svg className="w-4 h-4 text-foreground/40 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
              <input
                type="text"
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search by title, skill, or company..."
                className="flex-1 bg-transparent outline-none text-sm"
              />
            </div>
            <select
              value={sortBy}
              onChange={e => setSortBy(e.target.value)}
              className="bg-white border border-tuojie-gray/60 rounded-xl px-4 py-3 text-sm outline-none"
            >
              <option value="newest">Sort: Newest</option>
              <option value="salary">Sort: Highest Salary</option>
              <option value="online">Sort: Boss Online</option>
            </select>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto w-full px-4 md:px-8 py-8 flex flex-col lg:flex-row gap-8">

        {/* ─── Sidebar Filters ─── */}
        <aside className="lg:w-64 shrink-0">
          <div className="bg-white border border-tuojie-gray/60 rounded-2xl p-5 sticky top-20">
            <div className="flex items-center justify-between mb-5">
              <h3 className="font-bold text-base">Filters</h3>
              <button
                onClick={() => { setSalary("Any"); setFunding("Any"); setJobType("Any"); }}
                className="text-xs text-tuojie-blue hover:underline"
              >Clear all</button>
            </div>

            {/* Category */}
            <div className="mb-6">
              <h4 className="text-xs font-bold uppercase tracking-widest text-foreground/50 mb-3">Category</h4>
              <div className="flex flex-col gap-1.5">
                {TYPE_FILTERS.map(t => (
                  <button
                    key={t}
                    onClick={() => setJobType(t)}
                    className={`text-left text-sm px-3 py-2 rounded-lg transition-colors ${jobType === t ? "bg-tuojie-blue/10 text-tuojie-blue font-semibold" : "text-foreground/60 hover:bg-tuojie-gray/40"}`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            {/* Funding Stage */}
            <div className="mb-6">
              <h4 className="text-xs font-bold uppercase tracking-widest text-foreground/50 mb-3">Funding Stage</h4>
              <div className="flex flex-col gap-1.5">
                {FUNDING_FILTERS.map(f => (
                  <button
                    key={f}
                    onClick={() => setFunding(f)}
                    className={`text-left text-sm px-3 py-2 rounded-lg transition-colors ${funding === f ? "bg-tuojie-blue/10 text-tuojie-blue font-semibold" : "text-foreground/60 hover:bg-tuojie-gray/40"}`}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>

            {/* Salary */}
            <div className="mb-6">
              <h4 className="text-xs font-bold uppercase tracking-widest text-foreground/50 mb-3">Salary Range</h4>
              <div className="flex flex-col gap-1.5">
                {SALARY_FILTERS.map(s => (
                  <button
                    key={s}
                    onClick={() => setSalary(s)}
                    className={`text-left text-sm px-3 py-2 rounded-lg transition-colors ${salary === s ? "bg-tuojie-blue/10 text-tuojie-blue font-semibold" : "text-foreground/60 hover:bg-tuojie-gray/40"}`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* Recruiter online filter */}
            <div className="pt-4 border-t border-tuojie-gray/40">
              <label className="flex items-center gap-3 cursor-pointer">
                <div className="w-9 h-5 rounded-full bg-tuojie-blue/20 flex items-center px-0.5 relative">
                  <div className="w-4 h-4 rounded-full bg-tuojie-blue shadow-sm ml-auto" />
                </div>
                <span className="text-sm font-medium">Boss is online</span>
              </label>
            </div>
          </div>
        </aside>

        {/* ─── Job Cards ─── */}
        <div className="flex-1 min-w-0">
          {/* Category pills */}
          <div className="flex gap-2 flex-wrap mb-6">
            {CATEGORIES.slice(0, 8).map(cat => (
              <button key={cat.label} className="flex items-center gap-1.5 px-3 py-1.5 bg-white border border-tuojie-gray/60 rounded-badge text-xs font-semibold hover:border-tuojie-blue/40 hover:text-tuojie-blue transition-colors">
                <span>{cat.icon}</span>
                <span>{cat.label}</span>
              </button>
            ))}
          </div>

          {/* Results header */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <span className="font-bold text-sm">{filtered.length} jobs found</span>
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <span className="text-xs text-foreground/50">Live board</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-foreground/50">
              <span>Updated 2m ago</span>
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-24 text-center">
              <div className="text-5xl mb-4">🔍</div>
              <h3 className="font-bold text-lg mb-2">No results found</h3>
              <p className="text-foreground/50 text-sm max-w-xs">Try adjusting your search or filters to find what you&apos;re looking for.</p>
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              {filtered.map(job => (
                <JobCard key={job.id} job={job} />
              ))}
            </div>
          )}

          {/* Load more */}
          <div className="mt-8 text-center">
            <button className="bg-white border border-tuojie-gray/60 text-foreground/70 font-semibold px-8 py-3 rounded-badge hover:border-tuojie-blue/40 hover:text-tuojie-blue transition-colors text-sm">
              Load more jobs
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
