"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import NavBar from "@/components/NavBar";
import BottomNav from "@/components/BottomNav";
import FOMOTicker from "@/components/FOMOTicker";
import JobCard from "@/components/JobCard";
import { JOBS, COMPANIES } from "@/lib/data";
import TuojieLogo from "@/components/TuojieLogo";
import { useLanguage } from "@/components/LanguageProvider";

export default function Home() {
  const router = useRouter();
  const { t } = useLanguage();

  return (
    <div className="flex flex-col min-h-screen bg-background overflow-x-hidden">
      <NavBar />

      <main className="flex-1 flex flex-col items-center pb-safe">

        {/* ─── Hero: The East African Bridge ─── */}
        <section className="w-full relative z-10 pt-32 pb-24 px-6 overflow-hidden">
          {/* Background Elements modified for light mode */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-tuojie-blue/10 via-background to-background" />
          <div className="absolute top-20 right-0 w-[800px] h-[800px] bg-tuojie-blue/5 rounded-full blur-[120px] pointer-events-none" />
          <div className="absolute bottom-0 left-[-200px] w-[600px] h-[600px] bg-tuojie-teal/5 rounded-full blur-[100px] pointer-events-none" />
          
          <div className="max-w-5xl mx-auto relative z-10 text-center">
            <div className="animate-fade-up opacity-0 delay-100 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-tuojie-blue/5 border border-tuojie-teal/30 text-xs font-bold text-tuojie-teal tracking-widest uppercase mb-8">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-tuojie-teal opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-tuojie-teal" />
              </span>
              {t("Strategic Investment Opportunity", "战略投资机遇")}
            </div>
            
            <h1 className="animate-fade-up opacity-0 delay-200 text-5xl md:text-7xl font-extrabold leading-[1.1] mb-6 text-foreground tracking-tight">
              {t("TUOJIE", "拓界现象")} <br/> <span className="text-tuojie-blue">{t("The East African Bridge.", "东非商业之桥。")}</span>
            </h1>
            
            <p className="animate-fade-up opacity-0 delay-300 text-foreground/70 text-lg md:text-xl font-medium mb-10 max-w-3xl mx-auto leading-relaxed">
              {t("The Zero-Friction Operational Ecosystem for Asian Enterprise in Uganda & The EAC.", "为在乌干达及东非共同体的亚洲企业打造的零摩擦运营生态系统。")} 
              <br className="hidden md:block" />
              <strong className="text-foreground font-semibold">
                {t("Your walled garden. We handle the friction. You handle the growth.", "您的专属护城河。我们解决一切阻力，您只管专注增长。")}
              </strong>
            </p>

            {/* Dual CTA */}
            <div className="animate-fade-up opacity-0 delay-500 flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link href="/employer" className="w-full sm:w-auto bg-tuojie-teal text-white px-8 py-4 rounded-badge text-sm font-bold shadow-lg hover:shadow-xl hover:bg-tuojie-teal-dark transition-all flex items-center justify-center gap-2">
                {t("Secure Your Entry", "保障您的入驻")}
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>
              </Link>
              <Link href="/jobs" className="w-full sm:w-auto bg-tuojie-card border border-tuojie-border text-foreground px-8 py-4 rounded-badge text-sm font-bold hover:border-foreground/30 hover:bg-tuojie-surface transition-all flex items-center justify-center gap-2">
                {t("Access The Tuojie App", "访问拓界应用客户端")}
              </Link>
            </div>
          </div>
        </section>

        {/* ─── Market Reality ─── */}
        <section className="w-full relative bg-tuojie-surface border-y border-tuojie-border py-24 px-6 overflow-hidden">
          <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-16 items-center">
            <div className="col-span-12 lg:col-span-5 relative z-10">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-rose-500/10 border border-rose-500/20 text-xs font-bold text-rose-500 tracking-wide uppercase mb-6">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/></svg>
                {t("Market Reality", "市场现状")}
              </div>
              <h2 className="text-3xl md:text-5xl font-extrabold text-foreground mb-6 leading-tight">
                {t("The $300B Market", "3000亿美元市场")} <br/> {t("& The Bottleneck", "与落地瓶颈")}
              </h2>
              <div className="bg-tuojie-blue text-white rounded-2xl p-6 shadow-lg relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-bl-full pointer-events-none" />
                <h3 className="font-bold text-xl mb-3">{t("East Africa is the next frontier —", "东非是下一个暴利前沿 ——")}</h3>
                <p className="text-white/90 text-sm leading-relaxed mb-6">
                  {t("but the friction of entry destroys ROI timelines before capital ever touches the ground.", "但在资本落地之前，由于入驻的重重阻碍，投资回报的时间线往往被极大地消耗。")}
                </p>
                <div className="w-full h-px bg-white/30 mb-6" />
                <p className="text-sm font-medium">
                  <strong className="text-white font-bold">{t("Capital is not the problem.", "资本从来不是问题。")}</strong> {t("Ground-level operational friction is.", "问题在于基层落地的运营摩擦。")}
                </p>
              </div>
            </div>

            <div className="col-span-12 lg:col-span-7 grid sm:grid-cols-2 gap-4">
              {[
                { i: "🏛️", t: t("Bureaucratic Delays", "官僚手续与延误"), d: t("Company setup and immigration processes are slow, opaque, and relationship-dependent.", "企业设立及移民签证流程缓慢、不透明且极度依赖人际关系。") },
                { i: "⛓️", t: t("Supply Chain Fragmentation", "供应链碎片化"), d: t("Unreliable local labor, fractured logistics networks, and no single point of accountability.", "本地劳动力不稳定，物流网络断层，并且缺乏端到端的单一责任方。") },
                { i: "🗣️", t: t("Language Barriers", "语言与文化壁垒"), d: t("Severe lack of localized tech infrastructure and Chinese-language operational support.", "严重缺乏适配本地的技术基础设施以提供深度的中文运营支持。") },
                { i: "🔒", t: t("Asset Vulnerability", "实体资产脆弱性"), d: t("High risk of fraud in real estate acquisition and unvetted procurement channels.", "房地产项目或本地采购渠道缺乏事前尽职调查，防范欺诈的门槛极高。") },
              ].map((b, i) => (
                <div key={i} className="bg-tuojie-card border border-tuojie-border rounded-xl p-6 shadow-sm hover:shadow-md transition-all group hover:border-tuojie-teal/40">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-2xl bg-tuojie-surface p-2 rounded-lg group-hover:bg-tuojie-teal/10 transition-colors">{b.i}</span>
                    <h4 className="font-bold text-foreground">{b.t}</h4>
                  </div>
                  <p className="text-foreground/70 text-sm leading-relaxed">{b.d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── The 3 Pillars ─── */}
        <section className="w-full relative py-24 px-6 bg-tuojie-card">
          <div className="max-w-7xl mx-auto relative z-10">
            <div className="text-center mb-16">
              <div className="inline-block px-3 py-1.5 rounded-md bg-tuojie-teal/10 border border-tuojie-teal/20 text-xs font-bold text-tuojie-teal tracking-wide uppercase mb-4">
                {t("The Solution", "解决方案")}
              </div>
              <h2 className="text-3xl md:text-5xl font-extrabold text-foreground mb-6">
                {t("A Turnkey Ecosystem", "一站式交钥匙生态系统")}
              </h2>
              <p className="text-foreground/70 text-lg max-w-2xl mx-auto mb-8">
                {t("Tuojie is not just a service. It is a walled garden. We handle the friction so you can focus entirely on growth.", "拓界不仅提供服务，更构建了一座坚固的商业护城河。我们为您排清摩擦，让您全神贯注于业绩增长。")}
              </p>
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
              {[
                { 
                  tag: t("PILLAR 1", "第一支柱"),
                  title: t("Tuojie Gateway", "拓界通道"),
                  subtitle: t("Landing & Legal", "落地护航与法务"),
                  desc: t("Securing the client from the moment they decide to travel.", "从客户作出出海决策的那一刻起，我们就开始全面保障。"),
                  features: [
                    t("Rapid Visa & Immigration", "快速签证与入驻协助"), 
                    t("Business Registration", "全包式企业注册"), 
                    t("Real Estate Acquisition", "可靠的房地产购置"), 
                    t("Premium Concierge", "高端商务礼宾服务")
                  ],
                  edge: t("Deep, pre-established local networks keep internal overhead near zero.", "深耕本地的独家政商法务网络，将您的内部合规对接开销降至接近于零。")
                },
                { 
                  tag: t("PILLAR 2", "第二支柱"),
                  title: t("Tuojie Operations", "拓界运营"),
                  subtitle: t("Mobility & Labor", "出行与本地劳务"),
                  desc: t("The physical engine moving people and cargo with absolute reliability.", "真正以绝对可靠性驱动当地人员和各类物资流动的物理引擎。"),
                  features: [
                    t("The Tuojie App (Vetted Staff)", "拓界App (严选雇员)"), 
                    t("Fleet & Procurement", "自营车队与集中采购"), 
                    t("Heavy Freight Tracking", "重型货运实时追踪"), 
                    t("Executive Security", "高管安保与护卫")
                  ],
                  edge: t("We own the technology and the network — not the depreciating assets.", "我们掌控的是核心调度技术与网络壁垒，而非不断贬值的重资产。")
                },
                { 
                  tag: t("PILLAR 3", "第三支柱"),
                  title: t("Tuojie Enterprise", "拓界企业平台"),
                  subtitle: t("Tech & Protection", "前沿技术与风控"),
                  desc: t("Shielding risk and scaling the business seamlessly.", "无缝隔离潜在风险，为您的业务指数级扩展提供底层保障。"),
                  features: [
                    t("Insurance Brokerage", "定制化专属商业保险"), 
                    t("Premium Digital Builds", "高端数字化基建"), 
                    t("AI-Powered Language", "AI驱动语言与审批"), 
                    t("Local Procurement", "透明可追溯在地采购")
                  ],
                  edge: t("Creating a seamless operational shell that protects investments.", "为您量身打造一个无缝的运营外壳，全方位守护您的跨境投资。")
                }
              ].map((p, i) => (
                <div key={i} className={`flex flex-col bg-background border border-tuojie-border shadow-sm rounded-2xl p-8 hover:-translate-y-1 relative overflow-hidden group hover:border-tuojie-blue/50 transition-all ${i === 1 ? 'shadow-md border-tuojie-teal/30' : ''}`}>
                  {i === 1 && <div className="absolute top-0 inset-x-0 h-1.5 bg-tuojie-teal" />}
                  <span className="text-[10px] font-bold tracking-widest text-tuojie-teal mb-3">{p.tag}</span>
                  <h3 className="text-2xl font-bold text-foreground mb-1">{p.title}</h3>
                  <p className="text-sm font-semibold text-tuojie-blue mb-4">{p.subtitle}</p>
                  <p className="text-sm text-foreground/70 mb-8 leading-relaxed flex-1">{p.desc}</p>
                  
                  <ul className="space-y-3 mb-8">
                    {p.features.map(f => (
                      <li key={f} className="flex items-start gap-2 text-sm text-foreground/80">
                        <svg className="w-4 h-4 mt-0.5 text-tuojie-teal shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                        {f}
                      </li>
                    ))}
                  </ul>

                  <div className="bg-tuojie-surface rounded-lg p-4 border border-tuojie-border group-hover:bg-tuojie-teal/5 transition-colors">
                    <p className="text-[11px] font-bold text-tuojie-blue uppercase mb-1">{t("Operational Edge", "差异化护城河")}</p>
                    <p className="text-xs text-foreground/70 leading-relaxed font-medium">{p.edge}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── Tuojie App Section (Pillar 2 Deep Dive) ─── */}
        <section className="w-full relative bg-tuojie-surface border-y border-tuojie-border py-24 px-6 overflow-hidden">
          <div className="max-w-7xl mx-auto relative z-10">
            
            <div className="flex flex-col md:flex-row gap-12 items-end justify-between mb-16">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-tuojie-teal/10 border border-tuojie-teal/30 rounded-full mb-6">
                  <span className="w-2 h-2 rounded-full bg-tuojie-teal animate-pulse" />
                  <span className="text-[10px] font-bold text-tuojie-teal uppercase tracking-widest">{t("Pillar 2 Deep Dive", "核心支柱 深度剖析")}</span>
                </div>
                <h2 className="text-4xl md:text-5xl font-extrabold text-foreground mb-6">{t("The Tuojie App Engine", "拓界 App 调度引擎")}</h2>
                <p className="text-foreground/70 text-lg leading-relaxed">
                  {t("The digital dispatch system powering our Mobility & Labor network. On-demand, strictly vetted local staff paired directly with Asian enterprises. View the live ecosystem below.", "这是驱动我们全境出行业务与劳务网络的核心数字化调度系统。经严格资质审查的当地员工按需派遣，直接无缝对接亚洲企业。在下方即可纵览我们实时的数字生态。")}
                </p>
              </div>
              <Link href="/jobs" className="shrink-0 bg-background border border-tuojie-border hover:border-tuojie-blue/30 text-foreground px-6 py-3 rounded-badge text-sm font-semibold shadow-sm transition-all flex items-center gap-2">
                {t("Open Web App", "访问网页版")}
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/></svg>
              </Link>
            </div>

            <div className="bg-background border border-tuojie-border rounded-3xl p-6 md:p-10 shadow-lg">
              <div className="opacity-90">
                <FOMOTicker />
              </div>
              
              <div className="border-t border-tuojie-border mt-10 pt-10 grid lg:grid-cols-2 gap-12">
                {/* Left: Live Feed */}
                <div>
                  <div className="flex justify-between items-center mb-6">
                    <h3 className="text-xl font-bold text-foreground flex items-center gap-2">
                      <svg className="w-5 h-5 text-tuojie-teal" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>
                      {t("Live Dispatch Requests", "企业直发即时需求")}
                    </h3>
                    <Link href="/jobs" className="text-xs font-semibold text-tuojie-teal hover:underline">{t("View 12,000+ total", "查看全部 12,000+ 岗位")}</Link>
                  </div>
                  <div className="flex flex-col gap-4">
                    {JOBS.slice(0, 3).map(job => (
                      <JobCard key={job.id} job={job} mode="compact" />
                    ))}
                  </div>
                </div>

                {/* Right: Ecosystem Overview & Talent CTA */}
                <div className="flex flex-col justify-between">
                  <div>
                    <h3 className="text-xl font-bold text-foreground mb-6 flex items-center gap-2">
                      <svg className="w-5 h-5 text-tuojie-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/></svg>
                      {t("Vetted Enterprise Partners", "已入驻认证企业")}
                    </h3>
                    <div className="grid grid-cols-2 gap-4 mb-8">
                      {COMPANIES.slice(0, 4).map(co => (
                        <div key={co.slug} className="bg-tuojie-surface border border-tuojie-border rounded-xl p-4 flex items-center gap-3">
                          <div className="w-10 h-10 rounded-lg bg-tuojie-teal/10 text-tuojie-teal flex items-center justify-center font-bold text-lg">{co.name[0]}</div>
                          <div className="min-w-0">
                            <p className="font-bold text-foreground text-sm truncate">{co.name}</p>
                            <p className="text-[10px] text-foreground/60 truncate">{co.industry}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  {/* Embedded profile CTA for users */}
                  <div className="bg-gradient-to-br from-tuojie-blue to-tuojie-blue-dark border border-tuojie-blue/20 rounded-2xl p-6 relative overflow-hidden group shadow-lg">
                    <div className="absolute -right-10 -top-10 w-32 h-32 bg-white/10 blur-3xl rounded-full pointer-events-none" />
                    <h4 className="font-bold text-white text-lg mb-2 relative z-10">{t("Local Talent Wanted", "诚邀本地专业人才")}</h4>
                    <p className="text-white/80 text-sm mb-6 relative z-10 leading-relaxed font-medium">
                      {t("Join our vetted network. Establish your profile and get dispatched directly to premium enterprise partners.", "立即注册加入我们的认证网络，建立您的电子档案，即可优先被派遣至顶尖的亚洲企业合作伙伴工作流。")}
                    </p>
                    <Link href="/profile" className="inline-block bg-white text-tuojie-blue font-bold px-6 py-2.5 rounded-badge text-sm hover:bg-tuojie-surface transition-all shadow-md relative z-10">
                      {t("Create Digital Profile", "创建并激活您的数字档案")}
                    </Link>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* ─── Final CTA ─── */}
        <section className="w-full relative py-32 px-6 overflow-hidden bg-tuojie-blue font-sans">
          <div className="absolute inset-0 bg-[url('/noise.png')] opacity-[0.03] pointer-events-none" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-tuojie-teal/20 blur-[150px] rounded-full pointer-events-none" />
          
          <div className="max-w-3xl mx-auto text-center relative z-10">
            <h2 className="text-4xl md:text-6xl font-extrabold text-white mb-6">
              {t("Enter The Market.", "顺利落地市场。")}<br className="hidden sm:block"/>{t("Zero Friction.", "实现零阻力运行。")}
            </h2>
            <p className="text-white/80 text-lg md:text-xl mb-12 font-medium">
              {t("Let Tuojie handle the ground-level operations. So you can focus strictly on ROI and expansion.", "让拓界承担最为复杂的地面及后台运营工作。您只需将目光坚定地锁定在项目的投资回报与市场扩张上。")}
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link href="/employer" className="bg-white text-tuojie-blue font-bold px-8 py-4 rounded-badge text-sm hover:bg-gray-50 shadow-lg transition-all flex items-center justify-center gap-2">
                {t("Partner with Tuojie", "与拓界正式签约合作")}
              </Link>
              <Link href="/jobs" className="bg-transparent border border-white/30 text-white font-bold px-8 py-4 rounded-badge text-sm hover:bg-white/10 transition-all flex items-center justify-center gap-2">
                {t("Access the Dispatch App", "访问劳务调度应用端")}
              </Link>
            </div>
          </div>
        </section>

      </main>

      {/* ─── Footer ─── */}
      <footer className="w-full bg-tuojie-surface border-t border-tuojie-border text-foreground py-16 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-5 gap-10 mb-12">
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-4 text-tuojie-blue">
              <TuojieLogo size={32} />
              <span className="font-heading font-extrabold text-lg">Tuojie</span>
            </div>
            <p className="text-foreground/60 text-sm leading-relaxed max-w-xs font-medium">
              {t("The Zero-Friction Operational Ecosystem for Asian Enterprise in Uganda & The EAC.", "为在乌干达及东非共同体的亚洲企业打造的零摩擦运营生态系统。")}
            </p>
            <div className="flex gap-3 mt-6">
              {["𝕏", "in", "◦"].map((icon, i) => (
                <span key={i} className="w-8 h-8 rounded-full bg-background border border-tuojie-border flex items-center justify-center text-xs hover:border-tuojie-blue hover:text-tuojie-blue transition-all cursor-pointer shadow-sm text-foreground/70">{icon}</span>
              ))}
            </div>
          </div>
          {[
            { title: t("Ecosystem", "全景生态系统"), links: [{t: t("Gateway (Legal)", "第一支柱通道 (法务与护航)"), h:"/employer"},{t: t("Operations (Labor)", "第二支柱运营 (数字劳务调度)"), h:"/jobs"},{t: t("Enterprise (Tech)", "第三支柱企业端 (技术保障)"), h:"/employer"}] },
            { title: t("The App", "核心应用平台"), links: [{t: t("Live Dispatch", "实时派单需求"), h:"/jobs"},{t: t("Talent Profile", "建设人才档案"), h:"/profile"},{t: t("Direct-Chat", "企业端对端直聘"), h:"/chat"}] },
            { title: t("Corporate", "企业资质及信息"), links: [{t: t("About Tuojie", "关于拓界"), h:"/about"},{t: t("Verified Partners", "官方认证合作伙伴"), h:"/companies"},{t: t("Support", "VIP支持中心"), h:"/chat"},{t: t("Terms & Privacy", "合规条款与隐私"), h:"/terms"}] },
          ].map(col => (
            <div key={col.title}>
              <h4 className="text-xs font-bold uppercase tracking-widest mb-4 text-tuojie-blue">{col.title}</h4>
              <ul className="space-y-3 text-foreground/70 text-sm font-medium">
                {col.links.map(l => <li key={l.t}><Link href={l.h} className="hover:text-tuojie-teal-dark transition-colors">{l.t}</Link></li>)}
              </ul>
            </div>
          ))}
        </div>
        <div className="max-w-7xl mx-auto pt-8 border-t border-tuojie-border flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-foreground/50 font-medium">
          <p>{t("© 2026 Tuojie · The East African Bridge. All rights reserved.", "© 2026 拓界 · 东非经济走廊的超级桥梁. 保留所有权利.")}</p>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-tuojie-green shadow-sm" />{t("Network Operational", "网络运行顺畅")}</span>
            <span>{t("Kampala, Uganda 🇺🇬", "坎帕拉，乌干达 🇺🇬")}</span>
          </div>
        </div>
      </footer>

      <BottomNav />
    </div>
  );
}
