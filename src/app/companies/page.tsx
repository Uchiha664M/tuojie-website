import NavBar from "@/components/NavBar";
import Link from "next/link";
import { COMPANIES, JOBS } from "@/lib/data";

export default function CompaniesPage() {
  return (
    <div className="flex flex-col min-h-screen bg-[#F7F8FA]">
      <NavBar />

      {/* Header */}
      <div className="bg-white border-b border-tuojie-gray/60 px-4 md:px-8 py-8">
        <div className="max-w-7xl mx-auto">
          <p className="text-sm font-semibold text-tuojie-blue uppercase tracking-widest mb-2">Verified Employers</p>
          <h1 className="text-3xl font-extrabold mb-2">Companies Hiring Now</h1>
          <p className="text-foreground/60 max-w-2xl">Every company below has passed our 14-point verification process. No scams, no shell companies — just elite global employers looking for exceptional remote talent.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto w-full px-4 md:px-8 py-10">

        {/* Stats row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          {[
            { value: "1,200+", label: "Verified Companies" },
            { value: "98%", label: "Legitimacy Rate" },
            { value: "45", label: "Avg. Team Size" },
            { value: "14-pt", label: "Verification Check" },
          ].map((s, i) => (
            <div key={i} className="bg-white border border-tuojie-gray/60 rounded-2xl p-5 text-center">
              <p className="text-2xl font-extrabold text-tuojie-blue">{s.value}</p>
              <p className="text-xs text-foreground/50 mt-1">{s.label}</p>
            </div>
          ))}
        </div>

        {/* Company grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-2 gap-6">
          {COMPANIES.map(co => {
            const coJobs = JOBS.filter(j => j.companySlug === co.slug);
            return (
              <div key={co.slug} className="card-lift bg-white border border-tuojie-gray/60 rounded-2xl overflow-hidden">
                {/* Header bar */}
                <div className="h-20 bg-gradient-to-r from-tuojie-blue/10 to-tuojie-blue/5 relative">
                  <div className="absolute bottom-0 left-6 translate-y-1/2 w-14 h-14 rounded-xl bg-white shadow-md border border-tuojie-gray/40 flex items-center justify-center text-tuojie-blue font-black text-2xl">
                    {co.name[0]}
                  </div>
                </div>

                {/* Body */}
                <div className="pt-10 px-6 pb-6">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <h2 className="font-extrabold text-lg">{co.name}</h2>
                        {co.verified && (
                          <svg className="w-4 h-4 text-tuojie-blue fill-current shrink-0" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/></svg>
                        )}
                      </div>
                      <p className="text-xs text-foreground/50 mt-0.5">{co.industry} · {co.funding} · {co.headcount} employees</p>
                    </div>
                    <span className="text-xs font-bold text-green-600 bg-green-50 px-2 py-1 rounded-badge border border-green-100">{co.openRoles} open roles</span>
                  </div>

                  <p className="text-sm text-foreground/60 leading-relaxed mb-5">{co.description}</p>

                  {/* Perks */}
                  <div className="flex flex-wrap gap-2 mb-5">
                    {co.perks.map(p => (
                      <span key={p} className="px-2.5 py-1 bg-tuojie-blue/8 text-tuojie-blue text-[11px] font-semibold rounded-badge">{p}</span>
                    ))}
                  </div>

                  {/* Open job previews */}
                  {coJobs.length > 0 && (
                    <div className="border-t border-tuojie-gray/40 pt-4 mb-4">
                      <p className="text-xs font-bold uppercase tracking-widest text-foreground/40 mb-3">Open Roles</p>
                      <div className="flex flex-col gap-2">
                        {coJobs.slice(0, 2).map(j => (
                          <div key={j.id} className="flex items-center justify-between bg-[#F7F8FA] rounded-xl px-4 py-3">
                            <div>
                              <p className="text-sm font-semibold">{j.title}</p>
                              <p className="text-xs text-foreground/50">{j.location}</p>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className="text-xs font-bold text-tuojie-blue">{j.salary}</span>
                              {j.recruiterOnline && <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <Link href="/jobs" className="w-full block text-center bg-tuojie-blue text-white font-bold py-3 rounded-badge hover:bg-tuojie-blue-light transition-colors text-sm btn-glow">
                    View all {co.openRoles} jobs →
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* Employer CTA */}
        <div className="mt-16 bg-gradient-to-r from-tuojie-blue-dark to-tuojie-blue rounded-2xl p-10 text-white text-center">
          <h2 className="text-3xl font-extrabold mb-4">Hiring remotely?</h2>
          <p className="text-white/70 mb-8 max-w-xl mx-auto leading-relaxed">
            List your open roles on Tuojie Remote and get direct access to the top 5% of pre-screened global talent.
            No job board spam. Only candidates who chose your role intentionally.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/chat" className="bg-white text-tuojie-blue-dark font-bold px-8 py-3.5 rounded-badge btn-glow hover:bg-tuojie-gray transition-all">
              Post a Job — Free for 30 days
            </Link>
            <a href="#" className="border border-white/30 text-white font-semibold px-8 py-3.5 rounded-badge hover:bg-white/10 transition-all">
              Learn about employer plans →
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
