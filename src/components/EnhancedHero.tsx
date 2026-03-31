"use client";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function EnhancedHero() {
  const router = useRouter();
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20,
      });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <section className="w-full relative min-h-[90vh] flex items-center justify-center px-6 pt-24 pb-16 overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-tuojie-surface to-background">
        {/* Floating orbs with parallax */}
        <div 
          className="absolute top-20 left-[10%] w-72 h-72 bg-tuojie-teal/10 rounded-full blur-3xl animate-float"
          style={{ transform: `translate(${mousePos.x}px, ${mousePos.y}px)` }}
        />
        <div 
          className="absolute top-40 right-[15%] w-96 h-96 bg-tuojie-blue/10 rounded-full blur-3xl animate-float delay-100"
          style={{ transform: `translate(${-mousePos.x * 0.8}px, ${-mousePos.y * 0.8}px)` }}
        />
        <div 
          className="absolute bottom-20 left-[20%] w-80 h-80 bg-tuojie-teal/5 rounded-full blur-3xl animate-float delay-200"
          style={{ transform: `translate(${mousePos.x * 1.2}px, ${mousePos.y * 1.2}px)` }}
        />
        
        {/* Grid pattern overlay */}
        <div 
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(20, 184, 166, 0.3) 1px, transparent 1px),
              linear-gradient(90deg, rgba(20, 184, 166, 0.3) 1px, transparent 1px)
            `,
            backgroundSize: '50px 50px'
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto text-center">
        {/* Animated badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-tuojie-teal/10 border border-tuojie-teal/20 mb-8 animate-fadeUp backdrop-blur-sm">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-tuojie-teal opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-tuojie-teal"></span>
          </span>
          <span className="text-sm font-bold text-tuojie-teal uppercase tracking-wide">
            🇨🇳 Chinese Enterprises × 🇺🇬 Ugandan Talent
          </span>
        </div>

        {/* Main headline with stagger animation */}
        <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black mb-6 leading-[1.1] animate-fadeUp delay-100">
          <span className="block text-white">Connect Your</span>
          <span className="block text-shimmer bg-gradient-to-r from-tuojie-teal via-tuojie-blue to-tuojie-teal bg-clip-text text-transparent animate-slideLeft">
            Future Career
          </span>
        </h1>

        {/* Subheadline */}
        <p className="text-lg sm:text-xl md:text-2xl text-foreground/70 max-w-3xl mx-auto mb-12 leading-relaxed animate-fadeUp delay-200">
          Join leading Chinese enterprises in Uganda. Premium salaries, comprehensive benefits,
          and career growth opportunities await exceptional talent.
        </p>

        {/* CTA Buttons with hover effects */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 animate-fadeUp delay-300">
          <button
            onClick={() => router.push("/jobs")}
            className="group relative px-8 py-4 bg-tuojie-teal text-background font-bold rounded-xl
                     overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-tuojie-teal/30"
          >
            <span className="relative z-10 flex items-center gap-2">
              Explore Premium Jobs
              <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-tuojie-blue to-tuojie-teal opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </button>

          <button
            onClick={() => router.push("/employer")}
            className="px-8 py-4 border-2 border-tuojie-border text-foreground font-bold rounded-xl
                     hover:border-tuojie-teal hover:text-tuojie-teal hover:bg-tuojie-teal/5
                     transition-all duration-300 hover:scale-105"
          >
            For Employers
          </button>
        </div>

        {/* Animated stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto animate-fadeUp delay-400">
          {[
            { value: "150+", label: "Active Jobs", icon: "💼" },
            { value: "50+", label: "Companies", icon: "🏢" },
            { value: "$2K-8K", label: "Avg. Salary", icon: "💰" },
            { value: "95%", label: "Success Rate", icon: "⭐" },
          ].map((stat, idx) => (
            <div
              key={idx}
              className="group relative p-6 rounded-2xl bg-tuojie-card/50 border border-tuojie-border 
                       hover:border-tuojie-teal/50 transition-all duration-300 hover:scale-105 backdrop-blur-sm"
            >
              <div className="text-3xl mb-2 group-hover:scale-110 transition-transform duration-300">
                {stat.icon}
              </div>
              <div className="text-3xl font-black text-tuojie-teal mb-1">
                {stat.value}
              </div>
              <div className="text-sm text-foreground/60 font-medium">
                {stat.label}
              </div>
              
              {/* Hover glow */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-tuojie-teal/0 to-tuojie-blue/0 
                            group-hover:from-tuojie-teal/10 group-hover:to-tuojie-blue/10 
                            transition-all duration-500 pointer-events-none" />
            </div>
          ))}
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 rounded-full border-2 border-tuojie-teal/30 flex items-start justify-center p-2">
            <div className="w-1 h-2 bg-tuojie-teal rounded-full animate-pulse" />
          </div>
        </div>
      </div>
    </section>
  );
}
