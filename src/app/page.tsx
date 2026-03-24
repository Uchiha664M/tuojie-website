"use client";
import Link from "next/link";
import NavBar from "@/components/NavBar";
import JobCard from "@/components/JobCard";
import { JOBS, COMPANIES, CATEGORIES } from "@/lib/data";

const fomoEvents = [
  { name: "David K.", event: "secured an interview at TechScale Global" },
  { name: "Priya S.", event: "accepted a $162k/yr fully-remote offer" },
  { name: "James O.", event: "unlocked a direct chat with a CTO at FinVault" },
  { name: "Mei L.", event: "was hired as Lead Product Manager" },
  { name: "Carlos R.", event: "matched with 3 verified employers in 48 hours" },
  { name: "Amira T.", event: "landed a Senior ML Engineer role at DataBridge" },
];

const stats = [
  { value: "14,000+", label: "Verified Remote Roles" },
  { value: "98%", label: "Scam-Free Guarantee" },
  { value: "3.2 days", label: "Avg. Time to Interview" },
  { value: "6-figure", label: "Average Salary Unlocked" },
];

const testimonials = [
  { quote: "I had a direct conversation with the Head of Engineering within 24 hours. Nothing else works like this.", name: "James O.", role: "Staff Engineer, FinVault" },
  { quote: "4 minutes to build my profile. 3 employer messages by morning. Total career control.", name: "Priya S.", role: "Product Manager, DataBridge" },
  { quote: "5 months on LinkedIn: zero results. 2 weeks on Tuojie Remote: $158k remote role. Do the math.", name: "Amira T.", role: "Senior ML Engineer" },
];

