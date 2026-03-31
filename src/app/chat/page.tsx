"use client";
import Link from "next/link";
import { useState } from "react";
import TuojieLogo from "@/components/TuojieLogo";
import BottomNav from "@/components/BottomNav";

const conversations = [
  { id: 1, name: "Gracefoam – Li Wei", role: "Logistics Manager", lastMessage: "We need a reliable driver for our Namanve–Kampala delivery routes. Are you available?", time: "10:42 AM", online: true, unread: 2, jobTitle: "Company Driver – Delivery Truck", skills: ["Class B License", "Delivery Routes", "Loading"] },
  { id: 2, name: "Tiantang Group – Liu Jing", role: "Operations Mgr", lastMessage: "Your admin experience looks great. Can you come for an interview on Thursday?", time: "Yesterday", online: true, unread: 0, jobTitle: "Business Administrator", skills: ["Office Admin", "QuickBooks", "HR Support"] },
  { id: 3, name: "Sino-Uganda – Zhang Mei", role: "Admin Director", lastMessage: "We urgently need a Chinese-English translator in Mbale. Do you speak Mandarin?", time: "Mon", online: false, unread: 0, jobTitle: "Chinese–English Translator", skills: ["Mandarin", "English", "Technical Translation"] },
];

const messages = [
  { from: "employer", text: "Hi! I saw your profile on Tuojie — you have the Class B license and delivery experience we need at Gracefoam.", time: "10:38 AM" },
  { from: "employer", text: "We're hiring a truck driver for our mattress deliveries from Namanve to Kampala shops. Would you be interested?", time: "10:39 AM" },
  { from: "user", text: "Hello Mr. Li! Yes, I'm very interested. I have 4 years of delivery driving experience.", time: "10:42 AM" },
  { from: "user", text: "I know all the Kampala routes well and I'm familiar with loading heavy goods safely.", time: "10:43 AM" },
  { from: "employer", text: "Perfect! Come to our Namanve factory tomorrow at 9 AM. Bring your license and ID. 🤝", time: "10:45 AM" },
];

