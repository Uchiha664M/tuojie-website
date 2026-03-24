"use client";
import Link from "next/link";
import { useState } from "react";

export default function NavBar() {
  const [query, setQuery] = useState("");

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-lg border-b border-tuojie-gray/60">
      <div className="max-w-7xl mx-auto px-4 md:px-8 h-16 flex items-center gap-4">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 shrink-0 mr-2">
          <div className="w-8 h-8 rounded-full bg-tuojie-blue flex items-center justify-center animate-float">
            <div className="w-3.5 h-3.5 rounded-full bg-white" />
          </div>
          <span className="font-heading font-bold text-lg tracking-tight hidden sm:block">Tuojie Remote</span>
        </Link>

        {/* Search bar */}
        <div className="flex flex-1 items-center max-w-xl bg-tuojie-gray/40 rounded-full border border-tuojie-gray-dark/20 focus-within:border-tuojie-blue/50 focus-within:bg-white transition-all overflow-hidden">
          <span className="pl-4 text-foreground/40">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </span>
          <input
            type="text"
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Job title, skill, or company..."
            className="flex-1 bg-transparent border-none outline-none text-sm py-2.5 px-3"
          />
          <select className="border-l border-tuojie-gray-dark/20 bg-transparent text-sm text-foreground/60 px-3 py-2.5 outline-none" defaultValue="">
            <option value="">All regions</option>
            <option>Americas</option>
            <option>EMEA</option>
            <option>APAC</option>
            <option>Global</option>
          </select>
          <button
            type="button"
            className="bg-tuojie-blue text-white text-sm font-semibold px-5 py-2.5 hover:bg-tuojie-blue-light transition-colors"
          >
            Search
          </button>
        </div>

        {/* Nav links */}
        <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-foreground/70 shrink-0">
          <Link href="/jobs" className="hover:text-tuojie-blue transition-colors">Browse Jobs</Link>
          <Link href="/companies" className="hover:text-tuojie-blue transition-colors">Companies</Link>
          <a href="#" className="hover:text-tuojie-blue transition-colors">For Employers</a>
        </nav>

        {/* Right side */}
        <div className="flex items-center gap-2 shrink-0 ml-auto">
          {/* Notification bell */}
          <button className="relative p-2 rounded-full hover:bg-tuojie-gray/40 transition-colors">
            <svg className="w-5 h-5 text-foreground/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
            </svg>
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
          </button>

          <Link href="/chat" className="hidden sm:inline-flex items-center gap-1.5 text-sm font-semibold text-tuojie-blue border border-tuojie-blue/30 px-4 py-2 rounded-badge hover:bg-tuojie-blue/5 transition-all">
            Log In
          </Link>
          <Link href="/profile" className="bg-tuojie-blue text-white px-4 py-2 rounded-badge text-sm font-bold btn-glow hover:bg-tuojie-blue-light transition-colors">
            Get Access
          </Link>
        </div>
      </div>
    </header>
  );
}
