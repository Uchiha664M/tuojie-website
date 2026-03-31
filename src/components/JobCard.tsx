import Link from "next/link";
import type { Job } from "@/lib/data";

export default function JobCard({ job, mode = "default" }: { job: Job; mode?: "default" | "compact" }) {
  if (mode === "compact") {
    return (
      <Link href={`/job/${job.id}`} className="card-lift bg-tuojie-card border border-tuojie-border rounded-2xl p-5 flex flex-col gap-3 relative group cursor-pointer block">
        {job.urgent && (
          <span className="absolute top-3 right-3 text-[10px] font-bold px-2 py-0.5 rounded-badge bg-red-500/15 text-red-400 border border-red-500/20">URGENT</span>
        )}
        <div>
          <h3 className="font-bold text-base leading-snug text-white">{job.title}</h3>
          <p className="text-tuojie-teal font-bold text-lg mt-0.5">{job.salary}</p>
        </div>
        <div className="flex items-center gap-2 text-xs text-foreground/50">
          <span>{job.company}</span>
          <span>·</span>
          <span>{job.funding}</span>
          <span>·</span>
          <span>{job.headcount}</span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {job.tags.slice(0, 2).map(t => (
            <span key={t} className="px-2.5 py-1 bg-tuojie-teal/10 text-tuojie-teal rounded-badge text-[11px] font-semibold">{t}</span>
          ))}
        </div>
        <div className="flex items-center justify-between pt-2 border-t border-tuojie-border">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-full bg-tuojie-teal/15 flex items-center justify-center text-xs font-bold text-tuojie-teal">
              {job.recruiterName[0]}
            </div>
            <span className="text-xs text-foreground/60">{job.recruiterName}</span>
            {job.recruiterOnline && <span className="w-1.5 h-1.5 rounded-full bg-tuojie-green" />}
          </div>
          <span className="text-[11px] text-foreground/40">{job.posted}</span>
        </div>
      </Link>
    );
  }

  return (
    <Link href={`/job/${job.id}`} className="card-lift bg-tuojie-card border border-tuojie-border rounded-2xl p-6 flex flex-col md:flex-row md:items-start gap-5 relative group cursor-pointer block">
      {job.urgent && (
        <span className="absolute top-4 right-4 text-[10px] font-bold px-2 py-0.5 rounded-badge bg-red-500/15 text-red-400 border border-red-500/20">URGENT HIRE</span>
      )}

      {/* Company Logo placeholder */}
      <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-tuojie-teal/15 to-tuojie-blue/20 flex items-center justify-center text-tuojie-teal font-black text-xl flex-shrink-0">
        {job.company[0]}
      </div>

      {/* Main content */}
      <div className="flex-1 min-w-0">
        <div className="flex flex-wrap items-start justify-between gap-2 mb-1">
          <h3 className="font-bold text-lg leading-snug text-white">{job.title}</h3>
          <p className="text-tuojie-teal font-extrabold text-xl">{job.salary}</p>
        </div>

        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-foreground/50 mb-3">
          <span className="font-semibold text-foreground/80">{job.company}</span>
          {job.verified && (
            <span className="inline-flex items-center gap-1 text-xs text-tuojie-teal font-semibold">
              <svg className="w-3 h-3 fill-current" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/></svg>
              Verified
            </span>
          )}
          <span>·</span>
          <span>{job.industry}</span>
          <span>·</span>
          <span>{job.funding}</span>
          <span>·</span>
          <span>{job.headcount} employees</span>
        </div>

        <p className="text-sm text-foreground/40 mb-4 flex items-center gap-1.5">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
          {job.location}
        </p>

        <div className="flex flex-wrap gap-2 mb-4">
          {job.tags.map(t => (
            <span key={t} className="px-3 py-1 bg-tuojie-teal/10 text-tuojie-teal rounded-badge text-xs font-semibold">{t}</span>
          ))}
        </div>

        {/* Recruiter row */}
        <div className="flex items-center justify-between pt-4 border-t border-tuojie-border">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-tuojie-teal/15 flex items-center justify-center text-sm font-bold text-tuojie-teal">
              {job.recruiterName[0]}
            </div>
            <div>
              <p className="text-sm font-semibold text-foreground/80">{job.recruiterName}</p>
              <p className="text-xs text-foreground/40">{job.recruiterTitle}</p>
            </div>
            {job.recruiterOnline ? (
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-tuojie-green bg-tuojie-green/10 px-2 py-0.5 rounded-badge ml-1">
                <span className="w-1.5 h-1.5 rounded-full bg-tuojie-green animate-pulse" />
                Online
              </span>
            ) : (
              <span className="text-xs text-foreground/30 ml-1">Last seen {job.posted}</span>
            )}
          </div>
          <span className="text-xs text-foreground/30">{job.posted}</span>
        </div>
      </div>

      {/* View Details indicator */}
      <div className="absolute bottom-6 right-6 flex items-center gap-1.5 text-xs text-foreground/20 group-hover:text-tuojie-teal transition-colors">
        <span className="font-medium">View Details</span>
        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7"/></svg>
      </div>
    </Link>
  );
}
