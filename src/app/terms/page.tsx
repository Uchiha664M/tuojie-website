import NavBar from "@/components/NavBar";
import BottomNav from "@/components/BottomNav";
import Link from "next/link";

const sections = [
  {
    title: "Terms of Service",
    items: [
      { heading: "1. Acceptance", content: "By accessing Tuojie Jobs, you agree to these Terms of Service and our Privacy Policy. If you do not agree, please do not use the platform." },
      { heading: "2. Eligibility", content: "You must be at least 18 years old and legally authorized to work in Uganda to use our jobseeker services. Employers must be legally registered businesses." },
      { heading: "3. Account Responsibilities", content: "You are responsible for maintaining the security of your account credentials. Share your login with no one. Notify us immediately of any unauthorized access." },
      { heading: "4. Employer Verification", content: "All employers on Tuojie Jobs undergo a 14-point verification process. However, we recommend jobseekers exercise their own due diligence when accepting employment offers." },
      { heading: "5. Prohibited Conduct", content: "You may not use the platform for fraudulent job postings, identity theft, harassment, spam, or any illegal activity. Violations result in immediate account termination." },
      { heading: "6. Limitation of Liability", content: "Tuojie Jobs acts as a platform connecting jobseekers and employers. We are not a party to any employment contract and bear no liability for employment outcomes." },
    ],
  },
  {
    title: "Privacy Policy",
    items: [
      { heading: "1. Data We Collect", content: "We collect your name, email, phone number, skills, employment history, and usage data. Employer accounts provide company registration details and verification documents." },
      { heading: "2. How We Use Your Data", content: "Your data is used to match you with relevant job opportunities, improve our matching algorithms, communicate platform updates, and ensure platform security." },
      { heading: "3. Data Sharing", content: "We share your profile data with employers only when you apply for a job or initiate chat. We never sell your personal data to third parties." },
      { heading: "4. Data Security", content: "All data is encrypted in transit and at rest. We use industry-standard security measures including end-to-end encryption for chat messages." },
      { heading: "5. Your Rights", content: "You have the right to access, correct, or delete your personal data at any time. Contact support@tuojiejobs.com to exercise these rights." },
      { heading: "6. Cookies", content: "We use essential cookies for authentication and analytics cookies to improve the platform. You can manage cookie preferences in your browser settings." },
    ],
  },
];

export default function TermsPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <NavBar />

      <div className="bg-tuojie-surface border-b border-tuojie-border px-4 md:px-8 py-10">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-3xl font-extrabold text-white mb-3">Terms & Privacy</h1>
          <p className="text-foreground/40">Last updated: March 2026</p>
        </div>
      </div>

      <main className="max-w-3xl mx-auto w-full px-4 md:px-8 py-10 pb-safe">
        {sections.map((section) => (
          <div key={section.title} className="mb-12">
            <h2 className="text-xl font-extrabold text-white mb-6 pb-3 border-b border-tuojie-border">{section.title}</h2>
            <div className="space-y-6">
              {section.items.map((item) => (
                <div key={item.heading}>
                  <h3 className="text-sm font-bold text-foreground/70 mb-2">{item.heading}</h3>
                  <p className="text-sm text-foreground/50 leading-relaxed">{item.content}</p>
                </div>
              ))}
            </div>
          </div>
        ))}

        <div className="bg-tuojie-card border border-tuojie-border rounded-2xl p-8 text-center">
          <h3 className="font-bold text-white mb-2">Questions?</h3>
          <p className="text-sm text-foreground/40 mb-4">Contact our support team at support@tuojiejobs.com</p>
          <Link href="/chat" className="inline-block bg-tuojie-teal text-background font-bold px-6 py-3 rounded-badge btn-glow hover:bg-tuojie-teal-dark transition-colors text-sm">
            Contact Support →
          </Link>
        </div>
      </main>
      <BottomNav />
    </div>
  );
}
