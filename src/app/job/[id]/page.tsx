import NavBar from "@/components/NavBar";
import BottomNav from "@/components/BottomNav";
import JobCard from "@/components/JobCard";
import Link from "next/link";
import { JOBS } from "@/lib/data";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return JOBS.map((job) => ({ id: String(job.id) }));
}

export default async function JobDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const job = JOBS.find((j) => j.id === Number(id));
  if (!job) notFound();

  const relatedJobs = JOBS.filter((j) => j.id !== job.id && j.companySlug === job.companySlug).slice(0, 2);
  const similarJobs = relatedJobs.length < 2
    ? [...relatedJobs, ...JOBS.filter((j) => j.id !== job.id && j.companySlug !== job.companySlug).slice(0, 2 - relatedJobs.length)]
    : relatedJobs;

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <NavBar />

      {/* Breadcrumb */}
      <div className="bg-tuojie-surface border-b border-tuojie-border px-4 md:px-8 py-3">
        <div className="max-w-5xl mx-auto text-xs text-foreground/40 flex items-center gap-2">
          <Link href="/" className="hover:text-tuojie-teal transition-colors">Home</Link>
          <span>/</span>
          <Link href="/jobs" className="hover:text-tuojie-teal transition-colors">Jobs</Link>
          <span>/</span>
          <span className="text-foreground/60 truncate">{job.title}</span>
        </div>
      </div>

      <main className="max-w-5xl mx-auto w-full px-4 md:px-8 py-8 pb-safe">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Main Content */}
          <div className="flex-1 min-w-0">
            {/* Header Card */}
            <div className="bg-tuojie-card border border-tuojie-border rounded-2xl p-6 md:p-8 mb-6">
              <div className="flex flex-col sm:flex-row sm:items-start gap-4 mb-6">
                <div className="w-14 h-14 shrink-0 rounded-xl bg-tuojie-teal/15 flex items-center justify-center text-tuojie-teal font-black text-2xl border border-tuojie-teal/20">
                  {job.company[0]}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1 flex-wrap">
                    {job.urgent && <span className="bg-red-500/10 text-red-400 text-[10px] font-bold px-2 py-0.5 rounded-badge border border-red-500/20">🔥 Urgent</span>}
                    {job.verified && <span className="bg-tuojie-teal/10 text-tuojie-teal text-[10px] font-bold px-2 py-0.5 rounded-badge border border-tuojie-teal/20">✓ Verified</span>}
                    <span className="text-foreground/30 text-xs">{job.posted}</span>
                  </div>
                  <h1 className="text-2xl md:text-3xl font-extrabold text-white mb-2">{job.title}</h1>
                  <p className="text-foreground/50 text-sm">{job.company} · {job.industry}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
                {[
                  { label: "Salary", value: job.salary, icon: "💰" },
                  { label: "Location", value: job.location.split("·")[0].trim(), icon: "📍" },
                  { label: "Type", value: job.location.includes("Remote") ? "Remote" : "On-site", icon: "🏢" },
                  { label: "Company Size", value: job.headcount, icon: "👥" },
                ].map((item, i) => (
                  <div key={i} className="bg-tuojie-surface rounded-xl p-3 text-center border border-tuojie-border/50">
                    <span className="text-base">{item.icon}</span>
                    <p className="text-xs text-foreground/30 mt-1">{item.label}</p>
                    <p className="text-sm font-bold text-foreground/80 mt-0.5">{item.value}</p>
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap gap-2">
                {job.tags.map((tag) => (
                  <span key={tag} className="px-3 py-1.5 bg-tuojie-teal/10 text-tuojie-teal rounded-badge text-xs font-semibold border border-tuojie-teal/20">{tag}</span>
                ))}
              </div>
            </div>

            {/* Description */}
            <div className="bg-tuojie-card border border-tuojie-border rounded-2xl p-6 md:p-8 mb-6">
              <h2 className="text-lg font-bold text-white mb-4">Job Description</h2>
              <div className="text-foreground/60 text-sm leading-relaxed space-y-3">
                <p>We are looking for a skilled and reliable <strong className="text-foreground/80">{job.title}</strong> to join the {job.company} team in {job.location.split("·")[0].trim()}.</p>
                <p>This is a verified opportunity posted by <strong className="text-foreground/80">{job.recruiterName}</strong> ({job.recruiterTitle}). The position offers competitive compensation of <strong className="text-tuojie-teal">{job.salary}</strong> with additional benefits.</p>
                <h3 className="text-sm font-bold text-white pt-3">Requirements</h3>
                <ul className="list-disc pl-5 space-y-1.5">
                  {job.tags.map((tag) => (
                    <li key={tag}>{tag} experience preferred</li>
                  ))}
                  <li>Strong communication skills (English required)</li>
                  <li>Willingness to work {job.location.includes("On-site") ? "on-site at the company premises" : "remotely"}</li>
                </ul>
                <h3 className="text-sm font-bold text-white pt-3">What We Offer</h3>
                <ul className="list-disc pl-5 space-y-1.5">
                  <li>Competitive salary: {job.salary}</li>
                  <li>Professional development and skills training</li>
                  <li>Work with a verified Chinese enterprise</li>
                  <li>Direct communication with hiring manager</li>
                </ul>
              </div>
            </div>

            {/* Related Jobs */}
            {similarJobs.length > 0 && (
              <div>
                <h2 className="text-lg font-bold text-white mb-4">More Jobs at {job.company}</h2>
                <div className="flex flex-col gap-4">
                  {similarJobs.map((j) => (<JobCard key={j.id} job={j} />))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <aside className="lg:w-80 shrink-0">
            <div className="sticky top-20 flex flex-col gap-4">
              {/* Apply Card */}
              <div className="bg-tuojie-card border border-tuojie-border rounded-2xl p-6">
                <Link href="/chat" className="block w-full text-center bg-tuojie-teal text-background font-bold py-3.5 rounded-badge btn-glow hover:bg-tuojie-teal-dark transition-colors mb-3">
                  💬 Chat with {job.recruiterName}
                </Link>
                <Link href="/profile" className="block w-full text-center bg-tuojie-surface border border-tuojie-border text-foreground/70 font-semibold py-3.5 rounded-badge hover:border-tuojie-teal/40 hover:text-tuojie-teal transition-colors">
                  Apply Now →
                </Link>
                <p className="text-[10px] text-foreground/20 text-center mt-3">Free to apply · Direct chat with employer</p>
              </div>

              {/* Recruiter Card */}
              <div className="bg-tuojie-card border border-tuojie-border rounded-2xl p-6">
                <h3 className="text-xs font-bold uppercase tracking-widest text-foreground/30 mb-4">Hiring Manager</h3>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-full bg-tuojie-teal/15 flex items-center justify-center text-tuojie-teal font-bold text-lg">
                    {job.recruiterName[0]}
                  </div>
                  <div>
                    <p className="font-bold text-foreground/80">{job.recruiterName}</p>
                    <p className="text-xs text-foreground/40">{job.recruiterTitle}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-xs">
                  {job.recruiterOnline ? (
                    <><span className="w-2 h-2 rounded-full bg-tuojie-green animate-pulse" /><span className="text-tuojie-green font-semibold">Online · Replies in minutes</span></>
                  ) : (
                    <><span className="w-2 h-2 rounded-full bg-foreground/20" /><span className="text-foreground/40">Offline · Avg. 2hr response</span></>
                  )}
                </div>
              </div>

              {/* Company Card */}
              <div className="bg-tuojie-card border border-tuojie-border rounded-2xl p-6">
                <h3 className="text-xs font-bold uppercase tracking-widest text-foreground/30 mb-4">About the Company</h3>
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-xl bg-tuojie-surface border border-tuojie-border flex items-center justify-center text-tuojie-teal font-bold">{job.company[0]}</div>
                  <div>
                    <p className="font-bold text-foreground/80 text-sm">{job.company}</p>
                    <p className="text-xs text-foreground/40">{job.industry} · {job.headcount}</p>
                  </div>
                </div>
                <p className="text-xs text-foreground/40 mb-4">{job.funding}</p>
                <Link href="/companies" className="block text-center bg-tuojie-surface border border-tuojie-border text-foreground/60 font-semibold py-2.5 rounded-badge text-sm hover:border-tuojie-teal/40 hover:text-tuojie-teal transition-colors">
                  View Company Profile →
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </main>
      <BottomNav />
    </div>
  );
}
