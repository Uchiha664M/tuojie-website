"use client";
import Link from "next/link";
import { useState } from "react";
import { useAuth } from "./AuthProvider";
import { signOut } from "@/lib/auth";
import TuojieLogo from "./TuojieLogo";
import { useLanguage } from "./LanguageProvider";

export default function NavBar() {
  const [query, setQuery] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const { user, setShowAuthModal } = useAuth();
  const { lang, setLang, t } = useLanguage();

  const handleSignOut = async () => {
    await signOut();
    setMenuOpen(false);
  };

  const initials = user?.name
    ? user.name.split(" ").map(n => n[0]).join("").toUpperCase().slice(0, 2)
    : user?.email?.[0]?.toUpperCase() || "?";

  return (
    <header className="sticky top-0 z-50 bg-tuojie-surface/95 backdrop-blur-lg border-b border-tuojie-border">
      <div className="max-w-7xl mx-auto px-4 md:px-8 h-16 flex items-center gap-4">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 shrink-0 mr-2">
          <TuojieLogo size={32} className="animate-float" />
          <span className="font-heading font-bold text-lg tracking-tight hidden sm:block text-foreground">Tuojie</span>
        </Link>

        {/* Search bar */}
        <div className="flex flex-1 items-center max-w-xl bg-background rounded-full border border-tuojie-border focus-within:border-tuojie-teal/50 focus-within:ring-1 focus-within:ring-tuojie-teal/30 transition-all overflow-hidden hidden md:flex">
          <span className="pl-4 text-foreground/40">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </span>
          <input
            type="text"
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder={t("Job title, skill, or company...", "输入职位、技能或公司名称...")}
            className="flex-1 bg-transparent border-none outline-none text-sm py-2.5 px-3 text-foreground placeholder:text-foreground/40"
          />
          <select className="border-l border-tuojie-border bg-transparent text-sm text-foreground/60 px-3 py-2.5 outline-none hidden sm:block" defaultValue="">
            <option value="">{t("🇺🇬 Uganda", "🇺🇬 乌干达")}</option>
            <option>{t("🇰🇪 Kenya", "🇰🇪 肯尼亚")}</option>
            <option>{t("🇹🇿 Tanzania", "🇹🇿 坦桑尼亚")}</option>
            <option>{t("🌍 International", "🌍 国际地区")}</option>
          </select>
          <button
            type="button"
            className="bg-tuojie-teal text-background text-sm font-semibold px-5 py-2.5 hover:bg-tuojie-teal-dark transition-colors"
          >
            {t("Search", "搜索")}
          </button>
        </div>

        {/* Nav links */}
        <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-foreground/60 shrink-0 ml-4">
          <Link href="/jobs" className="hover:text-tuojie-teal transition-colors">{t("Browse Jobs", "寻找工作")}</Link>
          <Link href="/companies" className="hover:text-tuojie-teal transition-colors">{t("Companies", "合作企业")}</Link>
          <Link href="/employer" className="hover:text-tuojie-teal transition-colors">{t("For Employers", "我是企业")}</Link>
        </nav>

        {/* Right side */}
        <div className="flex items-center gap-1 sm:gap-2 shrink-0 ml-auto">
          {/* Language Toggle */}
          <button 
            onClick={() => setLang(lang === 'en' ? 'zh' : 'en')}
            className="flex items-center gap-1.5 text-sm font-semibold text-foreground/60 hover:text-tuojie-teal transition-colors px-3 py-2 border border-transparent hover:border-tuojie-border rounded-full"
          >
            <span>🌐</span> {lang === 'en' ? '中文' : 'EN'}
          </button>

          {user ? (
            <>
              {/* Notification bell */}
              <button className="relative p-2 rounded-full hover:bg-background transition-colors hidden sm:block">
                <svg className="w-5 h-5 text-foreground/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                </svg>
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
              </button>

              {/* Profile Avatar with Dropdown */}
              <div className="relative">
                <button
                  onClick={() => setMenuOpen(!menuOpen)}
                  className="w-9 h-9 rounded-full bg-gradient-to-br from-tuojie-teal to-tuojie-blue flex items-center justify-center text-white text-sm font-bold shadow-md hover:ring-2 hover:ring-tuojie-teal/30 transition-all"
                >
                  {initials}
                </button>
                {menuOpen && (
                  <div className="absolute right-0 mt-2 w-56 bg-tuojie-card rounded-xl shadow-xl border border-tuojie-border py-2 z-50 page-enter">
                    <div className="px-4 py-2.5 border-b border-tuojie-border">
                      <p className="text-sm font-semibold text-foreground">{user.name || "User"}</p>
                      <p className="text-xs text-foreground/50 truncate">{user.email}</p>
                    </div>
                    <Link href="/profile" className="block px-4 py-2.5 text-sm text-foreground/70 hover:bg-tuojie-surface transition-colors" onClick={() => setMenuOpen(false)}>
                      {t("👤 My Profile", "👤 我的主页")}
                    </Link>
                    <Link href="/employer" className="block px-4 py-2.5 text-sm text-foreground/70 hover:bg-tuojie-surface transition-colors" onClick={() => setMenuOpen(false)}>
                      {t("🏢 Switch to Employer", "🏢 切换为企业")}
                    </Link>
                    <Link href="/chat" className="block px-4 py-2.5 text-sm text-foreground/70 hover:bg-tuojie-surface transition-colors" onClick={() => setMenuOpen(false)}>
                      {t("💬 Messages", "💬 消息中心")}
                    </Link>
                    <div className="border-t border-tuojie-border my-1" />
                    <button onClick={handleSignOut} className="w-full text-left px-4 py-2.5 text-sm text-red-500 hover:bg-red-50 transition-colors">
                      {t("🚪 Log Out", "🚪 退出登录")}
                    </button>
                  </div>
                )}
              </div>
            </>
          ) : (
            <div className="flex items-center gap-2">
              <button
                onClick={() => setShowAuthModal(true)}
                className="text-sm font-semibold text-foreground/60 hover:text-tuojie-teal transition-colors px-3 py-2 hidden sm:block"
              >
                {t("Sign In", "登录")}
              </button>
              <button
                onClick={() => setShowAuthModal(true)}
                className="bg-tuojie-teal text-white text-sm font-bold px-4 md:px-5 py-2 rounded-badge shadow-md hover:shadow-lg transition-all"
              >
                {t("Get Started", "快速开始")}
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