export default function Home() {
  const tickerItems = [...fomoEvents, ...fomoEvents];

  return (
    <div className="flex flex-col min-h-screen bg-[#F7F8FA] overflow-x-hidden">
      <NavBar />

      <main className="flex-1 flex flex-col items-center">

        {/* ─── Hero ─── */}
        <section className="w-full bg-gradient-to-br from-tuojie-blue-dark via-tuojie-blue to-tuojie-blue-light py-20 px-6">
          <div className="max-w-5xl mx-auto text-center text-white">
            <div className="animate-fade-up opacity-0 delay-100 inline-flex items-center gap-2 px-3 py-1.5 rounded-badge bg-white/15 border border-white/25 text-sm font-semibold mb-8">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-white" />
              </span>
              Currently accepting applications · Top 5% talent only
            </div>
            <h1 className="animate-fade-up opacity-0 delay-200 text-5xl md:text-6xl font-extrabold leading-[1.1] mb-5">
              The world&apos;s most curated<br />remote job platform.
            </h1>
            <p className="animate-fade-up opacity-0 delay-300 text-white/75 text-lg mb-10 max-w-2xl mx-auto leading-relaxed">
              Hand-screened roles. Verified employers. Direct-to-boss messaging. No ATS, no scams, no black holes.
            </p>

            {/* Hero search bar */}
            <div className="animate-fade-up opacity-0 delay-500 bg-white rounded-2xl shadow-xl flex flex-col sm:flex-row overflow-hidden max-w-3xl mx-auto mb-6">
              <div className="flex flex-1 items-center gap-3 px-5 py-4">
                <svg className="w-5 h-5 text-foreground/30 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
                <input type="text" placeholder="Job title, skill, or keyword..." className="flex-1 outline-none text-sm text-foreground" />
              </div>
              <div className="flex items-center gap-3 px-5 py-4 border-t sm:border-t-0 sm:border-l border-tuojie-gray/60">
                <svg className="w-5 h-5 text-foreground/30 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/></svg>
                <select className="text-sm text-foreground/60 outline-none bg-transparent">
                  <option>All Regions</option>
                  <option>Americas</option>
                  <option>EMEA</option>
                  <option>APAC</option>
                </select>
              </div>
              <Link href="/jobs" className="bg-tuojie-blue text-white font-bold px-8 py-4 hover:bg-tuojie-blue-light transition-colors text-sm flex items-center gap-2 justify-center">
                Search Jobs
              </Link>
            </div>

            {/* Dual CTA split */}
            <div className="animate-fade-up opacity-0 delay-500 flex flex-col sm:flex-row gap-3 justify-center">
              <Link href="/profile" className="bg-white text-tuojie-blue-dark px-7 py-3 rounded-badge text-sm font-bold btn-glow shadow-md hover:shadow-lg transition-all">
                🎯 I&apos;m looking for a job
              </Link>
              <Link href="/chat" className="bg-transparent border border-white/40 text-white px-7 py-3 rounded-badge text-sm font-semibold hover:bg-white/10 transition-all">
                🏢 I&apos;m hiring remote talent
              </Link>
            </div>
            <p className="mt-5 text-white/40 text-xs">7-day money-back guarantee · No contracts · Cancel any time</p>
          </div>
        </section>

        {/* ─── Stats Bar ─── */}
        <div className="w-full border-b border-tuojie-gray/60 bg-white py-7">
          <div className="max-w-5xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((s, i) => (
              <div key={i} className="flex flex-col items-center text-center animate-scale-in opacity-0" style={{ animationDelay: `${i * 0.12}s` }}>
                <span className="text-3xl font-extrabold text-tuojie-blue">{s.value}</span>
                <span className="mt-1 text-sm text-foreground/60">{s.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* ─── FOMO Ticker ─── */}
        <div className="w-full bg-tuojie-blue/5 border-b border-tuojie-blue/10 py-3 overflow-hidden">
          <div className="flex gap-12 animate-slide-left w-max px-6">
            {tickerItems.map((item, i) => (
              <div key={i} className="flex items-center gap-2 whitespace-nowrap text-sm">
                <span className="w-6 h-6 rounded-full bg-tuojie-blue/20 text-xs flex items-center justify-center font-bold text-tuojie-blue">{item.name[0]}</span>
                <span className="font-semibold">{item.name}</span>
                <span className="text-foreground/60">{item.event}</span>
                <span className="text-tuojie-gray-dark">·</span>
              </div>
            ))}
          </div>
        </div>

        {/* ─── Main body: 2-col layout ─── */}
        <div className="w-full max-w-7xl mx-auto px-4 md:px-8 py-12 flex flex-col lg:flex-row gap-8">

          {/* Left: main content */}
          <div className="flex-1 min-w-0 flex flex-col gap-10">

            {/* Category Grid */}
            <section>
              <div className="flex items-center justify-between mb-5">
                <h2 className="text-xl font-bold">Browse by Category</h2>
                <Link href="/jobs" className="text-sm text-tuojie-blue font-semibold hover:underline">View all →</Link>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                {CATEGORIES.map((cat) => (
                  <Link key={cat.label} href="/jobs" className="card-lift bg-white rounded-xl p-4 flex items-center gap-3 border border-tuojie-gray/60 hover:border-tuojie-blue/30 transition-colors group">
                    <span className="text-2xl">{cat.icon}</span>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold leading-snug group-hover:text-tuojie-blue transition-colors">{cat.label}</p>
                      <p className="text-xs text-foreground/50">{cat.count} jobs</p>
                    </div>
                  </Link>
                ))}
              </div>
            </section>

            {/* Live Jobs Feed */}
            <section>
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-2">
                  <h2 className="text-xl font-bold">Latest Verified Jobs</h2>
                  <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                  <span className="text-xs text-foreground/50">Live · updated 2m ago</span>
                </div>
                <Link href="/jobs" className="text-sm text-tuojie-blue font-semibold hover:underline">See all →</Link>
              </div>
              <div className="flex flex-col gap-4">
                {JOBS.slice(0, 4).map(job => (
                  <JobCard key={job.id} job={job} />
                ))}
              </div>
              <div className="mt-6 text-center">
                <Link href="/jobs" className="inline-flex items-center gap-2 bg-white border border-tuojie-blue/30 text-tuojie-blue font-bold px-8 py-3 rounded-badge btn-glow hover:bg-tuojie-blue/5 transition-all">
                  View all 14,000+ opportunities →
                </Link>
              </div>
            </section>

            {/* Featured Companies */}
            <section>
              <div className="flex items-center justify-between mb-5">
                <h2 className="text-xl font-bold">Top Hiring Companies</h2>
                <Link href="/companies" className="text-sm text-tuojie-blue font-semibold hover:underline">View all →</Link>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                {COMPANIES.map(co => (
                  <Link key={co.slug} href="/companies" className="card-lift bg-white border border-tuojie-gray/60 rounded-2xl p-6 flex flex-col gap-3 hover:border-tuojie-blue/30 transition-colors">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-tuojie-blue/10 to-tuojie-blue/20 flex items-center justify-center text-tuojie-blue font-black text-xl">{co.name[0]}</div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="font-bold text-base">{co.name}</h3>
                          {co.verified && (
                            <svg className="w-4 h-4 text-tuojie-blue fill-current" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/></svg>
                          )}
                        </div>
                        <p className="text-xs text-foreground/50">{co.industry} · {co.funding} · {co.headcount} employees</p>
                      </div>
                    </div>
                    <p className="text-sm text-foreground/60 leading-relaxed">{co.description}</p>
                    <div className="flex items-center justify-between pt-2 border-t border-tuojie-gray/40">
                      <div className="flex flex-wrap gap-1.5">
                        {co.perks.slice(0, 2).map(p => (
                          <span key={p} className="px-2 py-0.5 bg-tuojie-gray/50 rounded-badge text-[11px] font-medium">{p}</span>
                        ))}
                      </div>
                      <span className="text-xs font-bold text-tuojie-blue">{co.openRoles} open roles</span>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          </div>

          {/* Right: sidebar */}
          <aside className="lg:w-80 flex flex-col gap-6 shrink-0">
            {/* Profile CTA */}
            <div className="bg-gradient-to-br from-tuojie-blue to-tuojie-blue-light rounded-2xl p-6 text-white">
              <h3 className="font-bold text-lg mb-2">Your profile is 0% complete</h3>
              <p className="text-white/70 text-sm mb-5 leading-relaxed">Build your zero-typing profile in under 5 minutes and start getting matched instantly.</p>
              <div className="flex items-center gap-4 mb-5">
                <div className="w-16 h-16 rounded-full border-4 border-white/20 flex items-center justify-center shrink-0">
                  <span className="text-sm font-black">0%</span>
                </div>
                <div className="text-sm text-white/70 space-y-1">
                  <div className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-white/30" />Add skill pillars</div>
                  <div className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-white/30" />Set intent (active/passive)</div>
                  <div className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-white/30" />Set salary expectations</div>
                </div>
              </div>
              <Link href="/profile" className="block text-center bg-white text-tuojie-blue-dark font-bold py-3 rounded-badge hover:bg-tuojie-gray transition-colors text-sm">
                Complete My Profile
              </Link>
            </div>

            {/* Activity Feed */}
            <div className="bg-white rounded-2xl border border-tuojie-gray/60 p-5">
              <h3 className="font-bold text-base mb-4">Platform Activity</h3>
              <div className="flex flex-col gap-4">
                {[
                  { icon: "👀", text: "5 employers viewed similar profiles today", time: "just now" },
                  { icon: "💬", text: "3 new Direct-Chat sessions started in Engineering", time: "12m ago" },
                  { icon: "🎯", text: "New ML Engineering roles just unlocked", time: "1h ago" },
                  { icon: "🏆", text: "Carlos R. accepted an offer at DataBridge", time: "2h ago" },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <span className="text-xl shrink-0">{item.icon}</span>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-foreground/70 leading-snug">{item.text}</p>
                      <p className="text-xs text-foreground/40 mt-0.5">{item.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Trending Skills */}
            <div className="bg-white rounded-2xl border border-tuojie-gray/60 p-5">
              <h3 className="font-bold text-base mb-4">🔥 Trending Skills</h3>
              <div className="flex flex-wrap gap-2">
                {["LLMs", "React Native", "Rust", "Go", "Terraform", "dbt", "TypeScript", "Swift", "Figma", "Kafka"].map(s => (
                  <span key={s} className="px-3 py-1 bg-tuojie-gray/50 hover:bg-tuojie-blue/10 hover:text-tuojie-blue rounded-badge text-xs font-semibold cursor-pointer transition-colors">{s}</span>
                ))}
              </div>
            </div>

            {/* Recommended compact cards */}
            <div className="bg-white rounded-2xl border border-tuojie-gray/60 p-5">
              <h3 className="font-bold text-base mb-4">Recommended For You</h3>
              <div className="flex flex-col gap-3">
                {JOBS.slice(4, 6).map(job => (
                  <JobCard key={job.id} job={job} mode="compact" />
                ))}
              </div>
            </div>
          </aside>
        </div>

        {/* ─── Testimonials ─── */}
        <section className="w-full bg-white border-y border-tuojie-gray/60 py-20 px-6">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <p className="text-sm font-semibold text-tuojie-blue uppercase tracking-widest mb-3">Success Stories</p>
              <h2 className="text-4xl font-extrabold">Results that speak for themselves.</h2>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {testimonials.map((t, i) => (
                <div key={i} className="card-lift bg-[#F7F8FA] border border-tuojie-gray/60 rounded-2xl p-7 flex flex-col">
                  <div className="flex mb-4">
                    {[...Array(5)].map((_, j) => (
                      <svg key={j} className="w-4 h-4 text-tuojie-blue fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
                    ))}
                  </div>
                  <p className="text-foreground/70 text-sm leading-relaxed flex-1 mb-6">&ldquo;{t.quote}&rdquo;</p>
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-tuojie-blue/10 flex items-center justify-center font-bold text-tuojie-blue text-sm">{t.name[0]}</div>
                    <div>
                      <p className="text-sm font-bold">{t.name}</p>
                      <p className="text-xs text-foreground/50">{t.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── Pricing Tiers ─── */}
        <section className="w-full bg-gradient-to-br from-tuojie-blue-dark to-tuojie-blue py-24 px-6">
          <div className="max-w-3xl mx-auto text-center text-white">
            <h2 className="text-4xl md:text-5xl font-extrabold mb-5">One investment.<br />Unlimited access.</h2>
            <p className="text-white/70 text-lg mb-10 leading-relaxed">
              For less than one day&apos;s salary at your next role, unlock 14,000+ verified jobs, direct-to-boss messaging, and algorithmic matching.
            </p>
            <div className="grid sm:grid-cols-3 gap-4 max-w-2xl mx-auto mb-10">
              {[
                { tier: "Free", price: "$0", features: ["Browse 50 jobs/mo", "Basic profile", "Limited search"], highlight: false },
                { tier: "Pro", price: "$29/mo", features: ["Unlimited job access", "Zero-typing profile", "Direct-Chat unlocked", "Recruiter visibility"], highlight: true },
                { tier: "Elite", price: "$79/mo", features: ["Everything in Pro", "Priority matching", "Dedicated success manager", "Salary negotiation guide"], highlight: false },
              ].map(plan => (
                <div key={plan.tier} className={`rounded-2xl p-5 text-left ${plan.highlight ? "bg-white text-foreground shadow-2xl scale-105" : "bg-white/10 text-white border border-white/20"}`}>
                  <p className={`text-xs font-bold uppercase tracking-widest mb-2 ${plan.highlight ? "text-tuojie-blue" : "text-white/60"}`}>{plan.tier}</p>
                  <p className={`text-2xl font-extrabold mb-4 ${plan.highlight ? "text-tuojie-blue" : "text-white"}`}>{plan.price}</p>
                  <ul className="space-y-2 text-sm mb-5">
                    {plan.features.map(f => (
                      <li key={f} className={`flex items-start gap-2 ${plan.highlight ? "text-foreground/70" : "text-white/70"}`}>
                        <svg className={`w-4 h-4 mt-0.5 shrink-0 ${plan.highlight ? "text-tuojie-blue" : "text-white/50"} fill-current`} viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/></svg>
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Link href="/profile" className={`block text-center py-2.5 rounded-badge text-sm font-bold transition-all ${plan.highlight ? "bg-tuojie-blue text-white btn-glow" : "border border-white/30 text-white hover:bg-white/10"}`}>
                    {plan.tier === "Free" ? "Start Free" : "Get Started"}
                  </Link>
                </div>
              ))}
            </div>
            <p className="text-white/40 text-xs">7-day refund guarantee · Cancel any time · No lock-in</p>
          </div>
        </section>

        {/* ─── App Download CTA ─── */}
        <section className="w-full bg-white py-16 px-6">
          <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-10">
            <div className="flex-1">
              <p className="text-sm font-semibold text-tuojie-blue uppercase tracking-widest mb-3">Mobile App</p>
              <h2 className="text-3xl font-extrabold mb-4">Get notified the moment a boss wants to chat.</h2>
              <p className="text-foreground/60 mb-8 leading-relaxed">Download the Tuojie Remote app and get real-time push notifications when verified hiring managers initiate Direct-Chat with your profile.</p>
              <div className="flex gap-3">
                <a href="#" className="card-lift flex items-center gap-3 bg-foreground text-white px-5 py-3 rounded-xl">
                  <span className="text-2xl">🍎</span>
                  <div><p className="text-[10px] text-white/60">Download on the</p><p className="text-sm font-bold">App Store</p></div>
                </a>
                <a href="#" className="card-lift flex items-center gap-3 bg-foreground text-white px-5 py-3 rounded-xl">
                  <span className="text-2xl">▶️</span>
                  <div><p className="text-[10px] text-white/60">Get it on</p><p className="text-sm font-bold">Google Play</p></div>
                </a>
              </div>
            </div>
            <div className="flex-1 flex justify-center">
              <div className="w-56 h-96 bg-gradient-to-b from-tuojie-blue to-tuojie-blue-dark rounded-[2.5rem] shadow-2xl border-4 border-foreground/10 flex flex-col overflow-hidden">
                <div className="bg-white/10 text-white text-xs font-bold p-4">📱 Tuojie Remote</div>
                <div className="flex-1 p-3 flex flex-col gap-2">
                  {["🔔 FinVault wants to chat!", "📩 NeuralCore sent an offer", "👀 5 views on your profile"].map((n, i) => (
                    <div key={i} className="bg-white/15 backdrop-blur rounded-xl p-3 text-white text-xs">{n}</div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ─── Footer ─── */}
      <footer className="w-full bg-[#0D0D0D] text-white py-16 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-5 gap-10 mb-12">
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-full bg-tuojie-blue flex items-center justify-center"><div className="w-3 h-3 rounded-full bg-white" /></div>
              <span className="font-heading font-bold text-lg">Tuojie Remote</span>
            </div>
            <p className="text-white/50 text-sm leading-relaxed max-w-xs">The only remote job board that guarantees scam-free listings, direct employer access, and pays for itself with your first interview.</p>
            <div className="flex gap-3 mt-5">
              {["𝕏", "in", "◦"].map((icon, i) => (
                <a key={i} href="#" className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-xs hover:bg-white/20 transition-colors">{icon}</a>
              ))}
            </div>
          </div>
          {[
            { title: "Platform", links: ["Browse Jobs", "Build Profile", "Direct-Chat", "Pricing", "Mobile App"] },
            { title: "Categories", links: ["Engineering", "Product", "Data & AI", "Design", "Marketing"] },
            { title: "Company", links: ["About Tuojie", "For Employers", "Support", "Blog", "Terms & Privacy"] },
          ].map(col => (
            <div key={col.title}>
              <h4 className="text-xs font-bold uppercase tracking-widest mb-4 text-white/60">{col.title}</h4>
              <ul className="space-y-2.5 text-white/50 text-sm">
                {col.links.map(l => <li key={l}><a href="#" className="hover:text-white transition-colors">{l}</a></li>)}
              </ul>
            </div>
          ))}
        </div>
        <div className="max-w-7xl mx-auto pt-6 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-white/30">
          <p>© 2026 Tuojie Remote · All rights reserved.</p>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-green-500" />All systems operational</span>
            <span>Built for the elite 5%.</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
