import Link from "next/link";

export default function ProfileBuilder() {
  const allSkills = [
    "React Native", "Node.js", "TypeScript", "Python", "Data Engineering",
    "Product Strategy", "B2B SaaS", "SEO", "Paid Social", "Figma",
    "Tailwind CSS", "Next.js", "PostgreSQL", "System Architecture"
  ];

  return (
    <div className="flex flex-col min-h-screen bg-tuojie-gray/20">
      <header className="flex items-center justify-between px-8 py-4 bg-white border-b border-tuojie-gray-dark/20 w-full">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-tuojie-blue flex items-center justify-center">
            <div className="w-3 h-3 rounded-full bg-white"></div>
          </div>
          <span className="font-heading font-bold text-xl tracking-tight hidden sm:block">Tuojie Remote</span>
        </Link>
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-full bg-tuojie-gray-dark/20 overflow-hidden"></div>
        </div>
      </header>

      <main className="flex-1 w-full max-w-4xl mx-auto px-6 py-12">
        <h1 className="text-3xl font-heading font-bold mb-2">Build Your Zero-Typing Profile</h1>
        <p className="text-foreground/60 mb-10">Select your skill pillars to instantly match with top verified employers.</p>

        <div className="bg-white rounded-2xl border border-tuojie-gray-dark/20 p-8 shadow-sm">
          <h2 className="text-lg font-bold mb-6">1. Select Your Core Pillars</h2>
          <div className="flex flex-wrap gap-3 mb-12">
            {allSkills.map(skill => (
              <button 
                key={skill} 
                className="px-4 py-2 rounded-badge border border-tuojie-gray-dark/30 hover:border-tuojie-blue hover:bg-tuojie-blue/5 text-sm font-medium transition-all"
              >
                + {skill}
              </button>
            ))}
          </div>

          <h2 className="text-lg font-bold mb-6">2. Set Your Intent</h2>
          <div className="grid sm:grid-cols-2 gap-4 mb-10">
            <button className="p-6 rounded-2xl border-2 border-tuojie-blue bg-tuojie-blue/5 text-left transition-all">
              <div className="w-4 h-4 rounded-full bg-tuojie-blue mb-2"></div>
              <h3 className="font-bold text-tuojie-blue-dark">Active Candidate</h3>
              <p className="text-sm text-foreground/60 mt-1">Im ready to interview and accept offers immediately.</p>
            </button>
            <button className="p-6 rounded-2xl border-2 border-transparent bg-tuojie-gray/30 hover:bg-tuojie-gray/50 text-left transition-all">
              <div className="w-4 h-4 rounded-full bg-tuojie-gray-dark mb-2"></div>
              <h3 className="font-bold">Passive Listener</h3>
              <p className="text-sm text-foreground/60 mt-1">Open to exceptional opportunities matching my pillars.</p>
            </button>
          </div>

          <div className="flex justify-end pt-6 border-t border-tuojie-gray-dark/20">
            <button className="bg-tuojie-blue text-white px-8 py-3 rounded-badge font-medium hover:bg-tuojie-blue-light transition-colors shadow-sm">
              Save & Activate Profile
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
