import NavBar from "@/components/NavBar";
import BottomNav from "@/components/BottomNav";
import Link from "next/link";
import TuojieLogo from "@/components/TuojieLogo";
import { COMPANIES } from "@/lib/data";

const team = [
  { name: "James Chen", role: "Founder & CEO", bio: "Former tech exec who saw the gap between Chinese enterprises in Uganda and the local talent pool." },
  { name: "Namazzi Sarah", role: "Head of Operations", bio: "10 years in Ugandan HR. Ensures every employer on Tuojie meets our trust standards." },
  { name: "Liu Ming", role: "CTO", bio: "Built hiring platforms in China. Now bringing that tech to East Africa." },
];

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <NavBar />

      {/* Hero */}
      <div className="bg-gradient-to-br from-tuojie-blue-dark via-tuojie-blue to-tuojie-blue-light py-20 px-6 text-center text-white">
        <div className="max-w-3xl mx-auto">
          <TuojieLogo size={64} className="mx-auto mb-6" />
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">About Tuojie Jobs</h1>
          <p className="text-white/70 text-lg max-w-2xl mx-auto leading-relaxed">
            The trusted bridge connecting Ugandan talent with verified Chinese enterprises. No scams, no middlemen — just real jobs and real opportunities.
          </p>
        </div>
      </div>

      <main className="max-w-5xl mx-auto w-full px-4 md:px-8 py-16 pb-safe">
        {/* Mission */}
        <section className="mb-16">
          <h2 className="text-2xl font-extrabold text-white mb-6">Our Mission</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-tuojie-card border border-tuojie-border rounded-2xl p-8">
              <span className="text-3xl mb-4 block">🌉</span>
              <h3 className="text-lg font-bold text-white mb-3">&ldquo;Tuojie&rdquo; means Bridge</h3>
              <p className="text-foreground/50 leading-relaxed">In Chinese, 拓界 (Tuojie) means &ldquo;to expand boundaries.&rdquo; We are the bridge that connects two worlds — Ugandan professionals seeking meaningful work, and Chinese enterprises seeking reliable local talent. Our platform removes the barriers of language, trust, and access.</p>
            </div>
            <div className="bg-tuojie-card border border-tuojie-border rounded-2xl p-8">
              <span className="text-3xl mb-4 block">🛡️</span>
              <h3 className="text-lg font-bold text-white mb-3">Trust is Non-Negotiable</h3>
              <p className="text-foreground/50 leading-relaxed">Every company on Tuojie Jobs passes a 14-point verification check. We verify business registration, physical premises, employment contracts, and employee reviews. With a 98% employer trust score, we set the standard for safe hiring in East Africa.</p>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="mb-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { value: "12,000+", label: "Job Listings" },
              { value: "4,200+", label: "Successful Hires" },
              { value: `${COMPANIES.length}+`, label: "Verified Companies" },
              { value: "3.5 days", label: "Avg. Time to Interview" },
            ].map((s, i) => (
              <div key={i} className="bg-tuojie-card border border-tuojie-border rounded-2xl p-6 text-center">
                <p className="text-2xl font-extrabold text-tuojie-teal">{s.value}</p>
                <p className="text-xs text-foreground/40 mt-1">{s.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Team */}
        <section className="mb-16">
          <h2 className="text-2xl font-extrabold text-white mb-6">Our Team</h2>
          <div className="grid sm:grid-cols-3 gap-6">
            {team.map((person) => (
              <div key={person.name} className="bg-tuojie-card border border-tuojie-border rounded-2xl p-6 text-center card-lift">
                <div className="w-16 h-16 rounded-full bg-tuojie-teal/15 flex items-center justify-center text-tuojie-teal text-xl font-bold mx-auto mb-4">{person.name[0]}</div>
                <h3 className="font-bold text-white">{person.name}</h3>
                <p className="text-xs text-tuojie-teal font-semibold mt-1">{person.role}</p>
                <p className="text-sm text-foreground/40 mt-3 leading-relaxed">{person.bio}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="bg-gradient-to-r from-tuojie-blue-dark to-tuojie-blue rounded-2xl p-10 text-white text-center">
          <h2 className="text-3xl font-extrabold mb-4">Ready to Cross the Bridge?</h2>
          <p className="text-white/60 mb-8 max-w-xl mx-auto">Whether you&apos;re looking for your next career opportunity or searching for reliable talent in Uganda, Tuojie Jobs is your platform.</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/profile" className="bg-tuojie-teal text-background font-bold px-8 py-3.5 rounded-badge btn-glow hover:bg-tuojie-teal-dark transition-all">Build Your Profile</Link>
            <Link href="/employer" className="border border-white/30 text-white font-semibold px-8 py-3.5 rounded-badge hover:bg-white/10 transition-all">Post a Job</Link>
          </div>
        </section>
      </main>
      <BottomNav />
    </div>
  );
}
