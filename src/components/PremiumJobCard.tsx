"use client";
import Link from "next/link";
import type { Job } from "@/lib/data";
import { useState } from "react";

export default function PremiumJobCard({ job }: { job: Job }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <Link 
      href={`/job/${job.id}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group relative bg-tuojie-card border border-tuojie-border rounded-2xl p-6 
               transition-all duration-500 hover:scale-[1.02] hover:shadow-2xl hover:shadow-tuojie-teal/10
               hover:border-tuojie-teal/40 overflow-hidden block"
    >
      {/* Animated gradient background on hover */}
      <div className={`
        absolute inset-0 bg-gradient-to-br from-tuojie-teal/5 via-transparent to-tuojie-blue/5 
        opacity-0 group-hover:opacity-100 transition-opacity duration-500
      `} />

      {/* Urgent badge with pulse animation */}
      {job.urgent && (
        <div className="absolute top-4 right-4 flex items-center gap-2 px-3 py-1 rounded-full 
                      bg-red-500/10 border border-red-500/20 backdrop-blur-sm">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-red-400"></span>
          </span>
          <span className="text-xs font-bold text-red-400 uppercase tracking-wide">Urgent</span>
        </div>
      )}

      <div className="relative z-10">
        {/* Company logo with gradient */}
        <div className="flex items-start gap-4 mb-4">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-tuojie-teal/20 to-tuojie-blue/20 
                        flex items-center justify-center text-tuojie-teal font-black text-2xl
                        group-hover:scale-110 transition-transform duration-300 flex-shrink-0">
            {job.company[0]}
          </div>
          
          <div className="flex-1 min-w-0">
            <h3 className="font-bold text-xl leading-tight text-white mb-2 
                         group-hover:text-tuojie-teal transition-colors duration-300">
              {job.title}
            </h3>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="font-semibold text-foreground/80">{job.company}</span>
              {job.verified && (
                <span className="inline-flex items-center gap-1 text-xs text-tuojie-teal font-semibold">
                  <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
                  </svg>
                  Verified
                </span>
              )}
            </div>
          </div>

          {/* Salary badge */}
          <div className="text-right">
            <div className="text-2xl font-black text-tuojie-teal group-hover:scale-110 transition-transform duration-300">
              {job.salary}
            </div>
            <div className="text-xs text-foreground/50">per month</div>
          </div>
        </div>

        {/* Location */}
        <div className="flex items-center gap-2 text-sm text-foreground/60 mb-4">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
          </svg>
          <span>{job.location}</span>
          <span>•</span>
          <span>{job.industry}</span>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-4">
          {job.tags.slice(0, 3).map((tag, idx) => (
            <span 
              key={tag}
              className="px-3 py-1 bg-tuojie-teal/10 text-tuojie-teal rounded-full text-xs font-semibold
                       hover:bg-tuojie-teal/20 transition-colors duration-200"
              style={{ animationDelay: `${idx * 50}ms` }}
            >
              {tag}
            </span>
          ))}
          {job.tags.length > 3 && (
            <span className="px-3 py-1 bg-tuojie-surface text-foreground/50 rounded-full text-xs font-semibold">
              +{job.tags.length - 3} more
            </span>
          )}
        </div>

        {/* Benefits preview */}
        <div className="grid grid-cols-2 gap-2 mb-4 p-3 bg-tuojie-surface/50 rounded-xl">
          <div className="flex items-center gap-2 text-xs">
            <span className="text-base">🏥</span>
            <span className="text-foreground/70">Health Insurance</span>
          </div>
          <div className="flex items-center gap-2 text-xs">
            <span className="text-base">✈️</span>
            <span className="text-foreground/70">Annual Flights</span>
          </div>
          <div className="flex items-center gap-2 text-xs">
            <span className="text-base">🏠</span>
            <span className="text-foreground/70">Housing</span>
          </div>
          <div className="flex items-center gap-2 text-xs">
            <span className="text-base">💰</span>
            <span className="text-foreground/70">Bonuses</span>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-4 border-t border-tuojie-border">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-tuojie-teal/15 flex items-center justify-center 
                          text-sm font-bold text-tuojie-teal">
              {job.recruiterName[0]}
            </div>
            <div>
              <p className="text-sm font-semibold text-foreground/80">{job.recruiterName}</p>
              <p className="text-xs text-foreground/50">{job.recruiterTitle}</p>
            </div>
            {job.recruiterOnline && (
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-tuojie-green 
                             bg-tuojie-green/10 px-2 py-0.5 rounded-full ml-1">
                <span className="w-1.5 h-1.5 rounded-full bg-tuojie-green animate-pulse" />
                Online
              </span>
            )}
          </div>
          
          <div className="flex items-center gap-1.5 text-xs text-foreground/30 
                        group-hover:text-tuojie-teal transition-colors">
            <span className="font-medium">View Details</span>
            <svg className={`w-4 h-4 transition-transform duration-300 ${isHovered ? 'translate-x-1' : ''}`} 
                 fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7"/>
            </svg>
          </div>
        </div>
      </div>

      {/* Shine effect on hover */}
      <div className={`
        absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent
        -translate-x-full group-hover:translate-x-full transition-transform duration-1000
      `} />
    </Link>
  );
}
