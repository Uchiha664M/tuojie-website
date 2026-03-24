import Link from "next/link";

export default function DirectChat() {
  return (
    <div className="flex h-screen bg-tuojie-gray/20 overflow-hidden">
      {/* Sidebar */}
      <aside className="w-80 bg-white border-r border-tuojie-gray-dark/20 flex flex-col hidden md:flex">
        <div className="p-4 border-b border-tuojie-gray-dark/20 flex items-center gap-2">
          <Link href="/">
            <div className="w-8 h-8 rounded-full bg-tuojie-blue flex items-center justify-center">
              <div className="w-3 h-3 rounded-full bg-white"></div>
            </div>
          </Link>
          <span className="font-heading font-bold text-lg tracking-tight">Direct-Chat</span>
        </div>
        
        <div className="flex-1 overflow-y-auto">
          {/* Active Chat Item */}
          <div className="p-4 border-b border-tuojie-gray-dark/10 bg-tuojie-blue/5 cursor-pointer border-l-4 border-l-tuojie-blue">
            <div className="flex justify-between items-start mb-1">
              <span className="font-bold text-sm">TechCorp Hiring Manager</span>
              <span className="text-xs text-foreground/40">10:42 AM</span>
            </div>
            <p className="text-sm text-foreground/60 truncate">Your profile matches our Senior Staff Engineer role perfectly.</p>
            <div className="mt-2 text-xs font-semibold px-2 py-0.5 rounded-badge bg-tuojie-blue/10 text-tuojie-blue-dark inline-block">
              Senior Staff Engineer role
            </div>
          </div>
          
          {/* Inactive Chat */}
          <div className="p-4 border-b border-tuojie-gray-dark/10 cursor-pointer hover:bg-tuojie-gray/30 transition-colors">
            <div className="flex justify-between items-start mb-1">
              <span className="font-bold text-sm">FinTech Global</span>
              <span className="text-xs text-foreground/40">Yesterday</span>
            </div>
            <p className="text-sm text-foreground/60 truncate">Are you available for a quick technical screen next week?</p>
          </div>
        </div>
      </aside>

      {/* Main Chat Area */}
      <main className="flex-1 flex flex-col bg-white">
        {/* Chat Header */}
        <header className="px-6 py-4 border-b border-tuojie-gray-dark/20 flex items-center justify-between bg-white/80 backdrop-blur-sm">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-tuojie-gray rounded-full flex-shrink-0 animate-pulse"></div>
            <div>
              <h2 className="font-bold">TechCorp Hiring Manager</h2>
              <div className="flex items-center gap-2 text-xs text-foreground/60">
                <span className="w-2 h-2 rounded-full bg-green-500"></span>
                Online
              </div>
            </div>
          </div>
          <button className="px-4 py-2 text-sm font-medium border border-tuojie-gray-dark/30 rounded-badge hover:bg-tuojie-gray/20 transition-colors">
            View Company Details
          </button>
        </header>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-6">
          <div className="flex items-center justify-center">
            <span className="text-xs text-foreground/40 font-medium px-3 py-1 bg-tuojie-gray/30 rounded-full">
              Subscription Verified. You are now communicating directly outside the ATS.
            </span>
          </div>
          
          <div className="flex gap-4">
            <div className="w-8 h-8 bg-tuojie-gray rounded-full flex-shrink-0 animate-pulse mt-1"></div>
            <div className="bg-tuojie-gray/20 px-5 py-4 rounded-b-2xl rounded-tr-2xl max-w-lg">
              <p className="text-sm">Hi there! I saw your intent was marked as "Active" and you have deep experience in React Native and Node.js.</p>
              <p className="text-sm mt-2">Your profile is exactly what we need for the Senior Staff Engineer role at TechCorp. Are you open to a direct intro chat?</p>
              <span className="text-[10px] text-foreground/40 mt-2 block">10:42 AM</span>
            </div>
          </div>
          
          <div className="flex gap-4 flex-row-reverse">
            <div className="bg-tuojie-blue text-white px-5 py-4 rounded-b-2xl rounded-tl-2xl max-w-lg">
              <p className="text-sm">Hi! Yes, I am very interested. I have reviewed the role requirements and my stack aligns perfectly.</p>
              <span className="text-[10px] text-white/60 mt-2 block">10:45 AM</span>
            </div>
          </div>
        </div>

        {/* Input Area */}
        <div className="p-4 border-t border-tuojie-gray-dark/20 bg-white">
          <div className="flex items-center gap-2 bg-tuojie-gray/20 rounded-full px-4 py-2 border border-transparent focus-within:border-tuojie-blue/50 focus-within:bg-white transition-all">
            <input 
              type="text" 
              placeholder="Type your message directly to the hiring manager..." 
              className="flex-1 bg-transparent border-none outline-none text-sm py-2"
            />
            <button className="w-8 h-8 rounded-full bg-tuojie-blue text-white flex items-center justify-center hover:bg-tuojie-blue-light transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                <path d="M3.478 2.404a.75.75 0 00-.926.941l2.432 7.905H13.5a.75.75 0 010 1.5H4.984l-2.432 7.905a.75.75 0 00.926.94 60.519 60.519 0 0018.445-8.986.75.75 0 000-1.218A60.517 60.517 0 003.478 2.404z" />
              </svg>
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