export default function DirectChat() {
  const [activeChat, setActiveChat] = useState(0);
  const [inputValue, setInputValue] = useState("");
  const active = conversations[activeChat];

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      {/* Sidebar */}
      <aside className="w-80 bg-tuojie-surface border-r border-tuojie-border flex-col hidden md:flex">
        <div className="p-4 border-b border-tuojie-border flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Link href="/"><TuojieLogo size={32} /></Link>
            <span className="font-heading font-bold text-lg tracking-tight text-white">Messages</span>
          </div>
          <span className="text-xs bg-tuojie-teal/15 text-tuojie-teal font-bold px-2 py-1 rounded-badge">Pro Chat</span>
        </div>
        <div className="p-3 border-b border-tuojie-border">
          <div className="flex items-center gap-2 bg-tuojie-card rounded-xl px-3 py-2">
            <svg className="w-4 h-4 text-foreground/40" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
            <input type="text" placeholder="Search..." className="flex-1 bg-transparent outline-none text-sm text-foreground placeholder:text-foreground/40" />
          </div>
        </div>
        <div className="flex-1 overflow-y-auto">
          {conversations.map((c, i) => (
            <button key={c.id} onClick={() => setActiveChat(i)} className={`w-full text-left p-4 border-b border-tuojie-border transition-colors ${i === activeChat ? "bg-tuojie-teal/5 border-l-4 border-l-tuojie-teal" : "hover:bg-tuojie-card border-l-4 border-l-transparent"}`}>
              <div className="flex justify-between items-start mb-1">
                <div className="flex items-center gap-2"><span className="font-bold text-sm text-white">{c.name}</span>{c.online && <span className="w-2 h-2 rounded-full bg-tuojie-green" />}</div>
                <span className="text-xs text-foreground/30">{c.time}</span>
              </div>
              <p className="text-sm text-foreground/50 truncate">{c.lastMessage}</p>
              <div className="mt-2 flex items-center gap-2">
                <span className="text-xs font-semibold px-2 py-0.5 rounded-badge bg-tuojie-teal/10 text-tuojie-teal">{c.jobTitle}</span>
                {c.unread > 0 && <span className="w-5 h-5 rounded-full bg-tuojie-teal text-background text-[10px] font-bold flex items-center justify-center">{c.unread}</span>}
              </div>
            </button>
          ))}
        </div>
      </aside>

      {/* Main Chat */}
      <main className="flex-1 flex flex-col bg-tuojie-surface">
        <header className="px-6 py-4 border-b border-tuojie-border flex items-center justify-between bg-tuojie-surface/80 backdrop-blur-sm">
          <div className="flex items-center gap-4">
            <Link href="/" className="md:hidden p-1"><svg className="w-5 h-5 text-foreground/60" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7"/></svg></Link>
            <div className="w-10 h-10 rounded-full bg-tuojie-teal/15 flex items-center justify-center text-tuojie-teal font-bold">{active.name[0]}</div>
            <div>
              <h2 className="font-bold text-sm text-white">{active.name}</h2>
              <div className="flex items-center gap-2 text-xs text-foreground/40">{active.online && <span className="w-2 h-2 rounded-full bg-tuojie-green" />}<span>{active.online ? "Online" : "Offline"}</span><span>·</span><span>{active.role}</span></div>
            </div>
          </div>
          <div className="hidden sm:flex items-center gap-2">
            <button className="px-3 py-1.5 text-xs font-semibold border border-tuojie-border rounded-badge hover:bg-tuojie-card transition-colors text-foreground/60">📅 Interview</button>
            <button className="px-3 py-1.5 text-xs font-semibold border border-tuojie-border rounded-badge hover:bg-tuojie-card transition-colors text-foreground/60">📋 Send Offer</button>
            <button className="px-3 py-1.5 text-xs font-semibold border border-tuojie-border rounded-badge hover:bg-tuojie-card transition-colors text-foreground/60">Share Job</button>
          </div>
        </header>

        {/* Pinned Skill Tags */}
        <div className="px-6 py-3 border-b border-tuojie-border bg-tuojie-card/50 flex items-center gap-2 overflow-x-auto">
          <span className="text-xs font-bold text-foreground/30 shrink-0">Skills:</span>
          {active.skills.map(s => (<span key={s} className="shrink-0 px-3 py-1 bg-tuojie-teal/10 text-tuojie-teal rounded-badge text-xs font-semibold">{s}</span>))}
          <span className="shrink-0 px-3 py-1 bg-tuojie-green/10 text-tuojie-green rounded-badge text-xs font-semibold">✓ Verified</span>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-4">
          <div className="flex items-center justify-center mb-2"><span className="text-xs text-foreground/30 font-medium px-3 py-1 bg-tuojie-card rounded-full">🔒 Pro Chat · End-to-end verified</span></div>
          {messages.map((msg, i) => (
            <div key={i} className={`flex gap-3 ${msg.from === "user" ? "flex-row-reverse" : ""}`}>
              {msg.from === "employer" && <div className="w-8 h-8 rounded-full bg-tuojie-teal/15 flex items-center justify-center text-xs font-bold text-tuojie-teal flex-shrink-0 mt-1">{active.name[0]}</div>}
              <div className={`max-w-sm lg:max-w-md px-4 py-3 ${msg.from === "user" ? "bg-tuojie-teal text-background rounded-2xl rounded-tr-md" : "bg-tuojie-card rounded-2xl rounded-tl-md text-foreground"}`}>
                <p className="text-sm leading-relaxed">{msg.text}</p>
                <div className={`flex items-center gap-1 mt-1.5 ${msg.from === "user" ? "justify-end" : ""}`}>
                  <span className={`text-[10px] ${msg.from === "user" ? "text-background/50" : "text-foreground/30"}`}>{msg.time}</span>
                  {msg.from === "user" && <svg className="w-3 h-3 text-background/50" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/></svg>}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Input */}
        <div className="p-4 border-t border-tuojie-border bg-tuojie-surface">
          <div className="flex items-center gap-2 bg-tuojie-card rounded-full px-4 py-2 border border-tuojie-border focus-within:border-tuojie-teal/50 transition-all">
            <button className="p-1 text-foreground/30 hover:text-foreground/50"><svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" /></svg></button>
            <input type="text" value={inputValue} onChange={e => setInputValue(e.target.value)} placeholder="Type your message..." className="flex-1 bg-transparent border-none outline-none text-sm py-2 text-foreground placeholder:text-foreground/40" />
            <button className="w-9 h-9 rounded-full bg-tuojie-teal text-background flex items-center justify-center hover:bg-tuojie-teal-dark transition-colors shrink-0">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4"><path d="M3.478 2.404a.75.75 0 00-.926.941l2.432 7.905H13.5a.75.75 0 010 1.5H4.984l-2.432 7.905a.75.75 0 00.926.94 60.519 60.519 0 0018.445-8.986.75.75 0 000-1.218A60.517 60.517 0 003.478 2.404z" /></svg>
            </button>
          </div>
        </div>
      </main>
      <BottomNav />
    </div>
  );
}
