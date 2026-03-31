"use client";
import { useScrollReveal } from "@/hooks/useAnimations";

interface Benefit {
  icon: string;
  title: string;
  description: string;
  coverage: string;
  highlight?: boolean;
}

const INSURANCE_BENEFITS: Benefit[] = [
  {
    icon: "🏥",
    title: "Comprehensive Health Insurance",
    description: "Full medical coverage including hospitalization, outpatient care, and emergency services",
    coverage: "Up to $50,000/year",
    highlight: true,
  },
  {
    icon: "🦷",
    title: "Dental & Vision Care",
    description: "Complete dental treatment, eye exams, and prescription glasses",
    coverage: "Up to $5,000/year",
  },
  {
    icon: "✈️",
    title: "Annual Home Flights",
    description: "Yearly round-trip tickets to visit family in Uganda or your home country",
    coverage: "2 flights/year",
    highlight: true,
  },
  {
    icon: "🏠",
    title: "Housing Allowance",
    description: "Fully furnished accommodation or generous housing stipend",
    coverage: "$800-1,500/month",
  },
  {
    icon: "🎓",
    title: "Professional Development",
    description: "Training programs, certifications, and skill development courses",
    coverage: "Up to $3,000/year",
  },
  {
    icon: "🚗",
    title: "Transportation Support",
    description: "Company vehicle or monthly transport allowance for commuting",
    coverage: "$200-400/month",
  },
  {
    icon: "👨‍👩‍👧",
    title: "Family Coverage",
    description: "Health insurance extension for spouse and children",
    coverage: "Full family",
  },
  {
    icon: "💰",
    title: "Performance Bonuses",
    description: "Quarterly and annual bonuses based on performance and company growth",
    coverage: "Up to 3-6 months salary",
    highlight: true,
  },
  {
    icon: "⏰",
    title: "Paid Time Off",
    description: "Generous vacation days, sick leave, and public holidays",
    coverage: "25-30 days/year",
  },
  {
    icon: "🔐",
    title: "Life & Disability Insurance",
    description: "Comprehensive coverage for unexpected life events",
    coverage: "Up to $100,000",
  },
  {
    icon: "📱",
    title: "Communication Allowance",
    description: "Mobile phone and data plan or monthly stipend",
    coverage: "$50-100/month",
  },
  {
    icon: "🍽️",
    title: "Meal Allowance",
    description: "Daily lunch provided or meal vouchers for working days",
    coverage: "$10-15/day",
  },
];

export default function InsuranceBenefits() {
  const headerRef = useScrollReveal();
  const gridRef = useScrollReveal();

  return (
    <section className="w-full relative py-32 px-6 bg-gradient-to-b from-tuojie-surface via-background to-tuojie-surface overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-96 h-96 bg-tuojie-teal/5 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-tuojie-blue/5 rounded-full blur-3xl animate-float delay-100" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div ref={headerRef} className="scroll-reveal text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-tuojie-teal/10 border border-tuojie-teal/20 mb-6">
            <span className="w-2 h-2 rounded-full bg-tuojie-teal animate-pulse" />
            <span className="text-sm font-bold text-tuojie-teal uppercase tracking-wide">
              Premium Benefits Package
            </span>
          </div>
          
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6 leading-tight">
            Complete Care for
            <br />
            <span className="text-shimmer bg-gradient-to-r from-tuojie-teal via-tuojie-blue to-tuojie-teal bg-clip-text text-transparent">
              Your Success
            </span>
          </h2>
          
          <p className="text-lg text-foreground/60 max-w-2xl mx-auto leading-relaxed">
            Chinese enterprises investing in Uganda provide comprehensive benefits packages 
            that go far beyond just salary. Your well-being, growth, and family's security are our priority.
          </p>
        </div>

        {/* Benefits Grid */}
        <div ref={gridRef} className="scroll-reveal-stagger grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {INSURANCE_BENEFITS.map((benefit, idx) => (
            <div
              key={idx}
              className={`
                group relative bg-tuojie-card border rounded-2xl p-6 
                transition-all duration-500 hover:scale-[1.02] hover:shadow-2xl
                ${benefit.highlight 
                  ? 'border-tuojie-teal/40 bg-gradient-to-br from-tuojie-teal/5 to-transparent' 
                  : 'border-tuojie-border hover:border-tuojie-teal/30'
                }
              `}
            >
              {/* Highlight badge */}
              {benefit.highlight && (
                <div className="absolute -top-3 -right-3 px-3 py-1 bg-tuojie-teal text-background text-xs font-bold rounded-full shadow-lg">
                  ⭐ Popular
                </div>
              )}

              {/* Icon */}
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-tuojie-teal/20 to-tuojie-blue/10 
                            flex items-center justify-center text-4xl mb-4 
                            group-hover:scale-110 transition-transform duration-300">
                {benefit.icon}
              </div>

              {/* Content */}
              <h3 className="text-xl font-bold text-white mb-2 group-hover:text-tuojie-teal transition-colors">
                {benefit.title}
              </h3>
              
              <p className="text-sm text-foreground/60 mb-4 leading-relaxed">
                {benefit.description}
              </p>

              {/* Coverage badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full 
                            bg-tuojie-surface border border-tuojie-border">
                <svg className="w-4 h-4 text-tuojie-teal" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span className="text-xs font-semibold text-foreground/80">
                  {benefit.coverage}
                </span>
              </div>

              {/* Hover glow effect */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-tuojie-teal/0 to-tuojie-blue/0 
                            group-hover:from-tuojie-teal/5 group-hover:to-tuojie-blue/5 
                            transition-all duration-500 pointer-events-none" />
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center">
          <div className="inline-flex flex-col sm:flex-row gap-4 items-center">
            <a
              href="/jobs"
              className="btn-glow px-8 py-4 bg-tuojie-teal text-background font-bold rounded-xl
                       hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-tuojie-teal/50"
            >
              View Jobs with Benefits
            </a>
            <a
              href="/about"
              className="px-8 py-4 border border-tuojie-border text-foreground font-semibold rounded-xl
                       hover:border-tuojie-teal hover:text-tuojie-teal transition-all duration-300"
            >
              Learn More About Us
            </a>
          </div>
        </div>

        {/* Trust indicators */}
        <div className="mt-20 pt-12 border-t border-tuojie-border">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="scroll-reveal">
              <div className="text-4xl font-black text-tuojie-teal mb-2">500+</div>
              <div className="text-sm text-foreground/60">Employees Covered</div>
            </div>
            <div className="scroll-reveal delay-100">
              <div className="text-4xl font-black text-tuojie-teal mb-2">$2.5M+</div>
              <div className="text-sm text-foreground/60">In Benefits Paid</div>
            </div>
            <div className="scroll-reveal delay-200">
              <div className="text-4xl font-black text-tuojie-teal mb-2">98%</div>
              <div className="text-sm text-foreground/60">Satisfaction Rate</div>
            </div>
            <div className="scroll-reveal delay-300">
              <div className="text-4xl font-black text-tuojie-teal mb-2">24/7</div>
              <div className="text-sm text-foreground/60">Support Available</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
