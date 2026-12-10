import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { Link, Navigate, Route, Routes, useLocation, useNavigate, useParams } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight, BadgeCheck, Bell, BookOpen, ChevronRight, CircleDollarSign, Coins,
  GraduationCap, Home, Menu, PiggyBank, ShieldCheck,
  Sprout, Target, Trophy, WalletCards, Users, PieChart, ClipboardCheck, X, TrendingUp
  , Flame, CalendarDays, Settings, LogOut, Sparkles, Star, ChartNoAxesCombined,
  ChevronDown, Check, Lightbulb, HandCoins, LockKeyhole, Play, Heart, Zap
} from "lucide-react";
import { useAuth } from "./context/AuthContext";
import { api } from "./services/api";
import {
  Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, Pie, PieChart as RechartsPieChart,
  ResponsiveContainer, Tooltip, XAxis, YAxis
} from "recharts";

const colors = {
  green: "#153F35", primary: "#286653", leaf: "#B8D9C0",
  yellow: "#FFD45C", peach: "#F5B4B4", blue: "#C9E1FA",
  cream: "#F7F7F0", ink: "#193B32", muted: "#7B8982"
};

function Brand({ light = false }: { light?: boolean }) {
  return <Link to="/" className="flex items-center gap-2 font-bold text-xl" style={{ color: light ? "white" : colors.green }}>
    <span className="grid h-9 w-9 place-items-center rounded-xl" style={{ background: colors.leaf }}><Sprout size={22} /></span>
    POCKET-WISE
  </Link>;
}

function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled,setScrolled]=useState(false);
  const { user, logout } = useAuth();
  const location=useLocation();
  const dashboard = user?.role === "parent" ? "/parent/dashboard" : "/child/dashboard";
  useEffect(()=>{
    const update=()=>setScrolled(window.scrollY>16);
    update();
    window.addEventListener("scroll",update,{passive:true});
    return ()=>window.removeEventListener("scroll",update);
  },[]);
  useEffect(()=>setOpen(false),[location.pathname]);
  const links=[["Home","/"],["How It Works","/how-it-works"],["Features","/#features"],["Financial Academy","/#academy"],["For Parents","/#parent-experience"]];
  const linkClass="whitespace-nowrap text-[13px] font-semibold text-[#40564C] transition hover:text-[#286653]";
  return <header className={`sticky top-0 z-40 transition-all duration-300 ${scrolled?"border-b border-[#E7EBE4] bg-[#F7F7F0]/95 shadow-[0_6px_24px_rgba(21,63,53,.06)] backdrop-blur-xl":"border-b border-white/40 bg-[#F7F7F0]/80 backdrop-blur-md"}`}>
    <nav className="mx-auto flex max-w-[1380px] items-center justify-between gap-5 px-4 py-3 sm:px-7 lg:px-10">
      <Brand/>
      <div className="hidden items-center gap-6 xl:flex">
        {links.map(([label,to])=>label==="Home"||label==="How It Works"?<Link key={label} to={to} className={linkClass}>{label}</Link>:<a key={label} href={to} className={linkClass}>{label}</a>)}
      </div>
      <div className="hidden items-center gap-2 md:flex">
        {user?<><Link aria-label="Notifications" to="/notifications" className="grid h-10 w-10 place-items-center rounded-full text-[#286653] transition hover:bg-[#E7F0E5]"><Bell size={18}/></Link><Link to={dashboard} className="rounded-full bg-[#153F35] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#286653]">Open dashboard</Link><button onClick={logout} className="px-2 py-2 text-sm font-bold text-[#6D7D74]">Sign out</button></>:<><Link to="/login" className="rounded-full px-4 py-2.5 text-sm font-bold text-[#153F35] transition hover:bg-white/70">Log in</Link><Link to="/register" className="rounded-full bg-[#153F35] px-5 py-2.5 text-sm font-bold text-white shadow-[0_4px_12px_rgba(21,63,53,.16)] transition hover:-translate-y-0.5 hover:bg-[#286653]">Get started</Link></>}
      </div>
      <button aria-label={open?"Close menu":"Open menu"} aria-expanded={open} onClick={()=>setOpen(!open)} className="grid h-10 w-10 place-items-center rounded-xl border border-[#DDE5DC] bg-white/80 text-[#153F35] md:hidden"><span className="sr-only">{open?"Close menu":"Open menu"}</span>{open?<X size={20}/>:<Menu size={20}/>}</button>
    </nav>
    <AnimatePresence>
      {open&&<motion.div initial={{height:0,opacity:0}} animate={{height:"auto",opacity:1}} exit={{height:0,opacity:0}} className="overflow-hidden border-t border-[#E7EBE4] bg-[#F7F7F0] md:hidden">
        <div className="mx-auto flex max-w-7xl flex-col gap-1 px-5 py-4">
          {links.map(([label,to])=>label==="Home"||label==="How It Works"?<Link key={label} onClick={()=>setOpen(false)} to={to} className="rounded-xl px-3 py-3 text-sm font-semibold text-[#40564C] hover:bg-white">{label}</Link>:<a key={label} onClick={()=>setOpen(false)} href={to} className="rounded-xl px-3 py-3 text-sm font-semibold text-[#40564C] hover:bg-white">{label}</a>)}
          <div className="mt-2 grid grid-cols-2 gap-2 border-t border-[#E2E8E1] pt-3">{user?<><Link onClick={()=>setOpen(false)} to={dashboard} className="rounded-xl bg-[#153F35] px-4 py-3 text-center text-sm font-bold text-white">Dashboard</Link><button onClick={logout} className="rounded-xl border border-[#DDE5DC] bg-white px-4 py-3 text-sm font-bold text-[#153F35]">Sign out</button></>:<><Link onClick={()=>setOpen(false)} to="/login" className="rounded-xl border border-[#DDE5DC] bg-white px-4 py-3 text-center text-sm font-bold text-[#153F35]">Log in</Link><Link onClick={()=>setOpen(false)} to="/register" className="rounded-xl bg-[#153F35] px-4 py-3 text-center text-sm font-bold text-white">Get started</Link></>}</div>
        </div>
      </motion.div>}
    </AnimatePresence>
  </header>;
}

function Footer() {
  return <footer className="bg-[#153F35] text-white">
    <div className="mx-auto grid max-w-[1380px] gap-10 px-5 py-14 sm:px-7 md:grid-cols-[1.4fr_repeat(3,1fr)] lg:px-10 lg:py-16">
      <div><Brand light/><p className="mt-5 max-w-sm text-sm leading-7 text-[#D3E1D8]">A family-first way to help children build thoughtful money habits through learning, practice, and play.</p><p className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/15 px-3 py-1.5 text-[11px] font-semibold text-[#DFE9E1]"><ShieldCheck size={14}/> Virtual learning. Parent guided.</p></div>
      <FooterLinks title="Explore" links={[["How it works","/how-it-works"],["Features","/#features"],["Virtual investing","/#investing"]]} />
      <FooterLinks title="For families" links={[["Parent experience","/#parent-experience"],["Learning experience","/#child-experience"],["Financial Academy","/#academy"]]} />
      <FooterLinks title="Information" links={[["About POCKET-WISE","/about"],["Privacy Policy","/privacy"],["Terms and Conditions","/terms"]]} />
    </div>
    <div className="border-t border-white/10 px-5 py-5 text-center text-xs text-[#C6D7CC]">© {new Date().getFullYear()} POCKET-WISE. All balances and investing features are virtual simulations.</div>
  </footer>;
}
function FooterLinks({ title, links }: { title: string; links: string[][] }) {
  return <div><h3 className="font-bold">{title}</h3><div className="mt-4 flex flex-col gap-3 text-sm text-[#D9E7DF]">{links.map(([l,t]) => t.includes("#")?<a key={l} href={t}>{l}</a>:<Link key={l} to={t}>{l}</Link>)}</div></div>;
}

function PublicLayout({ children }: { children: ReactNode }) { return <><Navbar/><main>{children}</main><Footer/></>; }

function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`rounded-3xl border border-[#E7E9E1] bg-white shadow-[0_12px_35px_rgba(23,76,60,0.07)] ${className}`}>{children}</div>;
}

function PageHero({ eyebrow, title, text }: { eyebrow: string; title: string; text: string }) {
  return <section className="bg-[#FAF8F1] px-5 py-16 text-center lg:px-8"><div className="mx-auto max-w-3xl"><p className="text-sm font-bold uppercase tracking-[0.18em] text-[#3B8B68]">{eyebrow}</p><h1 className="mt-3 text-4xl font-bold tracking-tight text-[#174C3C] md:text-6xl">{title}</h1><p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-[#75847B]">{text}</p></div></section>;
}

function Reveal({children,className="",delay=0}:{children:ReactNode;className?:string;delay?:number}) {
  const reduceMotion=useReducedMotion();
  return <motion.div initial={reduceMotion?false:{opacity:0,y:18}} whileInView={reduceMotion?undefined:{opacity:1,y:0}} viewport={{once:true,amount:.12}} transition={{duration:reduceMotion?0:.55,delay:reduceMotion?0:delay,ease:[.22,1,.36,1]}} className={className}>{children}</motion.div>;
}

function SectionHeading({eyebrow,title,description,light=false}:{eyebrow:string;title:string;description:string;light?:boolean}) {
  return <div className="mx-auto max-w-3xl text-center">
    <p className={`text-xs font-bold uppercase tracking-[.2em] ${light?"text-[#B8D9C0]":"text-[#286653]"}`}>{eyebrow}</p>
    <h2 className={`mt-3 text-3xl font-bold leading-tight tracking-[-.035em] sm:text-4xl lg:text-[46px] ${light?"text-white":"text-[#153F35]"}`}>{title}</h2>
    <p className={`mx-auto mt-4 max-w-2xl text-sm leading-7 sm:text-base ${light?"text-white/70":"text-[#6E7D74]"}`}>{description}</p>
  </div>;
}

function HeroArtwork() {
  const reduceMotion=useReducedMotion();
  return <div className="relative mx-auto aspect-[1.08/1] w-full max-w-[650px]">
    <motion.div animate={reduceMotion?undefined:{y:[0,-8,0]}} transition={{duration:5,ease:"easeInOut",repeat:Infinity}} className="absolute inset-[5%_4%_4%_3%] overflow-hidden rounded-[36%_40%_34%_38%] bg-[#E7F0E5]">
      <svg viewBox="0 0 640 540" role="img" aria-label="Illustration of a parent and child learning about saving together" className="h-full w-full">
        <circle cx="495" cy="104" r="76" fill="#FFF0BF"/>
        <circle cx="110" cy="125" r="46" fill="#C9E1FA"/>
        <path d="M66 415c48-72 105-75 161-39 49-85 127-108 195-73 62-65 129-46 180-4v241H66z" fill="#B8D9C0"/>
        <path d="M84 427c61-63 116-53 169-20 65-61 123-63 187-14 59-46 106-39 162 0v147H84z" fill="#D6E8D4"/>
        <path d="M183 209c0-47 34-82 79-82s79 35 79 82v24H183z" fill="#153F35"/>
        <circle cx="262" cy="211" r="56" fill="#D99D76"/>
        <path d="M208 210c8-36 35-61 72-61 28 0 47 15 58 38-17-10-29-12-47-10-26 4-49 14-83 33z" fill="#153F35"/>
        <path d="M190 322c18-40 44-56 77-56 38 0 64 18 82 56l21 139H168z" fill="#F5B4B4"/>
        <path d="M193 345l-51 64 39 25 58-67M339 346l40 56-34 25-44-56" fill="none" stroke="#D99D76" strokeWidth="20" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="430" cy="272" r="48" fill="#C98761"/>
        <path d="M385 259c8-37 34-59 70-56 25 1 43 15 53 38-20-10-37-12-56-6-23 7-43 18-67 24z" fill="#49352D"/>
        <path d="M372 345c14-38 34-54 66-54 32 0 55 18 70 54l17 110H355z" fill="#FFD45C"/>
        <path d="M379 360l-44 42 23 25 55-39M488 360l40 38-25 27-48-36" fill="none" stroke="#C98761" strokeWidth="17" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M236 379h194v19H236z" fill="#8C5D3C"/>
        <path d="M259 398h16v83h-16zM391 398h16v83h-16z" fill="#8C5D3C"/>
        <rect x="298" y="346" width="72" height="32" rx="8" fill="#fff" stroke="#153F35" strokeWidth="4"/>
        <circle cx="316" cy="362" r="8" fill="#F4C66A"/><path d="M335 356h24M335 366h18" stroke="#8A9B90" strokeWidth="4" strokeLinecap="round"/>
        <path d="M95 401c0-31 16-52 16-52s17 21 17 52a17 17 0 0 1-33 0zM105 377l-23-14M113 377l20-17" fill="none" stroke="#286653" strokeWidth="7" strokeLinecap="round"/>
        <path d="M549 421c0-27 14-45 14-45s15 18 15 45a15 15 0 0 1-29 0zM557 401l-20-12M564 401l18-15" fill="none" stroke="#286653" strokeWidth="6" strokeLinecap="round"/>
        <circle cx="119" cy="275" r="23" fill="#F4C66A" stroke="#153F35" strokeWidth="3"/><path d="M110 275h18M119 266v18" stroke="#153F35" strokeWidth="3" strokeLinecap="round"/>
        <circle cx="520" cy="200" r="20" fill="#F28C28" stroke="#153F35" strokeWidth="3"/><path d="M513 200h14M520 193v14" stroke="#153F35" strokeWidth="3" strokeLinecap="round"/>
        <path d="M461 124l5 13 14 1-11 9 4 14-12-8-12 8 4-14-11-9 14-1z" fill="#F28C28"/>
        <path d="M158 158l4 10 11 1-8 7 3 11-10-6-9 6 3-11-9-7 12-1z" fill="#F28C28"/>
      </svg>
    </motion.div>
    <motion.div animate={reduceMotion?undefined:{y:[0,-7,0],rotate:[0,1.5,0]}} transition={{duration:4.2,ease:"easeInOut",repeat:Infinity}} className="absolute left-0 top-[16%] rounded-2xl border border-[#E9ECE4] bg-white p-3.5 shadow-[0_12px_30px_rgba(21,63,53,.12)] sm:left-[-2%] sm:p-4">
      <div className="flex items-center gap-2.5"><span className="grid h-9 w-9 place-items-center rounded-xl bg-[#FFF0BF] text-[#9A5B12]"><Trophy size={18}/></span><div><p className="text-[10px] font-semibold text-[#7B8982]">Little wins</p><p className="text-xs font-bold text-[#193B32]">A new badge!</p></div></div>
    </motion.div>
    <motion.div animate={reduceMotion?undefined:{y:[0,8,0]}} transition={{duration:4.8,ease:"easeInOut",repeat:Infinity}} className="absolute bottom-[13%] right-[-1%] w-[170px] rounded-2xl border border-[#E9ECE4] bg-white p-3.5 shadow-[0_12px_30px_rgba(21,63,53,.12)] sm:w-[195px] sm:p-4">
      <div className="flex items-center justify-between"><div><p className="text-[10px] font-semibold text-[#7B8982]">Savings goal</p><p className="mt-0.5 text-xs font-bold text-[#193B32]">A dream in progress</p></div><PiggyBank size={20} className="text-[#286653]"/></div>
      <div className="mt-3 h-2 overflow-hidden rounded-full bg-[#E9F0E8]"><div className="h-full w-[62%] rounded-full bg-[#F4C66A]"/></div>
      <p className="mt-2 text-[9px] text-[#7B8982]">Every coin is a step closer</p>
    </motion.div>
    <motion.span animate={reduceMotion?undefined:{y:[0,-8,0],rotate:[0,8,0]}} transition={{duration:3.5,repeat:Infinity}} className="absolute right-[13%] top-[6%] grid h-11 w-11 place-items-center rounded-full border-2 border-[#153F35] bg-[#FFD45C] text-sm font-black text-[#153F35] shadow-[3px_3px_0_#153F35]">XP</motion.span>
  </div>;
}

function ChildProductPreview() {
  return <div className="relative mx-auto w-full max-w-[590px]">
    <div className="absolute -left-4 top-12 h-24 w-24 rounded-full bg-[#F5B4B4]/60 blur-[1px]"/>
    <div className="absolute -bottom-5 right-5 h-24 w-24 rounded-full bg-[#C9E1FA]"/>
    <div className="relative overflow-hidden rounded-[25px] border-2 border-[#202020] bg-white shadow-[8px_8px_0_#202020]">
      <div className="flex items-center justify-between border-b border-[#ECECE8] px-4 py-3"><div className="flex items-center gap-2"><span className="grid h-7 w-7 place-items-center rounded-lg bg-[#FFD45C]"><Sprout size={16}/></span><span className="text-[11px] font-black">POCKET-WISE</span></div><span className="rounded-full bg-[#FFF0BF] px-2.5 py-1 text-[9px] font-bold">CHILD PREVIEW</span></div>
      <div className="grid min-h-[295px] grid-cols-[96px_1fr] sm:grid-cols-[130px_1fr]">
        <div className="border-r border-[#ECECE8] bg-[#FBF9F1] p-3"><div className="flex items-center gap-2"><span className="grid h-7 w-7 place-items-center rounded-full bg-[#F5B4B4] text-xs">🙂</span><span className="hidden text-[9px] font-bold sm:block">My space</span></div><div className="mt-6 space-y-3">{["Dashboard","Learning","Wallet","Goals"].map((item,i)=><div key={item} className={`flex items-center gap-2 rounded-lg px-2 py-2 text-[9px] font-semibold ${i===0?"bg-[#FFD45C] text-[#202020]":"text-[#778079]"}`}><span className="h-2 w-2 rounded-full bg-current"/><span className="hidden sm:inline">{item}</span></div>)}</div><div className="mt-8 rounded-xl bg-[#C9E1FA] p-2 text-center text-lg">🌱</div></div>
        <div className="min-w-0 p-3 sm:p-5"><div className="flex items-start justify-between"><div><p className="text-[9px] text-[#7B8982]">YOUR LEARNING JOURNEY</p><p className="mt-1 text-sm font-black sm:text-lg">Nice work, explorer!</p></div><span className="grid h-8 w-8 place-items-center rounded-full bg-[#FFF0BF]"><Flame size={15}/></span></div>
          <div className="mt-4 grid grid-cols-3 gap-2"><div className="rounded-xl border border-[#202020] bg-[#FFF0BF] p-2"><p className="text-[8px] text-[#666]">XP</p><p className="text-xs font-black">Keep going</p></div><div className="rounded-xl border border-[#202020] bg-[#C9E1FA] p-2"><p className="text-[8px] text-[#666]">LEVEL</p><p className="text-xs font-black">Growing</p></div><div className="rounded-xl border border-[#202020] bg-[#F5B4B4] p-2"><p className="text-[8px] text-[#666]">STREAK</p><p className="text-xs font-black">On a roll</p></div></div>
          <div className="mt-3 rounded-xl border border-[#E9ECE4] p-3"><div className="flex justify-between"><div><p className="text-[9px] text-[#7B8982]">CONTINUE LEARNING</p><p className="mt-1 text-[11px] font-bold">Money Explorer</p></div><BookOpen size={16} className="text-[#286653]"/></div><div className="mt-3 h-2 rounded-full bg-[#EFF1EC]"><div className="h-full w-[58%] rounded-full bg-[#F28C28]"/></div></div>
          <div className="mt-3 grid grid-cols-2 gap-2"><div className="rounded-xl bg-[#E7F0E5] p-3"><div className="flex justify-between"><p className="text-[9px] font-bold">Savings goal</p><PiggyBank size={15}/></div><p className="mt-3 h-2 rounded-full bg-white"><span className="block h-2 w-2/3 rounded-full bg-[#286653]"/></p></div><div className="rounded-xl bg-[#FFF0BF] p-3"><div className="flex justify-between"><p className="text-[9px] font-bold">Today’s challenge</p><Zap size={14}/></div><p className="mt-3 text-[9px] text-[#675534]">Ready when you are</p></div></div>
          <p className="mt-3 text-center text-[8px] text-[#879087]">Illustrative product preview</p>
        </div>
      </div>
    </div>
  </div>;
}

function ParentProductPreview() {
  const reduceMotion=useReducedMotion();
  return <div className="relative mx-auto w-full max-w-[620px]">
    <div className="absolute -right-4 -top-5 h-24 w-24 rounded-full bg-[#F4C66A]/60"/>
    <div className="relative overflow-hidden rounded-[24px] border border-[#E3E9E1] bg-white shadow-[0_24px_70px_rgba(21,63,53,.13)]">
      <div className="flex items-center justify-between border-b border-[#EDF0EB] px-4 py-3"><div className="flex items-center gap-2"><span className="grid h-7 w-7 place-items-center rounded-lg bg-[#E7F0E5]"><Sprout size={15} className="text-[#286653]"/></span><span className="text-[10px] font-black tracking-wide text-[#153F35]">POCKET-WISE</span></div><span className="text-[9px] font-semibold text-[#7B8982]">Family workspace</span></div>
      <div className="grid grid-cols-[78px_1fr] sm:grid-cols-[112px_1fr]">
        <div className="space-y-3 border-r border-[#EDF0EB] bg-[#F8FAF7] p-3"><div className="h-7 rounded-lg bg-[#153F35]"/>{["Overview","Children","Chores","Insights"].map((item,i)=><div key={item} className={`rounded-md px-2 py-1.5 text-[8px] font-semibold ${i===0?"bg-[#E7F0E5] text-[#286653]":"text-[#7B8982]"}`}>{item}</div>)}</div>
        <div className="min-w-0 p-3 sm:p-5"><div className="flex items-end justify-between"><div><p className="text-[8px] font-bold uppercase tracking-wider text-[#7B8982]">Family overview</p><p className="mt-1 text-sm font-bold text-[#193B32] sm:text-base">A clearer view of their growth</p></div><span className="rounded-lg bg-[#153F35] px-2.5 py-1.5 text-[8px] font-bold text-white">Add child</span></div>
          <div className="mt-4 grid grid-cols-3 gap-2">{["Children","Virtual coins","Learning"].map((item,i)=><div key={item} className="rounded-lg border border-[#E9ECE7] p-2"><p className="text-[8px] text-[#7B8982]">{item}</p><p className={`mt-2 h-2 rounded-full ${i===1?"bg-[#F4C66A]":"bg-[#B8D9C0]"}`} style={{width:i===0?"50%":"66%"}}/></div>)}</div>
          <div className="mt-3 grid gap-2 sm:grid-cols-[1.2fr_.8fr]"><div className="rounded-xl border border-[#E9ECE7] p-3"><p className="text-[9px] font-bold text-[#193B32]">Family savings</p><svg viewBox="0 0 260 82" className="mt-2 h-20 w-full" aria-label="Decorative family savings chart preview"><path d="M5 68H255M5 45H255M5 22H255" stroke="#EEF1EC"/><path d="M8 62C37 56 48 60 72 43s43 11 65-5 32 3 50-13 34 1 61-16" fill="none" stroke="#286653" strokeWidth="3" strokeLinecap="round"/><path d="M8 62C37 56 48 60 72 43s43 11 65-5 32 3 50-13 34 1 61-16v63H8z" fill="#E7F0E5" opacity=".8"/></svg></div><div className="rounded-xl bg-[#F8FAF7] p-3"><p className="text-[9px] font-bold text-[#193B32]">Family activity</p><div className="mt-3 space-y-2">{[1,2,3].map(i=><div key={i} className="flex items-center gap-2"><span className={`h-5 w-5 rounded-full ${i===1?"bg-[#F5B4B4]":i===2?"bg-[#C9E1FA]":"bg-[#B8D9C0]"}`}/><span className="h-1.5 flex-1 rounded-full bg-[#E1E8E0]"/></div>)}</div></div></div>
          <p className="mt-3 text-center text-[8px] text-[#879087]">Illustrative product preview</p>
        </div>
      </div>
    </div>
    <motion.div animate={reduceMotion?undefined:{y:[0,-5,0]}} transition={{duration:4,repeat:Infinity}} className="absolute -bottom-5 -left-3 rounded-xl border border-[#E3E9E1] bg-white p-3 shadow-lg sm:-left-7"><div className="flex items-center gap-2"><span className="grid h-8 w-8 place-items-center rounded-lg bg-[#E7F0E5] text-[#286653]"><ShieldCheck size={16}/></span><div><p className="text-[8px] text-[#7B8982]">Family controls</p><p className="text-[10px] font-bold text-[#193B32]">Guided by parents</p></div></div></motion.div>
  </div>;
}

function FAQItem({question,answer}:{question:string;answer:string}) {
  const [open,setOpen]=useState(false);
  return <div className="border-b border-[#E5EAE4] last:border-0">
    <button aria-expanded={open} onClick={()=>setOpen(!open)} className="flex w-full items-center justify-between gap-5 py-5 text-left text-sm font-bold text-[#193B32] sm:text-base">{question}<ChevronDown size={18} className={`shrink-0 transition-transform ${open?"rotate-180":""}`}/></button>
    <AnimatePresence initial={false}>{open&&<motion.div initial={{height:0,opacity:0}} animate={{height:"auto",opacity:1}} exit={{height:0,opacity:0}} transition={{duration:.22}} className="overflow-hidden"><p className="max-w-3xl pb-5 text-sm leading-7 text-[#6E7D74]">{answer}</p></motion.div>}</AnimatePresence>
  </div>;
}

function Landing() {
  const journey=[
    {number:"01",title:"Learn",text:"Explore short, interactive lessons about money and everyday choices.",icon:BookOpen,bg:"#E7F0E5",tone:"#286653"},
    {number:"02",title:"Earn",text:"Complete parent-assigned chores and learning challenges for virtual coins.",icon:HandCoins,bg:"#FFF0BF",tone:"#A8641A"},
    {number:"03",title:"Save",text:"Create personal goals and discover how steady habits add up over time.",icon:PiggyBank,bg:"#F5B4B4",tone:"#9B4F54"},
    {number:"04",title:"Grow",text:"Practice investment ideas with a simulator—without risking real money.",icon:TrendingUp,bg:"#C9E1FA",tone:"#37648E"}
  ] as const;
  const topics=[
    {title:"Money basics",icon:CircleDollarSign,color:"#FFF0BF"},
    {title:"Saving smart",icon:PiggyBank,color:"#E7F0E5"},
    {title:"Needs vs. wants",icon:Heart,color:"#F5B4B4"},
    {title:"Budgeting",icon:ChartNoAxesCombined,color:"#C9E1FA"},
    {title:"Banking",icon:LockKeyhole,color:"#E7F0E5"},
    {title:"Smart spending",icon:WalletCards,color:"#FFF0BF"},
    {title:"Investing basics",icon:TrendingUp,color:"#C9E1FA"}
  ];
  const trustPoints:[typeof Users,string][]=[
    [Users,"Designed for ages 8–17"],[CircleDollarSign,"Virtual money only"],
    [ShieldCheck,"Parent-supervised"],[Lightbulb,"Learning through activities"]
  ];
  const childHighlights:[typeof Users,string][]=[
    [Sparkles,"XP & levels"],[Flame,"Daily streaks"],[Trophy,"Achievements"],
    [BookOpen,"Learning progress"],[Zap,"Daily challenges"],[WalletCards,"Wallet & goals"]
  ];
  const faq=[
    ["What is POCKET-WISE?","POCKET-WISE is a financial literacy platform where children learn through age-aware lessons, family activities, virtual rewards, savings goals, and an educational investment simulator."],
    ["What age groups can use it?","The learning experience is designed for children ages 8–17, with lessons organized into age-appropriate tracks. A parent or guardian creates and supervises child profiles."],
    ["Does the platform use real money?","No. Wallet balances, allowances, rewards, savings, and investments are virtual simulations and have no cash value. The platform does not move real money."],
    ["How does virtual allowance work?","A parent can create a virtual allowance schedule for a child. It represents a learning balance only; it is not a bank transfer or payment."],
    ["Can parents supervise their children?","Yes. Parent accounts manage family profiles, assign chores, review chore submissions, configure available controls, and view family learning and virtual activity."],
    ["How does simulated investing work?","Children can explore fictional educational assets and place simulated orders in a virtual portfolio. No brokerage is connected and no real securities are bought or sold."],
    ["What can children learn through the Financial Academy?","Topics include money basics, needs and wants, earning, saving, budgeting, banking concepts, spending, risk and return, diversification, and long-term planning."]
  ];
  return <PublicLayout>
    <section className="relative isolate overflow-hidden bg-[#F7F7F0]">
      <div aria-hidden="true" className="pointer-events-none absolute -left-44 top-16 h-[420px] w-[420px] rounded-full bg-[#E7F0E5]/75 blur-3xl"/>
      <div aria-hidden="true" className="pointer-events-none absolute -right-28 top-0 h-[370px] w-[370px] rounded-full bg-[#FFF0BF]/75 blur-3xl"/>
      <div className="relative mx-auto grid min-h-[650px] max-w-[1380px] items-center gap-7 px-5 pb-12 pt-9 sm:px-7 sm:pb-16 lg:grid-cols-[.95fr_1.05fr] lg:px-10 lg:py-14">
        <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:.65,ease:[.22,1,.36,1]}} className="relative z-10 max-w-[650px]">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#D8E5D7] bg-white/80 px-3.5 py-2 text-[11px] font-bold tracking-wide text-[#286653] shadow-sm sm:text-xs"><span className="h-2 w-2 rounded-full bg-[#F28C28]"/> For ages 8–17 · parent supervised</span>
          <h1 className="mt-6 text-[42px] font-bold leading-[1.04] tracking-[-.055em] text-[#153F35] sm:text-6xl lg:text-[68px]">Little steps today.<br/><span className="relative inline-block text-[#286653]">Smarter money<div aria-hidden="true" className="absolute -bottom-1 left-0 h-[7px] w-full rounded-full bg-[#FFD45C]"/></span><br/>decisions tomorrow.</h1>
          <p className="mt-6 max-w-[520px] text-base leading-7 text-[#65776D] sm:text-lg sm:leading-8">Making financial literacy fun for kids and meaningful for families.</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link to="/register" className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#153F35] px-6 text-sm font-bold text-white shadow-[0_9px_22px_rgba(21,63,53,.18)] transition hover:-translate-y-0.5 hover:bg-[#286653]">Start your journey <ArrowRight size={17} className="transition-transform group-hover:translate-x-1"/></Link>
            <a href="#how-it-works" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-[#D8E1D8] bg-white/85 px-6 text-sm font-bold text-[#153F35] transition hover:-translate-y-0.5 hover:border-[#286653]"><Play size={15} className="fill-current"/> Explore how it works</a>
          </div>
          <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-[11px] font-semibold text-[#718078]"><span className="inline-flex items-center gap-1.5"><LockKeyhole size={13} className="text-[#286653]"/> Parent guided</span><span className="inline-flex items-center gap-1.5"><CircleDollarSign size={14} className="text-[#D68A20]"/> Virtual coins only</span><span className="inline-flex items-center gap-1.5"><Sparkles size={13} className="text-[#286653]"/> Learn by doing</span></div>
        </motion.div>
        <motion.div initial={{opacity:0,scale:.96}} animate={{opacity:1,scale:1}} transition={{duration:.8,delay:.1}} className="relative mx-auto w-full max-w-[670px]"><HeroArtwork/></motion.div>
      </div>
      <div className="relative h-8 bg-[#F7F7F0]"><svg viewBox="0 0 1440 80" preserveAspectRatio="none" className="absolute bottom-0 h-9 w-full text-white"><path fill="currentColor" d="M0 36c190 41 290-18 480 1s292 42 480 7 318-33 480-3v39H0z"/></svg></div>
    </section>

    <section className="bg-white px-5 py-7 sm:px-7 lg:px-10">
      <div className="mx-auto grid max-w-[1240px] grid-cols-2 gap-4 md:grid-cols-4 md:gap-0">
        {trustPoints.map(([Icon,label],index)=><div key={label} className={`flex items-center gap-3 px-2 py-2 sm:px-5 ${index>0?"md:border-l md:border-[#E9EDE7]":""}`}><span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-[#E7F0E5] text-[#286653]"><Icon size={17}/></span><span className="text-[11px] font-semibold leading-4 text-[#496056] sm:text-xs">{label}</span></div>)}
      </div>
    </section>

    <section id="how-it-works" className="scroll-mt-24 bg-[#F7F7F0] px-5 py-16 sm:px-7 sm:py-20 lg:px-10 lg:py-24">
      <div className="mx-auto max-w-[1240px]">
        <Reveal><SectionHeading eyebrow="A simple journey" title="Four small steps. A whole lot of possibility." description="A friendly path from learning the basics to making thoughtful choices—one family moment at a time."/></Reveal>
        <div className="relative mt-11 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <div aria-hidden="true" className="absolute left-[13%] right-[13%] top-[41px] hidden border-t-2 border-dashed border-[#C7D6C8] xl:block"/>
          {journey.map(({number,title,text,icon:Icon,bg,tone},index)=><Reveal key={title} delay={index*.07} className="relative"><motion.article whileHover={{y:-5}} className="h-full rounded-[22px] border border-[#E6EBE4] bg-white p-5 shadow-[0_10px_28px_rgba(21,63,53,.045)] sm:p-6">
            <div className="relative z-10 flex items-center justify-between"><span className="grid h-12 w-12 place-items-center rounded-2xl border border-[#E5E9E3]" style={{background:bg,color:tone}}><Icon size={22}/></span><span className="text-xs font-bold tracking-[.15em] text-[#98A49B]">{number}</span></div>
            <h3 className="mt-5 text-xl font-bold capitalize text-[#153F35]">{title}</h3><p className="mt-2 text-sm leading-6 text-[#6E7D74]">{text}</p>
          </motion.article></Reveal>)}
        </div>
        <Reveal className="mt-8"><div id="features" className="scroll-mt-24 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 rounded-2xl border border-[#E4EAE2] bg-white/75 px-5 py-4 text-xs font-semibold text-[#53665B]">
          <span className="font-bold text-[#153F35]">A little bit of everything:</span><span>Lessons</span><span>Virtual wallet</span><span>Chores & rewards</span><span>Savings goals</span><span>Badges & streaks</span><span>Investment simulator</span>
        </div></Reveal>
      </div>
    </section>

    <section id="child-experience" className="scroll-mt-24 overflow-hidden bg-[#FFF9E8] px-5 py-16 sm:px-7 sm:py-20 lg:px-10 lg:py-24">
      <div className="mx-auto grid max-w-[1240px] items-center gap-12 lg:grid-cols-[1fr_1.05fr]">
        <Reveal><div><span className="inline-flex items-center gap-2 rounded-full bg-[#FFF0BF] px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-[#8F5A17]"><Sparkles size={14}/> The child experience</span>
          <h2 className="mt-5 max-w-xl text-3xl font-bold leading-tight tracking-[-.035em] text-[#153F35] sm:text-4xl">Learning that feels like an adventure.</h2><p className="mt-4 max-w-lg text-sm leading-7 text-[#66776E] sm:text-base">A bright, encouraging space helps children see progress, celebrate effort, and explore money ideas at their own pace.</p>
          <div className="mt-6 grid max-w-lg grid-cols-2 gap-x-4 gap-y-3">{childHighlights.map(([Icon,label])=><div key={label} className="flex items-center gap-2 text-xs font-semibold text-[#40564C]"><span className="grid h-7 w-7 place-items-center rounded-lg bg-white text-[#286653] shadow-sm"><Icon size={14}/></span>{label}</div>)}</div>
          <Link to="/login" className="group mt-8 inline-flex items-center gap-2 rounded-full bg-[#153F35] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#286653]">Explore the learning experience <ArrowRight size={16} className="transition-transform group-hover:translate-x-1"/></Link>
        </div></Reveal>
        <Reveal delay={.1}><ChildProductPreview/></Reveal>
      </div>
    </section>

    <section id="parent-experience" className="scroll-mt-24 bg-white px-5 py-16 sm:px-7 sm:py-20 lg:px-10 lg:py-24">
      <div className="mx-auto grid max-w-[1240px] items-center gap-14 lg:grid-cols-[1.02fr_.98fr]">
        <Reveal><ParentProductPreview/></Reveal>
        <Reveal delay={.08}><div><span className="inline-flex items-center gap-2 rounded-full bg-[#E7F0E5] px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-[#286653]"><ShieldCheck size={14}/> The parent experience</span>
          <h2 className="mt-5 max-w-xl text-3xl font-bold leading-tight tracking-[-.035em] text-[#153F35] sm:text-4xl">A little more visibility. A lot more peace of mind.</h2><p className="mt-4 max-w-lg text-sm leading-7 text-[#6E7D74] sm:text-base">Support the journey with family tools for child profiles, chore approvals, virtual allowance schedules, savings progress, and learning insights.</p>
          <div className="mt-6 flex flex-wrap gap-2">{["Family overview","Chore management","Virtual allowances","Savings progress","Parental controls","Learning analytics"].map((item,index)=><span key={item} className={`rounded-full px-3 py-2 text-[10px] font-semibold ${index%2?"bg-[#F7F7F0] text-[#53665B]":"bg-[#E7F0E5] text-[#286653]"}`}>{item}</span>)}</div>
          <Link to="/login" className="group mt-8 inline-flex items-center gap-2 rounded-full border border-[#CBD9CC] bg-[#F7F7F0] px-5 py-3 text-sm font-bold text-[#153F35] transition hover:border-[#286653] hover:bg-[#E7F0E5]">Discover the parent dashboard <ArrowRight size={16} className="transition-transform group-hover:translate-x-1"/></Link>
        </div></Reveal>
      </div>
    </section>

    <section id="academy" className="scroll-mt-24 bg-[#F7F7F0] px-5 py-16 sm:px-7 sm:py-20 lg:px-10 lg:py-24">
      <div className="mx-auto max-w-[1240px]">
        <Reveal><SectionHeading eyebrow="Financial Academy" title="Financial wisdom starts with curiosity." description="Explore practical concepts in age-aware learning tracks, with bite-sized lessons and activities that invite children to try ideas out."/></Reveal>
        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {topics.map(({title,icon:Icon,color},index)=><Reveal key={title} delay={index*.04}><motion.div whileHover={{y:-4}} className="flex h-full min-h-[122px] items-center gap-4 rounded-2xl border border-[#E4EAE2] bg-white p-4 shadow-[0_6px_18px_rgba(21,63,53,.035)]"><span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl" style={{background:color}}><Icon size={21} className="text-[#153F35]"/></span><div><p className="text-sm font-bold text-[#193B32]">{title}</p><p className="mt-1 text-[10px] leading-4 text-[#829087]">{index<3?"Money Explorers · ages 8–12":index<5?"Smart Savers · ages 13–15":index===5?"Across age-based tracks":"Future Investors · ages 16–17"}</p></div></motion.div></Reveal>)}
        </div>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-2 text-[10px] font-semibold text-[#687970]"><span className="rounded-full bg-[#E7F0E5] px-3 py-1.5">8–12 · Money Explorers</span><span className="rounded-full bg-[#FFF0BF] px-3 py-1.5">13–15 · Smart Savers</span><span className="rounded-full bg-[#C9E1FA] px-3 py-1.5">16–17 · Future Investors</span></div>
        <div className="mt-7 text-center"><Link to="/login" className="group inline-flex items-center gap-2 rounded-full bg-[#153F35] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#286653]">Explore Financial Academy <ArrowRight size={16} className="transition-transform group-hover:translate-x-1"/></Link></div>
      </div>
    </section>

    <section id="investing" className="scroll-mt-24 overflow-hidden bg-[#153F35] px-5 py-16 text-white sm:px-7 sm:py-20 lg:px-10 lg:py-24">
      <div className="mx-auto grid max-w-[1240px] items-center gap-12 lg:grid-cols-[.9fr_1.1fr]">
        <Reveal><div><span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-[#D8E8DB]"><TrendingUp size={14}/> Virtual investing lab</span>
          <h2 className="mt-5 max-w-xl text-3xl font-bold leading-tight tracking-[-.035em] sm:text-4xl">Learn how money grows — without risking real money.</h2><p className="mt-4 max-w-lg text-sm leading-7 text-white/70 sm:text-base">Explore fictional assets, compare risk and return, and practice diversification in an educational simulation. No brokerage, real orders, or real money involved.</p>
          <div className="mt-6 flex flex-wrap gap-2">{["Simulated portfolio","Fictional assets","Risk & reward","Performance learning"].map(label=><span key={label} className="rounded-full border border-white/15 px-3 py-2 text-[10px] font-semibold text-white/80">{label}</span>)}</div>
          <p className="mt-6 inline-flex items-center gap-2 text-xs font-semibold text-[#B8D9C0]"><LockKeyhole size={15}/> Simulation only · no real money invested</p>
        </div></Reveal>
        <Reveal delay={.1}><div className="relative mx-auto w-full max-w-[600px]">
          <div className="absolute -right-4 -top-5 h-24 w-24 rounded-full bg-[#F28C28]/30 blur-xl"/>
          <div className="relative rounded-[24px] border border-white/15 bg-[#1D5044] p-4 shadow-[0_25px_70px_rgba(0,0,0,.22)] sm:p-6">
            <div className="flex items-center justify-between"><div><p className="text-[10px] font-semibold text-white/55">EDUCATIONAL PORTFOLIO</p><p className="mt-1 text-lg font-bold">Practice portfolio</p></div><span className="rounded-full bg-[#B8D9C0]/15 px-3 py-1.5 text-[9px] font-bold text-[#C9E1D0]">SIMULATION</span></div>
            <div className="mt-5 rounded-2xl border border-white/10 bg-[#153F35]/55 p-3 sm:p-4"><div className="flex items-center justify-between"><span className="text-[10px] text-white/60">Illustrative performance view</span><span className="text-[9px] text-white/45">Learning data</span></div><svg viewBox="0 0 520 180" className="mt-3 h-[150px] w-full" role="img" aria-label="Decorative simulated investment performance chart"><defs><linearGradient id="landingChartFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#B8D9C0" stopOpacity=".25"/><stop offset="100%" stopColor="#B8D9C0" stopOpacity="0"/></linearGradient></defs><path d="M5 35H515M5 80H515M5 125H515" stroke="#FFFFFF" strokeOpacity=".08"/><path d="M8 143C45 138 44 108 82 116s42-42 81-27 45 14 75-14 49 15 83-6 44 27 82-10 55 8 107-33v124H8z" fill="url(#landingChartFill)"/><path d="M8 143C45 138 44 108 82 116s42-42 81-27 45 14 75-14 49 15 83-6 44 27 82-10 55 8 107-33" fill="none" stroke="#B8D9C0" strokeWidth="3" strokeLinecap="round"/></svg></div>
            <div className="mt-3 grid grid-cols-3 gap-2">{["Virtual assets","Risk & return","Diversification"].map((label,index)=><div key={label} className={`rounded-xl p-3 ${index===0?"bg-[#C9E1FA]/15":index===1?"bg-[#F5B4B4]/15":"bg-[#FFF0BF]/15"}`}><p className="text-[9px] text-white/60">{label}</p><p className="mt-2 h-1.5 w-2/3 rounded-full bg-white/30"/></div>)}</div>
          </div>
        </div></Reveal>
      </div>
    </section>

    <section className="overflow-hidden bg-[#F5F1E7] px-5 py-16 sm:px-7 sm:py-20 lg:px-10 lg:py-24">
      <div className="mx-auto grid max-w-[1240px] items-center gap-10 lg:grid-cols-[1fr_.85fr]">
        <Reveal><div><span className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-[#286653]"><Heart size={14}/> Family collaboration</span>
          <h2 className="mt-5 max-w-xl text-3xl font-bold leading-tight tracking-[-.035em] text-[#153F35] sm:text-4xl">Better money habits are built together.</h2><p className="mt-4 max-w-lg text-sm leading-7 text-[#6E7D74] sm:text-base">Small shared goals can turn everyday decisions into meaningful conversations. Parents guide the journey while children practice, reflect, and celebrate progress.</p>
          <div className="mt-6 space-y-3">{[["Shared goals","Choose something meaningful to save toward."],["Parent-guided learning","Explore money ideas together, at every age."],["Chores & celebrations","Connect responsibility with virtual rewards."]].map(([title,text])=><div key={title} className="flex items-start gap-3"><span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#E7F0E5] text-[#286653]"><Check size={13}/></span><div><p className="text-sm font-bold text-[#193B32]">{title}</p><p className="mt-0.5 text-xs leading-5 text-[#6E7D74]">{text}</p></div></div>)}</div>
          <Link to="/register" className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#153F35] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#286653]">Create a family account <ArrowRight size={16}/></Link>
        </div></Reveal>
        <Reveal delay={.1}><div className="relative mx-auto w-full max-w-[480px]">
          <div className="absolute inset-x-7 bottom-4 top-6 rounded-[45%] bg-[#E5D5BC]"/>
          <div className="relative grid min-h-[340px] place-items-center">
            <svg viewBox="0 0 460 350" className="w-full" role="img" aria-label="Illustration of a family growing a savings goal together">
              <ellipse cx="232" cy="307" rx="178" ry="19" fill="#D7C8B2"/>
              <path d="M128 279c0-67 47-105 105-105s105 38 105 105v28H128z" fill="#286653"/>
              <circle cx="164" cy="137" r="43" fill="#D99D76"/><path d="M122 136c5-43 30-67 66-66 26 1 47 18 53 47-24-11-36-14-57-8-23 6-37 19-62 27z" fill="#153F35"/>
              <path d="M111 220c13-34 29-49 54-49 26 0 44 15 57 49l14 65H97z" fill="#F5B4B4"/>
              <circle cx="285" cy="169" r="34" fill="#C98761"/><path d="M251 163c5-31 26-51 55-48 21 1 35 12 41 32-19-7-33-8-48-3-18 5-30 14-48 19z" fill="#49352D"/>
              <path d="M240 231c10-28 25-41 47-41 24 0 38 14 49 41l12 55h-132z" fill="#FFD45C"/>
              <path d="M196 239h91v11h-91z" fill="#8C5D3C"/><path d="M210 250h10v45h-10zM263 250h10v45h-10z" fill="#8C5D3C"/>
              <rect x="223" y="208" width="43" height="30" rx="5" fill="#fff" stroke="#153F35" strokeWidth="3"/><path d="M231 219h27M231 227h18" stroke="#B8D9C0" strokeWidth="4" strokeLinecap="round"/>
              <path d="M86 277c0-29 16-49 16-49s16 20 16 49a16 16 0 0 1-32 0zM101 258l-20-13M103 258l19-14" fill="none" stroke="#286653" strokeWidth="6" strokeLinecap="round"/>
              <circle cx="360" cy="92" r="27" fill="#FFD45C" stroke="#153F35" strokeWidth="3"/><path d="M351 92h18M360 83v18" stroke="#153F35" strokeWidth="3" strokeLinecap="round"/>
              <path d="M335 112l-18 9M380 117l15 12" stroke="#F28C28" strokeWidth="5" strokeLinecap="round"/>
              <path d="M91 96l5 12 13 1-10 8 3 13-11-7-11 7 4-13-10-8 13-1z" fill="#F28C28"/>
            </svg>
            <div className="absolute left-0 top-[18%] rounded-xl border border-[#E5E1D7] bg-white px-3 py-2.5 shadow-md"><p className="text-[9px] text-[#7B8982]">OUR FAMILY GOAL</p><p className="mt-1 text-xs font-bold text-[#153F35]">Something to dream about</p></div>
            <motion.div animate={{y:[0,-5,0]}} transition={{duration:3.8,repeat:Infinity}} className="absolute bottom-[14%] right-0 rounded-xl border border-[#E5E1D7] bg-white px-3 py-2.5 shadow-md"><p className="inline-flex items-center gap-1 text-[10px] font-bold text-[#286653]"><Heart size={12} className="fill-[#F5B4B4] text-[#D4787D]"/> Growing together</p></motion.div>
          </div>
        </div></Reveal>
      </div>
    </section>

    <section className="bg-white px-5 py-16 sm:px-7 sm:py-20 lg:px-10 lg:py-24">
      <div className="mx-auto max-w-[860px]"><Reveal><SectionHeading eyebrow="A few good questions" title="Good to know." description="Clear answers about how POCKET-WISE works for children and their families."/></Reveal>
        <Reveal delay={.08}><div className="mt-8 rounded-2xl border border-[#E5EAE4] bg-white px-5 shadow-[0_12px_36px_rgba(21,63,53,.05)] sm:px-7">{faq.map(([question,answer])=><FAQItem key={question} question={question} answer={answer}/>)}</div></Reveal>
      </div>
    </section>

    <section className="relative isolate overflow-hidden bg-[#153F35] px-5 py-16 text-white sm:px-7 sm:py-20 lg:px-10 lg:py-24">
      <div aria-hidden="true" className="absolute -left-24 -top-24 h-64 w-64 rounded-full border-[35px] border-[#B8D9C0]/10"/>
      <div aria-hidden="true" className="absolute -bottom-28 -right-12 h-80 w-80 rounded-full bg-[#286653]/40"/>
      <div aria-hidden="true" className="absolute right-[16%] top-12 text-5xl text-[#FFD45C]">✳</div>
      <div className="relative mx-auto max-w-4xl text-center"><span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-[11px] font-semibold text-[#DCE9DF]"><Sprout size={14}/> A brighter money future starts small</span><h2 className="mt-5 text-3xl font-bold leading-tight tracking-[-.035em] sm:text-5xl">Give them the confidence to make smarter money choices.</h2><p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-white/70 sm:text-base">Start building financial habits that can last a lifetime.</p><div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row"><Link to="/register" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#FFD45C] px-6 text-sm font-bold text-[#153F35] transition hover:-translate-y-0.5 hover:bg-[#FFE18B]">Get started <ArrowRight size={16}/></Link><Link to="/login" className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/25 px-6 text-sm font-bold text-white transition hover:bg-white/10">Log in</Link></div></div>
    </section>
  </PublicLayout>;
}

function HowItWorks() {
  const steps: [typeof GraduationCap,string,string][] = [[GraduationCap,"Learn","Short, age-based lessons make money concepts clear."],[Coins,"Earn","Children earn virtual coins through approved chores and learning."],[PiggyBank,"Save","Set goals and grow savings one deposit at a time."],[TrendingUp,"Simulate","Explore fictional investments without real risk."],[Sprout,"Grow","Streaks, badges, and gardens celebrate consistent habits."]];
  return <PublicLayout><PageHero eyebrow="The Pocket-Wise Journey" title="Learn. Earn. Save. Grow." text="One friendly loop helps families turn everyday moments into lasting financial confidence."/><section className="px-5 py-16 lg:px-8"><div className="mx-auto max-w-5xl space-y-5">{steps.map(([Icon,title,text],i) => <motion.div initial={{opacity:0,x:-15}} whileInView={{opacity:1,x:0}} viewport={{once:true}} key={title as string} className="grid items-center gap-5 rounded-3xl border border-[#E7E9E1] bg-white p-6 md:grid-cols-[80px_180px_1fr]"><div className="grid h-16 w-16 place-items-center rounded-2xl bg-[#B8D9A8]/40 text-[#174C3C]"><Icon size={28}/></div><h3 className="text-2xl font-bold">{i+1}. {title}</h3><p className="leading-7 text-[#75847B]">{text as string}</p></motion.div>)}</div></section></PublicLayout>;
}

function AuthPage({ mode }: { mode: "login"|"register" }) {
  const [role,setRole]=useState<"parent"|"child">("parent");
  const [error,setError]=useState(""); const [success,setSuccess]=useState("");
  const [loading,setLoading]=useState(false);
  const navigate=useNavigate(); const {refresh}=useAuth();
  const submit=async(e:FormEvent<HTMLFormElement>)=>{
    e.preventDefault(); setError(""); setLoading(true);
    const form=new FormData(e.currentTarget);
    try{
      if(mode==="login"){
        const data=role==="parent"?{identifier:String(form.get("identifier")),password:String(form.get("password")),role}:{identifier:String(form.get("identifier")),pin:String(form.get("pin")),role};
        await api.post("/auth/login",data); await refresh(); navigate(role==="parent"?"/parent/dashboard":"/child/dashboard");
      }else{
        await api.post("/auth/register",{name:String(form.get("name")),email:String(form.get("email")),password:String(form.get("password")),children:[{displayName:String(form.get("childName")||"Maya"),ageBand:String(form.get("ageBand")||"8-12"),username:String(form.get("username")||"maya"),pin:String(form.get("pin")||"1234"),avatar:"sprout"}]});
        setSuccess("Family created. You can now log in.");
      }
    }catch(err:any){setError(err?.response?.data?.message||"Something went wrong. Please try again.");}finally{setLoading(false);}
  };
  return <PublicLayout><section className="px-5 py-12 lg:px-8"><Card className="mx-auto max-w-lg p-7 md:p-10">
    <h1 className="text-3xl font-bold text-[#174C3C]">{mode==="login"?"Welcome back":"Create your family"}</h1>
    {mode==="login" && <div className="mt-6 grid grid-cols-2 rounded-xl bg-[#F2F4ED] p-1"><button type="button" onClick={()=>setRole("parent")} className={`rounded-lg py-2.5 font-bold ${role==="parent"?"bg-white shadow text-[#174C3C]":"text-[#75847B]"}`}>Parent</button><button type="button" onClick={()=>setRole("child")} className={`rounded-lg py-2.5 font-bold ${role==="child"?"bg-white shadow text-[#174C3C]":"text-[#75847B]"}`}>Child</button></div>}
    {error && <p className="mt-5 rounded-xl bg-red-50 p-3 text-sm text-red-700">{error}</p>}{success && <p className="mt-5 rounded-xl bg-green-50 p-3 text-sm text-green-700">{success}</p>}
    <form onSubmit={submit} className="mt-6 space-y-4">
      {mode==="register" && <><Field label="Parent name" name="name" required/><Field label="Email" name="email" type="email" required/><Field label="Password" name="password" type="password" required/><p className="pt-2 text-sm font-bold text-[#174C3C]">Add your first child</p><Field label="Child display name" name="childName" required/><Field label="Child username" name="username" required/><Field label="Child PIN" name="pin" required/><SelectField label="Age band" name="ageBand" options={["8-12","13-15","16-17"]}/></>}
      {mode==="login" && <><Field label={role==="parent"?"Email or username":"Child username"} name="identifier" required/><Field label={role==="parent"?"Password":"PIN"} name={role==="parent"?"password":"pin"} type={role==="parent"?"password":"text"} required/></>}
      <button disabled={loading} className="w-full rounded-xl bg-[#174C3C] px-5 py-3.5 font-bold text-white disabled:opacity-60">{loading?"Please wait…":mode==="login"?"Login":"Create family"}</button>
    </form>
    <p className="mt-5 text-center text-sm text-[#75847B]">{mode==="login"?<>New here? <Link className="font-bold text-[#174C3C]" to="/register">Create a family</Link></>:<>Already registered? <Link className="font-bold text-[#174C3C]" to="/login">Login</Link></>}</p>
  </Card></section></PublicLayout>;
}
function Field({label,name,type="text",required=false}:{label:string;name:string;type?:string;required?:boolean}){return <label className="block text-sm font-bold">{label}<input name={name} type={type} required={required} className="mt-2 w-full rounded-xl border border-[#E7E9E1] bg-white px-4 py-3 outline-none focus:border-[#3B8B68]"/></label>}
function SelectField({label,name,options}:{label:string;name:string;options:string[]}){return <label className="block text-sm font-bold">{label}<select name={name} className="mt-2 w-full rounded-xl border border-[#E7E9E1] bg-white px-4 py-3">{options.map(o=><option key={o}>{o}</option>)}</select></label>}

function Protected({children,role}:{children:ReactNode;role:"parent"|"child"}){const {user,loading}=useAuth();if(loading)return <div className="grid min-h-screen place-items-center">Loading…</div>;if(!user)return <Navigate to="/login" replace/>;if(user.role!==role)return <Navigate to={user.role==="parent"?"/parent/dashboard":"/child/dashboard"} replace/>;return <>{children}</>;}

const parentNav: [string,string,typeof Home][]=[
  ["Dashboard","/parent/dashboard",Home],["Children","/parent/children",Users],
  ["Chores","/parent/chores",ClipboardCheck],["Allowance","/parent/allowance",Coins],
  ["Controls","/parent/controls",ShieldCheck],["Analytics","/parent/analytics",PieChart]
];
const childNav: [string,string,typeof Home][]=[
  ["Dashboard","/child/dashboard",Home],["My Learning","/child/academy",BookOpen],
  ["Achievements","/child/rewards",Trophy],["Wallet","/child/wallet",WalletCards],
  ["Savings Goals","/child/savings",PiggyBank],["Chores","/child/chores",ClipboardCheck],
  ["Investment simulator","/child/investments",TrendingUp],["Profile & settings","/child/profile",Settings]
];

function ProfileAvatar({name,role,size="md"}:{name:string;role:"parent"|"child";size?:"sm"|"md"|"lg"}) {
  const dimension=size==="lg"?"h-16 w-16 text-2xl":size==="sm"?"h-9 w-9 text-sm":"h-11 w-11 text-lg";
  return <div aria-label={`${name} profile`} className={`${dimension} grid shrink-0 place-items-center rounded-full border-2 ${role==="child"?"border-[#202020] bg-[#FFD45C]":"border-white bg-[#B8D9C0]"} font-black text-[#193B32]`}>
    {name.trim().charAt(0).toUpperCase() || (role==="child"?"K":"P")}
  </div>;
}

function StatePanel({kind,title,message}:{kind:"loading"|"empty"|"error";title:string;message:string}) {
  return <div role={kind==="error"?"alert":"status"} className={`rounded-2xl border p-5 ${kind==="error"?"border-red-200 bg-red-50 text-red-800":"border-dashed border-[#D9DED8] bg-white/70 text-[#7B8982]"}`}>
    <p className="font-bold">{title}</p><p className="mt-1 text-sm leading-6">{message}</p>
  </div>;
}

function DashboardLayout({role,children}:{role:"parent"|"child";children:ReactNode}) {
  const [open,setOpen]=useState(false);
  const {user,logout}=useAuth();
  const nav=role==="parent"?parentNav:childNav;
  const location=useLocation();
  const child=role==="child";
  const theme=child?"dashboard-theme--child":"dashboard-theme--parent";
  const sidebarBg=child?"bg-[#202020]":"bg-[#153F35]";
  const activeClasses=child?"border-2 border-[#202020] bg-[#FFD45C] text-[#202020] shadow-[3px_3px_0_#202020]":"bg-white text-[#153F35]";
  const idleClasses=child?"text-white/75 hover:bg-white/10 hover:text-white":"text-[#D8E5DC] hover:bg-white/10";
  return <div className={`dashboard-theme ${theme} min-h-screen`}>
    {open&&<button aria-label="Close navigation" onClick={()=>setOpen(false)} className="fixed inset-0 z-40 bg-[#14251F]/50 lg:hidden"/>}
    <aside className={`fixed inset-y-0 left-0 z-50 flex w-[min(290px,86vw)] flex-col ${sidebarBg} px-4 pb-5 pt-5 text-white transition-transform duration-300 lg:translate-x-0 ${open?"translate-x-0":"-translate-x-full"}`}>
      <div className="flex items-center justify-between px-1">
        <Brand light/>
        <button aria-label="Close menu" onClick={()=>setOpen(false)} className="grid h-9 w-9 place-items-center rounded-xl text-white/70 hover:bg-white/10 lg:hidden"><X size={20}/></button>
      </div>
      <div className="mt-7 flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.06] p-3">
        <ProfileAvatar name={user?.name||"Pocket-Wise"} role={role}/>
        <div className="min-w-0"><p className="truncate text-sm font-bold">{user?.name||"Pocket-Wise"}</p><p className="mt-0.5 text-xs capitalize text-white/60">{child?"Young learner":"Parent account"}</p></div>
      </div>
      <p className="mb-2 mt-8 px-3 text-[10px] font-bold uppercase tracking-[.2em] text-white/40">Workspace</p>
      <nav className="flex-1 space-y-1 overflow-y-auto">
        {nav.map(([label,to,Icon])=>{
          const active=location.pathname===to||location.pathname.startsWith(`${to}/`);
          return <Link key={label} onClick={()=>setOpen(false)} to={to} className={`flex items-center gap-3 rounded-xl border border-transparent px-3 py-2.5 text-[13px] font-bold transition-all ${active?activeClasses:idleClasses}`}>
            <Icon size={18} strokeWidth={2.2}/><span>{label}</span>{active&&<span className="ml-auto h-1.5 w-1.5 rounded-full bg-current"/>}
          </Link>;
        })}
      </nav>
      <div className="mt-4 border-t border-white/10 pt-4">
        <button onClick={logout} className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-bold ${idleClasses}`}><LogOut size={18}/>Sign out</button>
      </div>
    </aside>
    <div className="min-h-screen lg:pl-[290px]">
      <header className={`sticky top-0 z-30 flex h-[68px] items-center justify-between border-b px-4 backdrop-blur-xl sm:px-7 ${child?"border-[#202020]/10 bg-[#F5F5F2]/90":"border-[#E6EBE5] bg-[#F7F7F0]/90"}`}>
        <div className="flex items-center gap-3">
          <button aria-label="Open navigation" onClick={()=>setOpen(true)} className={`grid h-10 w-10 place-items-center rounded-xl border lg:hidden ${child?"border-[#202020] bg-white":"border-[#E4E9E3] bg-white"}`}><Menu size={19}/></button>
          <div className="hidden sm:block"><p className={`text-xs ${child?"text-[#666]":"text-[#7B8982]"}`}>{child?"Your learning space":"Family workspace"}</p><p className={`text-sm font-bold ${child?"text-[#202020]":"text-[#193B32]"}`}>Good {new Date().getHours()<12?"morning":new Date().getHours()<18?"afternoon":"evening"}, {user?.name?.split(" ")[0]||"there"}</p></div>
        </div>
        <div className="flex items-center gap-2">
          <Link aria-label="Notifications" to="/notifications" className={`relative grid h-10 w-10 place-items-center rounded-full border ${child?"border-[#202020] bg-white":"border-[#E4E9E3] bg-white text-[#286653]"}`}><Bell size={18}/></Link>
          <ProfileAvatar name={user?.name||"P"} role={role} size="sm"/>
        </div>
      </header>
      <main className={`mx-auto min-h-[calc(100vh-68px)] max-w-[1680px] px-4 py-5 sm:px-7 sm:py-7 xl:px-9 ${child?"bg-[#F5F5F2]":"bg-[#F7F7F0]"}`}>{children}</main>
    </div>
  </div>;
}

function StatCard({label,value,icon:Icon,color="#B8D9C0",detail,theme="parent"}:{label:string;value:string|number;icon:any;color?:string;detail?:string;theme?:"parent"|"child"}) {
  const playful=theme==="child";
  return <motion.div whileHover={{y:-3}} transition={{duration:.18}} className={`rounded-2xl p-4 sm:p-5 ${playful?"border-2 border-[#202020] bg-white shadow-[4px_4px_0_#202020]":"border border-[#E5EAE4] bg-white shadow-[0_8px_24px_rgba(25,59,50,.045)]"}`}>
    <div className="flex items-start justify-between gap-3"><div className="min-w-0"><p className={`text-xs font-semibold ${playful?"text-[#666]":"text-[#7B8982]"}`}>{label}</p><p className={`mt-2 truncate text-2xl font-bold tracking-tight sm:text-[28px] ${playful?"text-[#202020]":"text-[#193B32]"}`}>{value}</p>{detail&&<p className="mt-1 text-[11px] text-[#7B8982]">{detail}</p>}</div><span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl" style={{background:color}}><Icon size={19} className={playful?"text-[#202020]":"text-[#193B32]"}/></span></div>
  </motion.div>;
}

function formatCoins(value:number|undefined) {
  return new Intl.NumberFormat(undefined,{maximumFractionDigits:0}).format(Number(value||0));
}

function buildMonthlyTransactions(transactions:any[]) {
  const months=Array.from({length:6},(_,index)=>{
    const date=new Date();
    date.setDate(1);
    date.setMonth(date.getMonth()-(5-index));
    return {key:`${date.getFullYear()}-${date.getMonth()}`,month:date.toLocaleDateString(undefined,{month:"short"}),credits:0,debits:0};
  });
  const monthByKey=new Map(months.map((month)=>[month.key,month]));
  transactions.forEach((transaction)=>{
    const date=new Date(transaction.createdAt);
    const row=monthByKey.get(`${date.getFullYear()}-${date.getMonth()}`);
    if(row)row[transaction.direction==="credit"?"credits":"debits"]+=Number(transaction.amount||0);
  });
  return months;
}

function buildActivityCalendar(completed:any[]) {
  const now=new Date();
  const year=now.getFullYear();
  const month=now.getMonth();
  const firstDay=new Date(year,month,1).getDay();
  const daysInMonth=new Date(year,month+1,0).getDate();
  const activeDates=new Set(completed.map((item:any)=>item.completedAt?new Date(item.completedAt):null)
    .filter((date:Date|null):date is Date=>date instanceof Date&&date.getFullYear()===year&&date.getMonth()===month)
    .map((date:Date)=>date.getDate()));
  const calendar:(null|{date:number;active:boolean;today:boolean})[]=Array.from({length:firstDay},()=>null);
  for(let date=1;date<=daysInMonth;date++)calendar.push({date,active:activeDates.has(date),today:date===now.getDate()});
  while(calendar.length<42)calendar.push(null);
  return calendar;
}

function ChartCard({title,subtitle,icon:Icon,children}:{title:string;subtitle:string;icon:any;children:ReactNode}) {
  return <section className="min-w-0 rounded-2xl border border-[#E5EAE4] bg-white p-5 shadow-[0_8px_24px_rgba(25,59,50,.045)] sm:p-6">
    <div className="mb-4 flex items-start justify-between gap-3"><div><h2 className="font-bold text-[#193B32]">{title}</h2><p className="mt-1 text-xs text-[#7B8982]">{subtitle}</p></div><span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-[#E7F0E5] text-[#286653]"><Icon size={18}/></span></div>
    {children}
  </section>;
}

function ParentDashboard() {
  const [data,setData]=useState<any>(null);
  const [allowances,setAllowances]=useState<any[]>([]);
  const [loading,setLoading]=useState(true);
  const [error,setError]=useState("");
  useEffect(()=>{
    Promise.all([api.get("/analytics/parent"),api.get("/allowances")])
      .then(([overview,allowanceData])=>{setData(overview.data);setAllowances(allowanceData.data.allowances||[])})
      .catch(e=>setError(e?.response?.data?.message||"Unable to load family analytics."))
      .finally(()=>setLoading(false));
  },[]);
  const summary=data?.summary;
  const children=data?.children||[];
  const wallets=data?.wallets||[];
  const childProgress=(childId:string)=> {
    const records=(data?.progress||[]).filter((item:any)=>String(item.childId)===String(childId));
    return records.length?Math.round(records.filter((item:any)=>item.status==="completed").length/records.length*100):0;
  };
  const savingsChart=(data?.goals||[]).map((goal:any)=>({name:goal.title,current:goal.currentAmount,target:goal.targetAmount}));
  const activityChart=buildMonthlyTransactions(data?.transactions||[]);
  const learningChart=children.map((child:any)=>({name:child.displayName,progress:childProgress(child.userId)}));
  const recentTransactions=(data?.transactions||[]).slice().sort((a:any,b:any)=>new Date(b.createdAt).getTime()-new Date(a.createdAt).getTime()).slice(0,5);
  const pending=(data?.chores||[]).filter((chore:any)=>chore.status==="Submitted");
  return <DashboardLayout role="parent">
    <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_310px]">
      <div className="min-w-0">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div><p className="text-xs font-bold uppercase tracking-[.18em] text-[#286653]">Family overview</p><h1 className="mt-2 text-3xl font-bold tracking-tight text-[#193B32] sm:text-[34px]">A clearer view of their growth</h1><p className="mt-2 text-sm text-[#7B8982]">Your family's learning and virtual money activity, all in one place.</p></div>
          <div className="flex w-full flex-wrap gap-2 sm:w-auto"><Link to="/parent/children" className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-[#153F35] px-4 text-sm font-bold text-white transition hover:bg-[#286653] sm:flex-none"><Users size={16}/> Add child</Link><Link to="/parent/chores" className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-xl border border-[#DDE5DD] bg-white px-4 text-sm font-bold text-[#193B32] transition hover:border-[#286653] sm:flex-none"><ClipboardCheck size={16}/> Assign chore</Link></div>
        </div>
        {error&&<div className="mt-6"><StatePanel kind="error" title="Dashboard unavailable" message={error}/></div>}
        {loading?<div className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-5">{Array.from({length:5}).map((_,i)=><div key={i} className="h-28 animate-pulse rounded-2xl bg-white"/>)}</div>:data&&<div className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
          <StatCard label="Children" value={summary?.children??0} icon={Users} color="#E7F0E5"/>
          <StatCard label="Combined virtual coins" value={formatCoins(summary?.combinedBalance)} icon={CircleDollarSign} color="#F4C66A"/>
          <StatCard label="Total savings" value={formatCoins(summary?.totalSavings)} icon={PiggyBank} color="#B8D9C0"/>
          <StatCard label="Chores to review" value={summary?.pendingApprovals??0} icon={ClipboardCheck} color="#F5E2C2"/>
          <StatCard label="Learning progress" value={`${summary?.learningProgress??0}%`} icon={BookOpen} color="#E7F0E5"/>
        </div>}
        {data&&<div className="mt-6 space-y-5">
          <div className="grid gap-5 xl:grid-cols-2">
            <ChartCard title="Family savings" subtitle="Progress across active goals" icon={PiggyBank}>
              {savingsChart.length?<ResponsiveContainer width="100%" height={220}><BarChart data={savingsChart} margin={{top:8,right:8,left:-18,bottom:0}}><CartesianGrid vertical={false} stroke="#EDF0EC"/><XAxis dataKey="name" tick={{fontSize:10,fill:"#7B8982"}} axisLine={false} tickLine={false}/><YAxis tick={{fontSize:10,fill:"#7B8982"}} axisLine={false} tickLine={false}/><Tooltip formatter={(value)=>formatCoins(Number(value))}/><Bar dataKey="current" name="Saved" fill="#286653" radius={[6,6,0,0]}/><Bar dataKey="target" name="Target" fill="#DCE9DB" radius={[6,6,0,0]}/></BarChart></ResponsiveContainer>:<StatePanel kind="empty" title="No savings goals yet" message="Once children create goals, their progress appears here."/>}
            </ChartCard>
            <ChartCard title="Virtual transaction activity" subtitle="Ledger credits and debits over the last six months" icon={ChartNoAxesCombined}>
              {activityChart.some((row:any)=>row.credits||row.debits)?<ResponsiveContainer width="100%" height={220}><AreaChart data={activityChart} margin={{top:8,right:8,left:-18,bottom:0}}><defs><linearGradient id="parentCredits" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#286653" stopOpacity={.2}/><stop offset="95%" stopColor="#286653" stopOpacity={0}/></linearGradient></defs><CartesianGrid vertical={false} stroke="#EDF0EC"/><XAxis dataKey="month" tick={{fontSize:10,fill:"#7B8982"}} axisLine={false} tickLine={false}/><YAxis tick={{fontSize:10,fill:"#7B8982"}} axisLine={false} tickLine={false}/><Tooltip/><Area type="monotone" dataKey="credits" name="Credits" stroke="#286653" strokeWidth={2} fill="url(#parentCredits)"/><Area type="monotone" dataKey="debits" name="Debits" stroke="#F4C66A" strokeWidth={2} fill="transparent"/></AreaChart></ResponsiveContainer>:<StatePanel kind="empty" title="Activity will appear here" message="Wallet credits and debits will populate this chart as your family uses virtual coins."/>}
            </ChartCard>
          </div>
          <div className="grid gap-5 xl:grid-cols-[1.1fr_.9fr]">
            <ChartCard title="Children's learning" subtitle="Completed lessons by child" icon={GraduationCap}>
              {learningChart.length?<ResponsiveContainer width="100%" height={190}><BarChart data={learningChart} layout="vertical" margin={{top:0,right:10,left:10,bottom:0}}><CartesianGrid horizontal={false} stroke="#EDF0EC"/><XAxis type="number" domain={[0,100]} tick={{fontSize:10,fill:"#7B8982"}} axisLine={false} tickLine={false}/><YAxis type="category" dataKey="name" width={70} tick={{fontSize:11,fill:"#52645B"}} axisLine={false} tickLine={false}/><Tooltip formatter={(value)=>`${value}%`}/><Bar dataKey="progress" name="Progress" fill="#8DB69A" radius={[0,6,6,0]} barSize={16}/></BarChart></ResponsiveContainer>:<StatePanel kind="empty" title="Add a child to get started" message="Learning progress will appear once a child profile is linked to your family."/>}
            </ChartCard>
            <Card className="p-5 sm:p-6">
              <div className="flex items-center justify-between"><div><h2 className="font-bold text-[#193B32]">Recent transactions</h2><p className="mt-1 text-xs text-[#7B8982]">Latest family wallet activity</p></div><Link to="/parent/analytics" className="text-xs font-bold text-[#286653]">View insights</Link></div>
              <div className="mt-4 divide-y divide-[#EEF1EC]">{recentTransactions.map((transaction:any)=><div key={transaction._id} className="flex items-center justify-between gap-3 py-3"><div className="min-w-0"><p className="truncate text-sm font-semibold text-[#193B32]">{transaction.description}</p><p className="mt-0.5 text-[11px] text-[#7B8982]">{new Date(transaction.createdAt).toLocaleDateString()}</p></div><p className={`shrink-0 text-sm font-bold ${transaction.direction==="credit"?"text-[#286653]":"text-[#9B6650]"}`}>{transaction.direction==="credit"?"+":"−"}{formatCoins(transaction.amount)}</p></div>)}</div>
              {!recentTransactions.length&&<p className="py-6 text-sm text-[#7B8982]">No virtual transactions yet.</p>}
            </Card>
          </div>
          <Card className="p-5 sm:p-6">
            <div className="flex items-center justify-between gap-3"><div><h2 className="font-bold text-[#193B32]">Your children</h2><p className="mt-1 text-xs text-[#7B8982]">A snapshot of each child's learning and savings</p></div><Link to="/parent/children" className="text-xs font-bold text-[#286653]">Manage children</Link></div>
            {children.length?<div className="mt-4 grid gap-3 md:grid-cols-2">{children.map((child:any)=>{
              const wallet=wallets.find((item:any)=>String(item.childId)===String(child.userId));
              const goals=(data.goals||[]).filter((goal:any)=>String(goal.childId)===String(child.userId));
              return <Link key={child._id} to={`/parent/children/${child.userId}`} className="group rounded-2xl border border-[#E8ECE7] p-4 transition hover:border-[#B8D9C0] hover:bg-[#FBFCFA]">
                <div className="flex items-center gap-3"><ProfileAvatar name={child.displayName} role="child"/><div className="min-w-0 flex-1"><p className="font-bold text-[#193B32]">{child.displayName}</p><p className="text-xs text-[#7B8982]">Age band {child.ageBand}</p></div><ChevronRight size={17} className="text-[#96A29A] transition group-hover:translate-x-1"/></div>
                <div className="mt-4 grid grid-cols-2 gap-3 text-xs"><div className="rounded-xl bg-[#F5F8F4] p-3"><p className="text-[#7B8982]">Wallet + savings</p><p className="mt-1 font-bold text-[#193B32]">{formatCoins((wallet?.availableBalance||0)+(wallet?.savedBalance||0))} coins</p></div><div className="rounded-xl bg-[#F5F8F4] p-3"><p className="text-[#7B8982]">Learning progress</p><p className="mt-1 font-bold text-[#193B32]">{childProgress(child.userId)}%</p></div></div>
                <p className="mt-3 text-xs text-[#7B8982]">{goals.length} active savings {goals.length===1?"goal":"goals"}</p>
              </Link>;
            })}</div>:<div className="mt-4"><StatePanel kind="empty" title="Start your family journey" message="Add a child profile to begin exploring learning and virtual savings progress."/></div>}
          </Card>
        </div>}
      </div>
      <aside className="space-y-5">
        <Card className="p-5 sm:p-6"><div className="flex items-center justify-between"><div><p className="text-xs font-semibold text-[#7B8982]">Needs your attention</p><h2 className="mt-1 text-lg font-bold text-[#193B32]">Quick review</h2></div><span className="grid h-10 w-10 place-items-center rounded-xl bg-[#F5E2C2] text-[#765A25]"><ClipboardCheck size={19}/></span></div>
          <div className="mt-4 space-y-2"><Link to="/parent/chores" className="flex items-center justify-between rounded-xl bg-[#F7F9F6] p-3 text-sm transition hover:bg-[#EDF4ED]"><span className="font-semibold text-[#193B32]">Chore submissions</span><span className="rounded-full bg-[#F4C66A]/30 px-2.5 py-1 text-xs font-bold text-[#765A25]">{pending.length} pending</span></Link><Link to="/parent/allowance" className="flex items-center justify-between rounded-xl bg-[#F7F9F6] p-3 text-sm font-semibold text-[#193B32] transition hover:bg-[#EDF4ED]"><span>Manage allowance</span><ChevronRight size={16}/></Link><Link to="/parent/controls" className="flex items-center justify-between rounded-xl bg-[#F7F9F6] p-3 text-sm font-semibold text-[#193B32] transition hover:bg-[#EDF4ED]"><span>Parental controls</span><ChevronRight size={16}/></Link><Link to="/parent/analytics" className="flex items-center justify-between rounded-xl bg-[#F7F9F6] p-3 text-sm font-semibold text-[#193B32] transition hover:bg-[#EDF4ED]"><span>Review family analytics</span><ChevronRight size={16}/></Link></div>
        </Card>
        {data&&<Card className="p-5 sm:p-6"><div className="flex items-center justify-between"><div><p className="text-xs font-semibold text-[#7B8982]">Family wallet</p><h2 className="mt-1 text-lg font-bold text-[#193B32]">Virtual coin balance</h2></div><WalletCards size={20} className="text-[#286653]"/></div>
          <div className="mt-3 flex items-center gap-3">
            <div className="h-28 min-w-0 flex-1"><ResponsiveContainer width="100%" height="100%"><RechartsPieChart><Pie data={[{name:"Available",value:Math.max(0,(summary?.combinedBalance||0)-(summary?.totalSavings||0))},{name:"Saved",value:summary?.totalSavings||0}]} dataKey="value" innerRadius={30} outerRadius={48} paddingAngle={3}><Cell fill="#286653"/><Cell fill="#F4C66A"/></Pie><Tooltip formatter={(value)=>formatCoins(Number(value))}/></RechartsPieChart></ResponsiveContainer></div>
            <div className="space-y-3"><div><p className="text-[11px] text-[#7B8982]">Available</p><p className="text-sm font-bold text-[#193B32]">{formatCoins(Math.max(0,(summary?.combinedBalance||0)-(summary?.totalSavings||0)))}</p></div><div><p className="text-[11px] text-[#7B8982]">Saved</p><p className="text-sm font-bold text-[#193B32]">{formatCoins(summary?.totalSavings)}</p></div></div>
          </div>
        </Card>}
        <Card className="p-5 sm:p-6"><div className="flex items-center justify-between"><div><p className="text-xs font-semibold text-[#7B8982]">Upcoming</p><h2 className="mt-1 text-lg font-bold text-[#193B32]">Allowance schedule</h2></div><CalendarDays size={20} className="text-[#286653]"/></div>
          {allowances.length?<div className="mt-4 space-y-3">{allowances.slice(0,4).map((allowance:any)=><div key={allowance._id} className="flex items-start gap-3"><span className="mt-1 h-2 w-2 rounded-full bg-[#286653]"/><div className="min-w-0 flex-1"><p className="text-sm font-semibold text-[#193B32]">{allowance.frequency} allowance</p><p className="mt-0.5 text-xs text-[#7B8982]">Next date {new Date(allowance.nextDueDate).toLocaleDateString()}</p></div><p className="text-xs font-bold text-[#286653]">{formatCoins(allowance.amount)}</p></div>)}</div>:<p className="mt-4 text-sm leading-6 text-[#7B8982]">No allowance schedules yet. Set a virtual allowance for a child whenever you’re ready.</p>}
          <Link to="/parent/allowance" className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#286653]">Manage schedules <ArrowRight size={14}/></Link>
        </Card>
        <Card className="bg-[#E7F0E5] p-5 sm:p-6"><div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#286653]"><ShieldCheck size={20}/></div><h2 className="mt-4 font-bold text-[#193B32]">Built for family trust</h2><p className="mt-2 text-xs leading-5 text-[#52645B]">Balances, rewards, and investments are virtual. Parents stay in control of chore approvals and family settings.</p></Card>
      </aside>
    </div>
  </DashboardLayout>;
}

function ParentChildren() {
  const [children,setChildren]=useState<any[]>([]); const [show,setShow]=useState(false); const [error,setError]=useState("");
  const load=()=>api.get("/families/children").then(r=>setChildren(r.data.children)).catch(e=>setError(e?.response?.data?.message||"Unable to load children"));
  useEffect(()=>{load()},[]);
  const add=async(e:FormEvent<HTMLFormElement>)=>{e.preventDefault();const f=new FormData(e.currentTarget);try{await api.post("/families/children",{displayName:f.get("displayName"),ageBand:f.get("ageBand"),username:f.get("username"),pin:f.get("pin"),avatar:"sprout"});setShow(false);load()}catch(e:any){setError(e?.response?.data?.message||"Unable to add child")}};
  return <DashboardLayout role="parent"><div className="flex justify-between"><h1 className="text-3xl font-bold">My Children</h1><button onClick={()=>setShow(true)} className="rounded-xl bg-[#174C3C] px-4 py-2.5 text-sm font-bold text-white">Add Child</button></div>{error&&<p className="mt-4 rounded-xl bg-red-50 p-3 text-red-700">{error}</p>}<div className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-3">{children.map(c=><Card key={c._id} className="p-6"><div className="grid h-14 w-14 place-items-center rounded-2xl bg-[#B8D9A8]/50 text-2xl">🌱</div><h2 className="mt-4 text-xl font-bold">{c.displayName}</h2><p className="text-sm text-[#75847B]">Age band {c.ageBand}</p><Link to={`/parent/children/${c.userId}`} className="mt-5 inline-flex items-center gap-1 text-sm font-bold text-[#3B8B68]">View profile <ArrowRight size={16}/></Link></Card>)}</div>{show&&<div className="fixed inset-0 z-[60] grid place-items-center bg-[#20352D]/40 p-5"><Card className="w-full max-w-md p-6"><div className="flex justify-between"><h2 className="text-xl font-bold">Add a child</h2><button onClick={()=>setShow(false)}><X/></button></div><form onSubmit={add} className="mt-5 space-y-4"><Field label="Display name" name="displayName" required/><Field label="Username" name="username" required/><Field label="PIN" name="pin" required/><SelectField label="Age band" name="ageBand" options={["8-12","13-15","16-17"]}/><button className="w-full rounded-xl bg-[#174C3C] py-3 font-bold text-white">Create profile</button></form></Card></div>}</DashboardLayout>;
}

function ParentChildDetail(){const {childId}=useParams();const [data,setData]=useState<any>(null);useEffect(()=>{api.get(`/analytics/children/${childId}`).then(r=>setData(r.data)).catch(()=>setData(null))},[childId]);return <DashboardLayout role="parent"><Link to="/parent/children" className="text-sm font-bold text-[#3B8B68]">← All children</Link>{data?<><h1 className="mt-3 text-3xl font-bold">{data.profile.displayName}</h1><div className="mt-6 grid gap-4 sm:grid-cols-3"><StatCard label="Available coins" value={data.wallet?.availableBalance??0} icon={Coins}/><StatCard label="Saved coins" value={data.wallet?.savedBalance??0} icon={PiggyBank}/><StatCard label="Savings goals" value={data.goals?.length??0} icon={Target}/></div></>:<Card className="mt-6 p-8 text-[#75847B]">Child details could not be loaded.</Card>}</DashboardLayout>}

function ParentChores(){
  const [chores,setChores]=useState<any[]>([]);const [children,setChildren]=useState<any[]>([]);const [error,setError]=useState("");const [show,setShow]=useState(false);
  const load=()=>Promise.all([api.get("/chores"),api.get("/families/children")]).then(([c,f])=>{setChores(c.data.chores);setChildren(f.data.children)}).catch(e=>setError(e?.response?.data?.message||"Unable to load chores"));
  useEffect(()=>{load()},[]);
  const create=async(e:FormEvent<HTMLFormElement>)=>{e.preventDefault();const f=new FormData(e.currentTarget);try{await api.post("/chores",{title:f.get("title"),description:f.get("description"),instructions:f.get("instructions"),rewardAmount:Number(f.get("rewardAmount")),frequency:f.get("frequency"),dueDate:f.get("dueDate"),childId:f.get("childId")});setShow(false);load()}catch(e:any){setError(e?.response?.data?.message||"Unable to create chore")}};
  const review=async(id:string,status:"approve"|"reject")=>{try{await api.post(`/chores/${id}/${status}`,status==="reject"?{feedback:"Please review and try again."}:{feedback:"Great work!"});load()}catch(e:any){setError(e?.response?.data?.message||"Unable to review chore")}};
  return <DashboardLayout role="parent"><div className="flex justify-between"><h1 className="text-3xl font-bold">Chore management</h1><button onClick={()=>setShow(true)} className="rounded-xl bg-[#174C3C] px-4 py-2.5 text-sm font-bold text-white">Create chore</button></div>{error&&<p className="mt-4 rounded-xl bg-red-50 p-3 text-red-700">{error}</p>}<div className="mt-6 grid gap-4">{chores.map(c=><Card key={c._id} className="p-5"><div className="flex flex-wrap items-start justify-between gap-4"><div><h2 className="text-lg font-bold">{c.title}</h2><p className="mt-1 text-sm text-[#75847B]">{c.description||"No description"} · {c.status}</p></div><p className="font-bold text-[#3B8B68]">{c.rewardAmount} coins</p></div>{c.status==="Submitted"&&<div className="mt-4 flex gap-2"><button onClick={()=>review(c._id,"approve")} className="rounded-lg bg-[#3B8B68] px-4 py-2 text-sm font-bold text-white">Approve</button><button onClick={()=>review(c._id,"reject")} className="rounded-lg border px-4 py-2 text-sm font-bold">Reject</button></div>}</Card>)}</div>{show&&<div className="fixed inset-0 z-[60] grid place-items-center bg-[#20352D]/40 p-5"><Card className="w-full max-w-lg p-6"><div className="flex justify-between"><h2 className="text-xl font-bold">Create chore</h2><button onClick={()=>setShow(false)}><X/></button></div><form onSubmit={create} className="mt-5 space-y-4"><Field label="Title" name="title" required/><Field label="Description" name="description"/><Field label="Instructions" name="instructions"/><Field label="Virtual reward" name="rewardAmount" type="number" required/><Field label="Due date" name="dueDate" type="date"/><SelectField label="Frequency" name="frequency" options={["once","daily","weekly","monthly"]}/><label className="block text-sm font-bold">Assigned child<select name="childId" className="mt-2 w-full rounded-xl border px-4 py-3">{children.map(c=><option value={c.userId} key={c._id}>{c.displayName}</option>)}</select></label><button className="w-full rounded-xl bg-[#174C3C] py-3 font-bold text-white">Assign chore</button></form></Card></div>}</DashboardLayout>;
}

function ParentAllowance() {
  const [allowances,setAllowances]=useState<any[]>([]); const [children,setChildren]=useState<any[]>([]); const [error,setError]=useState("");
  const load=()=>Promise.all([api.get("/allowances"),api.get("/families/children")]).then(([a,c])=>{setAllowances(a.data.allowances);setChildren(c.data.children)}).catch(e=>setError(e?.response?.data?.message||"Unable to load allowances"));
  useEffect(()=>{load()},[]);
  const create=async(e:FormEvent<HTMLFormElement>)=>{e.preventDefault();const f=new FormData(e.currentTarget);try{await api.post("/allowances",{childId:f.get("childId"),amount:Number(f.get("amount")),frequency:f.get("frequency"),startDate:f.get("startDate")});load()}catch(e:any){setError(e?.response?.data?.message||"Unable to create allowance")}};
  return <DashboardLayout role="parent"><h1 className="text-3xl font-bold">Virtual allowance</h1>{error&&<p className="mt-4 rounded-xl bg-red-50 p-3 text-red-700">{error}</p>}<div className="mt-6 grid gap-6 lg:grid-cols-[.7fr_1.3fr]"><Card className="p-6"><h2 className="text-lg font-bold">Schedule allowance</h2><form onSubmit={create} className="mt-5 space-y-4"><label className="block text-sm font-bold">Child<select name="childId" className="mt-2 w-full rounded-xl border px-4 py-3">{children.map(c=><option value={c.userId} key={c._id}>{c.displayName}</option>)}</select></label><Field label="Amount" name="amount" type="number" required/><SelectField label="Frequency" name="frequency" options={["once","weekly","monthly"]}/><Field label="Start date" name="startDate" type="date" required/><button className="w-full rounded-xl bg-[#174C3C] py-3 font-bold text-white">Create schedule</button></form></Card><Card className="p-6"><h2 className="text-lg font-bold">Allowance history</h2><div className="mt-4 space-y-3">{allowances.map(a=><div key={a._id} className="flex justify-between rounded-xl bg-[#F7F8F3] p-4"><div><p className="font-bold">{a.frequency} allowance</p><p className="text-sm text-[#75847B]">{a.status}</p></div><p className="font-bold text-[#3B8B68]">{a.amount} coins</p></div>)}</div></Card></div></DashboardLayout>;
}

function ParentControls(){
  const [enabled,setEnabled]=useState({investment:true,spending:true,savings:true,chores:true,notifications:true});
  return <DashboardLayout role="parent"><h1 className="text-3xl font-bold">Parental controls</h1><Card className="mt-6 max-w-3xl p-6"><h2 className="text-xl font-bold">Family permissions</h2><div className="mt-5 divide-y">{Object.entries(enabled).map(([key,value])=><label key={key} className="flex items-center justify-between py-4"><span className="capitalize">{key==="chores"?"Chore approval":key==="spending"?"Spending controls":key}</span><input type="checkbox" checked={value} onChange={()=>setEnabled({...enabled,[key]:!value})} className="h-5 w-5 accent-[#3B8B68]"/></label>)}</div><p className="mt-5 rounded-xl bg-[#FFF8DF] p-4 text-sm text-[#75847B]">Changes are managed through family settings and remain parent-controlled.</p></Card></DashboardLayout>;
}

function ParentAnalytics(){
  const [data,setData]=useState<any>(null);useEffect(()=>{api.get("/analytics/parent").then(r=>setData(r.data)).catch(()=>setData(null))},[]);
  return <DashboardLayout role="parent"><h1 className="text-3xl font-bold">Family analytics</h1><div className="mt-6 grid gap-4 md:grid-cols-3"><StatCard label="Combined virtual income" value={data?.transactions?.filter((t:any)=>t.direction==="credit").reduce((n:number,t:any)=>n+t.amount,0)||0} icon={Coins}/><StatCard label="Savings goals" value={data?.goals?.length||0} icon={PiggyBank}/><StatCard label="Learning entries" value={data?.progress?.length||0} icon={BookOpen}/></div><Card className="mt-6 p-6"><h2 className="text-xl font-bold">Savings and learning overview</h2><p className="mt-3 text-sm text-[#75847B]">This view combines live family wallet, savings, chore, and lesson activity from MongoDB.</p></Card></DashboardLayout>;
}

function ChildDashboard(){
  const {user}=useAuth();
  const [data,setData]=useState<any>(null);
  const [loading,setLoading]=useState(true);
  const [error,setError]=useState("");
  useEffect(()=>{
    Promise.all([
      api.get("/wallet"),api.get("/wallet/transactions"),api.get("/chores"),
      api.get("/savings/goals"),api.get("/academy/progress"),api.get("/academy/courses"),
      api.get("/achievements/streak")
    ]).then(([wallet,transactions,chores,goals,progress,courses,streak])=>{
      setData({
        wallet:wallet.data.wallet,
        transactions:transactions.data.transactions||[],
        chores:chores.data.chores||[],
        goals:goals.data.goals||[],
        progress:progress.data.progress||[],
        courses:courses.data.courses||[],
        streak:streak.data.streak
      });
    }).catch(e=>setError(e?.response?.data?.message||"We couldn't load your learning dashboard. Please try again."))
      .finally(()=>setLoading(false));
  },[]);
  const progressRecords=data?.progress||[];
  const completed=progressRecords.filter((item:any)=>item.status==="completed");
  const allLessons=(data?.courses||[]).flatMap((course:any)=>course.lessons||[]);
  const completedIds=new Set(completed.map((item:any)=>String(item.lessonId)));
  const challenge=allLessons.find((lesson:any)=>!completedIds.has(String(lesson._id)));
  const challengeCourse=(data?.courses||[]).find((course:any)=>(course.lessons||[]).some((lesson:any)=>String(lesson._id)===String(challenge?._id)));
  const selectedCourse=challengeCourse||(data?.courses||[])[0];
  const courseLessons=selectedCourse?.lessons||[];
  const courseDone=courseLessons.filter((lesson:any)=>completedIds.has(String(lesson._id))).length;
  const coursePercent=courseLessons.length?Math.round(courseDone/courseLessons.length*100):0;
  const totalPercent=allLessons.length?Math.round(completed.length/allLessons.length*100):0;
  const learningXp=(data?.transactions||[]).filter((entry:any)=>entry.type==="lesson_reward"&&entry.direction==="credit").reduce((sum:number,entry:any)=>sum+Number(entry.amount||0),0);
  const level=Math.floor(learningXp/300)+1;
  const activeDays=new Set(completed.map((item:any)=>item.completedAt?new Date(item.completedAt).toDateString():null).filter(Boolean)).size;
  const calendar=buildActivityCalendar(completed);
  const streak=data?.streak?.currentStreak||0;
  const assignedChores=(data?.chores||[]).filter((chore:any)=>chore.status==="Assigned").length;
  const completionData=[{name:"Completed",value:totalPercent},{name:"Remaining",value:100-totalPercent}];
  const greetingName=user?.name?.split(" ")[0]||"there";
  return <DashboardLayout role="child"><div className="dashboard-theme--child">
    <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
      <div><p className="text-xs font-bold uppercase tracking-[.2em] text-[#A65B18]">Your learning space</p><h1 className="mt-1 text-[28px] font-black tracking-tight text-[#202020] sm:text-3xl">Hey, {greetingName}! <span aria-hidden="true">✦</span></h1><p className="mt-1 text-sm text-[#666]">Small steps today make big dreams possible.</p></div>
      <Link to="/child/rewards" className="inline-flex min-h-10 items-center gap-2 rounded-xl border-2 border-[#202020] bg-white px-3 text-sm font-bold shadow-[2px_2px_0_#202020]"><Trophy size={16}/> My achievements</Link>
    </div>
    {error&&<div className="mb-5"><StatePanel kind="error" title="Couldn't load your dashboard" message={error}/></div>}
    {loading?<div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_300px]"><div className="space-y-4"><div className="h-48 animate-pulse rounded-3xl bg-white"/><div className="grid gap-3 sm:grid-cols-2">{[1,2,3,4].map(n=><div key={n} className="h-24 animate-pulse rounded-2xl bg-white"/>)}</div></div><div className="h-[420px] animate-pulse rounded-3xl bg-white"/></div>:data&&<div className="grid items-start gap-5 xl:grid-cols-[minmax(0,1fr)_300px]">
      <div className="min-w-0 space-y-4">
        <motion.section initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} className="relative overflow-hidden rounded-[26px] border-2 border-[#202020] bg-[#FFD45C] p-5 shadow-[5px_5px_0_#202020] sm:p-7">
          <div aria-hidden="true" className="absolute -right-7 -top-8 h-36 w-36 rounded-full border-[18px] border-white/35"/>
          <div aria-hidden="true" className="absolute bottom-3 right-[38%] h-5 w-5 rotate-12 rounded-md bg-[#F28C28]"/>
          <div className="relative grid items-center gap-4 sm:grid-cols-[minmax(0,1fr)_110px]">
            <div><div className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#202020] bg-white px-3 py-1 text-xs font-bold"><Flame size={14} className="fill-[#F28C28] text-[#F28C28]"/>{streak?`${streak} day streak — keep it glowing!`:"Start a streak with one lesson today!"}</div>
              <h2 className="mt-3 max-w-xl text-2xl font-black leading-tight text-[#202020] sm:text-[30px]">Your next smart money move is waiting.</h2><p className="mt-2 max-w-lg text-sm leading-6 text-[#443A2D]">Learn something new, earn virtual rewards, and watch your progress grow.</p>
            </div>
            <motion.div animate={{y:[0,-5,0],rotate:[0,2,0]}} transition={{duration:3,repeat:Infinity,ease:"easeInOut"}} className="mx-auto grid h-24 w-24 place-items-center rounded-[28px] border-2 border-[#202020] bg-white text-5xl shadow-[3px_3px_0_#202020] sm:h-28 sm:w-28">🌱</motion.div>
          </div>
        </motion.section>
        <div className="grid grid-cols-2 gap-3 2xl:grid-cols-4">
          <StatCard theme="child" label="Learning XP" value={formatCoins(learningXp)} detail="Earned through completed lessons" icon={Sparkles} color="#FFF0BF"/>
          <StatCard theme="child" label="Learning level" value={`Level ${level}`} detail={`${formatCoins(learningXp%300)} / 300 to next level`} icon={Star} color="#C9E1FA"/>
          <StatCard theme="child" label="Daily streak" value={`${streak} ${streak===1?"day":"days"}`} detail={streak?"Amazing consistency!":"One lesson starts it"} icon={Flame} color="#F5B4B4"/>
          <StatCard theme="child" label="Lessons finished" value={completed.length} detail="Your learning journey" icon={BadgeCheck} color="#FFF0BF"/>
        </div>
        <div className="grid gap-4 2xl:grid-cols-[1.08fr_.92fr]">
          <section className="rounded-2xl border-2 border-[#202020] bg-white p-5 shadow-[4px_4px_0_#202020] sm:p-6">
            <div className="flex items-start justify-between gap-3"><div><p className="text-[11px] font-bold uppercase tracking-[.16em] text-[#777]">Pick up where you left off</p><h2 className="mt-1 text-lg font-black text-[#202020]">Your course progress</h2></div><span className="grid h-10 w-10 place-items-center rounded-xl border-2 border-[#202020] bg-[#C9E1FA]"><BookOpen size={19}/></span></div>
            {selectedCourse?<><div className="mt-5 flex items-center justify-between gap-3"><div><p className="font-bold text-[#202020]">{selectedCourse.title}</p><p className="mt-1 text-xs text-[#666]">{courseDone} of {courseLessons.length} lessons complete</p></div><span className="text-xl font-black text-[#202020]">{coursePercent}%</span></div><div className="mt-3 h-3 overflow-hidden rounded-full border border-[#202020] bg-[#F1F1ED]"><motion.div initial={{width:0}} animate={{width:`${coursePercent}%`}} transition={{duration:.8}} className="h-full rounded-full bg-[#F28C28]"/></div><div className="mt-5 flex flex-wrap items-center justify-between gap-3"><p className="text-xs text-[#666]">{totalPercent}% overall academy completion</p>{challenge?<Link to={`/child/academy/lessons/${challenge._id}`} className="inline-flex min-h-10 items-center gap-2 rounded-xl border-2 border-[#202020] bg-[#FFD45C] px-4 text-sm font-black text-[#202020] transition hover:-translate-y-0.5">Continue learning <ArrowRight size={16}/></Link>:<Link to={`/child/academy/tracks/${selectedCourse.trackId}`} className="inline-flex min-h-10 items-center gap-2 rounded-xl border-2 border-[#202020] bg-[#FFD45C] px-4 text-sm font-black text-[#202020]">Review your track <ArrowRight size={16}/></Link>}</div></>:<StatePanel kind="empty" title="Your first course is ready" message="Explore the Financial Academy to find a learning track that fits you."/>}
          </section>
          <section className="relative overflow-hidden rounded-2xl border-2 border-[#202020] bg-[#C9E1FA] p-5 shadow-[4px_4px_0_#202020] sm:p-6">
            <div aria-hidden="true" className="absolute -right-5 -top-6 h-24 w-24 rounded-full border-[12px] border-white/45"/>
            <div className="relative"><div className="flex items-center justify-between"><span className="rounded-full border-2 border-[#202020] bg-white px-3 py-1 text-[10px] font-black uppercase tracking-wider">Today's challenge</span><Sparkles size={20}/></div>
              <h2 className="mt-5 text-xl font-black text-[#202020]">{challenge?.title||"Your next lesson"}</h2><p className="mt-2 min-h-10 text-sm leading-5 text-[#424B54]">{challenge?.description||(allLessons.length?"You’ve completed every lesson currently available. Check back when new lessons are added.":"A quick activity to help you practice smart money habits.")}</p>
              {challenge?<div className="mt-5 flex items-center justify-between gap-3"><span className="inline-flex items-center gap-1.5 text-sm font-bold"><Sparkles size={15}/> Up to {formatCoins(challenge.rewardPoints)} XP</span><Link to={`/child/academy/lessons/${challenge._id}`} className="inline-flex min-h-10 items-center gap-2 rounded-xl border-2 border-[#202020] bg-[#F28C28] px-4 text-sm font-black text-[#202020] shadow-[2px_2px_0_#202020] hover:translate-y-0.5 hover:shadow-none">Play <ArrowRight size={16}/></Link></div>:<Link to="/child/academy" className="mt-5 inline-flex items-center gap-2 text-sm font-black underline underline-offset-4">Browse academy <ArrowRight size={16}/></Link>}
            </div>
          </section>
        </div>
        <div className="grid gap-4 2xl:grid-cols-[.8fr_1.2fr]">
          <section className="rounded-2xl border-2 border-[#202020] bg-white p-5 shadow-[4px_4px_0_#202020] sm:p-6">
            <div className="flex items-start justify-between"><div><p className="text-[11px] font-bold uppercase tracking-[.16em] text-[#777]">Your progress</p><h2 className="mt-1 text-lg font-black">Learning efficiency</h2></div><ChartNoAxesCombined size={19}/></div>
            <div className="mt-3 flex items-center gap-4">
              <div className="h-32 w-32 shrink-0"><ResponsiveContainer width="100%" height="100%"><RechartsPieChart><Pie data={completionData} dataKey="value" innerRadius={38} outerRadius={56} startAngle={90} endAngle={-270} stroke="none"><Cell fill="#F28C28"/><Cell fill="#F1F1ED"/></Pie><Tooltip formatter={(value)=>`${value}%`}/></RechartsPieChart></ResponsiveContainer></div>
              <div className="space-y-3"><div><p className="text-2xl font-black">{totalPercent}%</p><p className="text-xs text-[#666]">Overall completion</p></div><div><p className="font-bold">{activeDays} active {activeDays===1?"day":"days"}</p><p className="text-xs text-[#666]">{completed.length} completed activities</p></div></div>
            </div>
            <p className="mt-2 border-t border-dashed border-[#DDD] pt-3 text-[11px] leading-5 text-[#777]">Quiz accuracy will appear here when answer-attempt history is available.</p>
          </section>
          <section className="rounded-2xl border-2 border-[#202020] bg-[#F5B4B4] p-5 shadow-[4px_4px_0_#202020] sm:p-6">
            <div className="flex items-center justify-between"><div><p className="text-[11px] font-bold uppercase tracking-[.16em] text-[#5B3434]">Little wins count</p><h2 className="mt-1 text-lg font-black text-[#202020]">Your money garden</h2></div><Sprout size={24}/></div>
            <div className="mt-4 grid grid-cols-3 gap-2">
              <Link to="/child/wallet" className="rounded-xl border-2 border-[#202020] bg-white/80 p-3 text-center transition hover:-translate-y-0.5"><Coins size={19} className="mx-auto"/><p className="mt-2 text-[10px] font-bold">Wallet</p><p className="mt-1 text-xs font-black">{formatCoins(data.wallet?.availableBalance)}</p></Link>
              <Link to="/child/savings" className="rounded-xl border-2 border-[#202020] bg-white/80 p-3 text-center transition hover:-translate-y-0.5"><PiggyBank size={19} className="mx-auto"/><p className="mt-2 text-[10px] font-bold">Goals</p><p className="mt-1 text-xs font-black">{data.goals.length} active</p></Link>
              <Link to="/child/chores" className="rounded-xl border-2 border-[#202020] bg-white/80 p-3 text-center transition hover:-translate-y-0.5"><ClipboardCheck size={19} className="mx-auto"/><p className="mt-2 text-[10px] font-bold">Chores</p><p className="mt-1 text-xs font-black">{assignedChores} to do</p></Link>
            </div>
          </section>
        </div>
      </div>
      <aside className="space-y-4">
        <section className="rounded-2xl border-2 border-[#202020] bg-white p-5 shadow-[4px_4px_0_#202020]">
            <div className="flex items-start justify-between"><div><p className="text-[11px] font-bold uppercase tracking-[.16em] text-[#777]">{new Date().toLocaleDateString(undefined,{month:"long",year:"numeric"})}</p><h2 className="mt-1 text-lg font-black">Monthly activity</h2></div><CalendarDays size={20}/></div>
          <div className="mt-4 grid grid-cols-7 gap-y-2 text-center">
            {["S","M","T","W","T","F","S"].map((day,index)=><span key={`${day}-${index}`} className="pb-1 text-[10px] font-bold text-[#888]">{day}</span>)}
            {calendar.map((day:any,index:number)=>day? <span key={index} title={day.active?"Completed a lesson":`Day ${day.date}`} className={`mx-auto grid h-7 w-7 place-items-center rounded-full text-[10px] font-bold ${day.today?"border-2 border-[#202020] bg-[#FFD45C] text-[#202020]":day.active?"bg-[#F28C28] text-[#202020]":"text-[#777]"}`}>{day.date}</span>:<span key={index}/>)}
          </div>
          <div className="mt-4 flex items-center justify-between rounded-xl bg-[#FFF0BF] px-3 py-2.5"><span className="inline-flex items-center gap-2 text-xs font-bold"><Flame size={15} className="text-[#F28C28]"/> Current streak</span><span className="text-sm font-black">{streak} {streak===1?"day":"days"}</span></div>
        </section>
        <section className="rounded-2xl border-2 border-[#202020] bg-[#FFF0BF] p-5 shadow-[4px_4px_0_#202020]">
          <div className="flex items-center justify-between"><div><p className="text-[11px] font-bold uppercase tracking-[.16em] text-[#765A25]">Grow together</p><h2 className="mt-1 text-lg font-black text-[#202020]">Family leaderboard</h2></div><Trophy size={20}/></div>
          <div className="mt-4 rounded-xl border-2 border-dashed border-[#BDA95F] bg-white/60 p-4 text-center"><div className="mx-auto grid h-10 w-10 place-items-center rounded-full bg-white"><Users size={19}/></div><p className="mt-2 text-sm font-bold text-[#202020]">Your family's learning board</p><p className="mt-1 text-xs leading-5 text-[#6D654A]">Family rankings aren't available through the current child data access. Your own streak and progress are always shown here.</p></div>
          <div className="mt-3 flex items-center justify-between rounded-xl border border-[#202020]/10 bg-white/70 p-3"><div className="flex items-center gap-2"><ProfileAvatar name={user?.name||"Y"} role="child" size="sm"/><span className="text-xs font-bold">{greetingName}</span></div><span className="text-xs font-black">Rank —</span></div>
        </section>
        <Card className="border-2 border-[#202020] bg-[#C9E1FA] p-5 shadow-[4px_4px_0_#202020]"><div className="flex items-center gap-2"><Target size={19}/><h2 className="font-black">A tiny tip</h2></div><p className="mt-2 text-xs leading-5 text-[#3D4D5C]">A little saving, a little learning, and a little patience can help big goals grow.</p><Link to="/child/savings" className="mt-3 inline-flex items-center gap-1 text-xs font-black underline underline-offset-4">See your goals <ArrowRight size={14}/></Link></Card>
      </aside>
    </div>}
  </div></DashboardLayout>;
}

function ChildWallet(){
  const [summary,setSummary]=useState<any>(null);const [transactions,setTransactions]=useState<any[]>([]);
  useEffect(()=>{Promise.all([api.get("/wallet/summary"),api.get("/wallet/transactions")]).then(([s,t])=>{setSummary(s.data);setTransactions(t.data.transactions)}).catch(()=>{})},[]);
  return <DashboardLayout role="child"><h1 className="text-3xl font-bold">My virtual wallet</h1><div className="mt-6 grid gap-4 sm:grid-cols-3"><StatCard label="Available" value={summary?.availableBalance??"—"} icon={Coins} color="#F6C85F"/><StatCard label="Saved" value={summary?.savedBalance??"—"} icon={PiggyBank} color="#A9D5E8"/><StatCard label="Total earned" value={summary?.totalEarned??"—"} icon={TrendingUp} color="#B8D9A8"/></div><Card className="mt-6 p-6"><h2 className="text-xl font-bold">Transaction history</h2><div className="mt-4 divide-y">{transactions.map(t=><div key={t._id} className="flex justify-between py-4"><div><p className="font-bold">{t.description}</p><p className="text-sm text-[#75847B]">{t.type}</p></div><p className={`font-bold ${t.direction==="credit"?"text-[#3B8B68]":"text-red-600"}`}>{t.direction==="credit"?"+":"-"}{t.amount}</p></div>)}</div></Card></DashboardLayout>;
}

function ChildChores(){
  const [chores,setChores]=useState<any[]>([]);const [error,setError]=useState("");
  const load=()=>api.get("/chores").then(r=>setChores(r.data.chores)).catch(e=>setError(e?.response?.data?.message||"Unable to load chores"));
  useEffect(()=>{load()},[]);
  const submit=async(id:string)=>{try{await api.post(`/chores/${id}/submit`,{submissionDetails:"I completed this chore."});load()}catch(e:any){setError(e?.response?.data?.message||"Unable to submit")}};
  return <DashboardLayout role="child"><h1 className="text-3xl font-bold">My chores</h1>{error&&<p className="mt-4 rounded-xl bg-red-50 p-3 text-red-700">{error}</p>}<div className="mt-6 grid gap-4 md:grid-cols-2">{chores.map(c=><Card key={c._id} className="p-6"><div className="flex justify-between"><h2 className="text-xl font-bold">{c.title}</h2><Trophy className="text-[#F6C85F]" /></div><p className="mt-3 text-[#75847B]">{c.description}</p><p className="mt-4 font-bold text-[#3B8B68]">{c.rewardAmount} virtual coins</p><button disabled={c.status==="Submitted"||c.status==="Approved"} onClick={()=>submit(c._id)} className="mt-5 w-full rounded-xl bg-[#174C3C] py-3 font-bold text-white disabled:bg-[#DDE4DD]">{c.status==="Approved"?"Approved":c.status==="Submitted"?"Waiting for parent":"Mark complete"}</button></Card>)}</div></DashboardLayout>;
}

function ChildSavings(){
  const [goals,setGoals]=useState<any[]>([]);const [error,setError]=useState("");const [show,setShow]=useState(false);
  const load=()=>api.get("/savings/goals").then(r=>setGoals(r.data.goals)).catch(e=>setError(e?.response?.data?.message||"Unable to load goals"));
  useEffect(()=>{load()},[]);
  const create=async(e:FormEvent<HTMLFormElement>)=>{e.preventDefault();const f=new FormData(e.currentTarget);try{await api.post("/savings/goals",{title:String(f.get("title")),description:String(f.get("description")),targetAmount:Number(f.get("targetAmount")),targetDate:String(f.get("targetDate")),icon:"piggy-bank"});setShow(false);load()}catch(e:any){setError(e?.response?.data?.message||"Unable to create goal")}};
  const move=async(id:string,kind:"deposit"|"withdraw")=>{const raw=window.prompt(kind==="deposit"?"How many coins to deposit?":"How many coins to withdraw?","100");if(!raw)return;try{await api.post(`/savings/goals/${id}/${kind}`,{amount:Number(raw)});load()}catch(e:any){setError(e?.response?.data?.message||"Unable to update savings")}};
  return <DashboardLayout role="child"><div className="flex justify-between"><h1 className="text-3xl font-bold">My savings goals</h1><button onClick={()=>setShow(true)} className="rounded-xl bg-[#174C3C] px-4 py-2.5 text-sm font-bold text-white">New goal</button></div>{error&&<p className="mt-4 rounded-xl bg-red-50 p-3 text-red-700">{error}</p>}<div className="mt-6 grid gap-5 md:grid-cols-2">{goals.map(g=><Card key={g._id} className="p-6"><PiggyBank className="text-[#3B8B68]" size={32}/><h2 className="mt-4 text-xl font-bold">{g.title}</h2><p className="mt-1 text-sm text-[#75847B]">{g.description}</p><div className="mt-5 flex justify-between text-sm"><span>{g.currentAmount} saved</span><span>{g.targetAmount} target</span></div><div className="mt-2 h-3 rounded-full bg-[#E7E9E1]"><div className="h-3 rounded-full bg-[#3B8B68]" style={{width:`${Math.min(100,g.currentAmount/g.targetAmount*100)}%`}}/></div><div className="mt-5 flex gap-2"><button onClick={()=>move(g._id,"deposit")} className="flex-1 rounded-lg bg-[#174C3C] py-2.5 text-sm font-bold text-white">Add coins</button><button onClick={()=>move(g._id,"withdraw")} className="rounded-lg border px-4 py-2.5 text-sm font-bold">Withdraw</button></div></Card>)}</div>{show&&<div className="fixed inset-0 z-[60] grid place-items-center bg-[#20352D]/40 p-5"><Card className="w-full max-w-md p-6"><div className="flex justify-between"><h2 className="text-xl font-bold">Create savings goal</h2><button onClick={()=>setShow(false)}><X/></button></div><form onSubmit={create} className="mt-5 space-y-4"><Field label="Goal title" name="title" required/><Field label="Description" name="description"/><Field label="Target coins" name="targetAmount" type="number" required/><Field label="Target date" name="targetDate" type="date"/><button className="w-full rounded-xl bg-[#174C3C] py-3 font-bold text-white">Create goal</button></form></Card></div>}</DashboardLayout>;
}

function Academy(){
  const [tracks,setTracks]=useState<any[]>([]);
  useEffect(()=>{api.get("/academy/tracks").then(r=>setTracks(r.data.tracks)).catch(()=>{})},[]);
  return <DashboardLayout role="child"><h1 className="text-3xl font-bold">Financial Literacy Academy</h1><p className="mt-2 text-[#75847B]">Choose a learning path and grow your money confidence.</p><div className="mt-6 grid gap-5 md:grid-cols-3">{tracks.map((t,i)=><Card key={t._id} className="p-6"><div className="grid h-12 w-12 place-items-center rounded-2xl" style={{background:i===0?"#B8D9A8":i===1?"#A9D5E8":"#F6C85F"}}><GraduationCap/></div><h2 className="mt-5 text-xl font-bold">{t.title}</h2><p className="mt-2 text-sm leading-6 text-[#75847B]">{t.description}</p><Link to={`/child/academy/tracks/${t._id}`} className="mt-5 inline-flex items-center gap-2 font-bold text-[#3B8B68]">Explore track <ArrowRight size={16}/></Link></Card>)}</div>{!tracks.length&&<Card className="mt-6 p-8 text-[#75847B]">No published tracks are available yet. Run the database seed script to load the demo curriculum.</Card>}</DashboardLayout>;
}
function AcademyTrack(){
  const {trackId}=useParams();const [courses,setCourses]=useState<any[]>([]);
  useEffect(()=>{api.get(`/academy/courses?trackId=${trackId}`).then(r=>setCourses(r.data.courses)).catch(()=>setCourses([]))},[trackId]);
  return <DashboardLayout role="child"><Link to="/child/academy" className="text-sm font-bold text-[#3B8B68]">← Academy</Link><h1 className="mt-3 text-3xl font-bold">Learning track</h1><div className="mt-6 grid gap-5">{courses.map(c=><Card key={c._id} className="p-6"><h2 className="text-xl font-bold">{c.title}</h2><p className="mt-2 text-[#75847B]">{c.description}</p>{c.lessons?.map((l:any)=><Link key={l._id} to={`/child/academy/lessons/${l._id}`} className="mt-5 inline-flex items-center gap-2 font-bold text-[#3B8B68]">{l.title} <ArrowRight size={16}/></Link>)}</Card>)}</div>{!courses.length&&<Card className="mt-6 p-8 text-[#75847B]">Run <strong>npm run seed</strong> to load demo courses and lessons.</Card>}</DashboardLayout>;
}
function LessonPlayer(){
  const {lessonId}=useParams();
  const [answer,setAnswer]=useState("");const [feedback,setFeedback]=useState("");
  useEffect(()=>{if(lessonId){api.get(`/academy/lessons/${lessonId}`).catch(()=>{});api.post(`/academy/lessons/${lessonId}/start`).catch(()=>{})}},[lessonId]);
  const [step,setStep]=useState(0); const steps=["Hook","Concept","Try It","Check","Apply","Celebrate"];
  const submitAnswer=async()=>{setFeedback(answer==="Lunch"?"Correct! Food is a need.":"Try again: focus on something your body needs.");};
  const complete=async()=>{try{if(lessonId){await api.post(`/academy/lessons/${lessonId}/complete`)}setFeedback("Lesson progress submitted.")}catch{setFeedback("Unable to complete the lesson.")}};
  return <DashboardLayout role="child"><Card className="mx-auto max-w-3xl p-6 md:p-10"><div className="h-2 rounded-full bg-[#E7E9E1]"><div className="h-2 rounded-full bg-[#3B8B68] transition-all" style={{width:`${(step+1)/steps.length*100}%`}}/></div><p className="mt-5 text-sm font-bold text-[#3B8B68]">Step {step+1} of {steps.length} · {steps[step]}</p>{step<3?<><h1 className="mt-3 text-3xl font-bold">{steps[step]==="Try It"?"Which item is usually a need?":"The Money Garden"}</h1>{steps[step]==="Try It"?<div className="mt-6 space-y-3">{["Lunch","New toy","Concert ticket"].map(a=><button key={a} onClick={()=>setAnswer(a)} className={`w-full rounded-xl border p-4 text-left font-bold ${answer===a?"border-[#3B8B68] bg-[#F7FBF7]":"border-[#E7E9E1]"}`}>{a}</button>)}</div>:<p className="mt-5 leading-8 text-[#75847B]">{steps[step]==="Hook"?"Imagine planting a seed for a future goal.":"Needs keep us safe; wants make life fun. Planning the difference helps you make wise choices."}</p>}<button onClick={()=>step===2?submitAnswer():setStep(step+1)} className="mt-6 rounded-xl bg-[#174C3C] px-6 py-3 font-bold text-white">Continue</button></>:<><h1 className="mt-3 text-3xl font-bold">{step===3?"Check your choice":"Great work!"}</h1><p className="mt-5 text-[#75847B]">{feedback||"Think of one need and one want you can plan for this week."}</p>{step===3&&<button onClick={()=>{submitAnswer();setStep(4)}} className="mt-6 rounded-xl bg-[#174C3C] px-6 py-3 font-bold text-white">Check answer</button>}{step>=4&&<button onClick={async()=>{await complete();setStep(5)}} className="mt-6 rounded-xl bg-[#174C3C] px-6 py-3 font-bold text-white">Celebrate & finish</button>}</>}</Card></DashboardLayout>;
}

function Investments(){
  const [assets,setAssets]=useState<any[]>([]);const [portfolio,setPortfolio]=useState<any>(null);const [error,setError]=useState("");
  const load=()=>Promise.all([api.get("/investments/assets"),api.get("/investments/portfolio")]).then(([a,p])=>{setAssets(a.data.assets);setPortfolio(p.data.portfolio)}).catch(e=>setError(e?.response?.data?.message||"Unable to load simulator"));
  useEffect(()=>{load()},[]);
  const order=async(assetId:string,orderType:"buy"|"sell")=>{const raw=window.prompt(`How many units to ${orderType}?`,"1");if(!raw)return;try{await api.post("/investments/orders",{assetId,orderType,quantity:Number(raw),idempotencyKey:`ui-${crypto.randomUUID()}`});load()}catch(e:any){setError(e?.response?.data?.message||"Unable to place order")}};
  return <DashboardLayout role="child"><div className="flex flex-wrap justify-between gap-3"><div><p className="text-sm font-bold text-[#3B8B68]">Simulation Only</p><h1 className="text-3xl font-bold">Virtual Investment Lab</h1></div><Card className="px-5 py-3"><p className="text-xs text-[#75847B]">Virtual cash</p><p className="text-xl font-bold">{portfolio?.virtualCashBalance??"—"} coins</p></Card></div><p className="mt-4 rounded-xl bg-[#FFF8DF] p-4 text-sm text-[#75847B]"><strong>Disclaimer:</strong> No real money or investments. Prices are fictional educational mock data.</p>{error&&<p className="mt-4 rounded-xl bg-red-50 p-3 text-red-700">{error}</p>}<div className="mt-6 grid gap-4 md:grid-cols-3">{assets.map(a=><Card key={a._id} className="p-5"><div className="flex justify-between"><div><p className="text-sm font-bold text-[#75847B]">{a.category}</p><h2 className="mt-1 text-xl font-bold">{a.name}</h2></div><span className="rounded-full bg-[#F7F8F3] px-3 py-1 text-sm font-bold">{a.symbol}</span></div><p className="mt-3 text-sm leading-6 text-[#75847B]">{a.description}</p><p className="mt-4 font-bold text-[#3B8B68]">{a.educationalPriceData?.at(-1)||0} virtual coins</p><div className="mt-5 grid grid-cols-2 gap-2"><button onClick={()=>order(a._id,"buy")} className="rounded-lg bg-[#174C3C] py-2.5 text-sm font-bold text-white">Buy</button><button onClick={()=>order(a._id,"sell")} className="rounded-lg border py-2.5 text-sm font-bold">Sell</button></div></Card>)}</div></DashboardLayout>;
}

function Rewards(){
  const [data,setData]=useState<any>(null);useEffect(()=>{api.get("/achievements").then(r=>setData(r.data)).catch(()=>setData(null))},[]);
  return <DashboardLayout role="child"><h1 className="text-3xl font-bold">Achievements & rewards</h1><div className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-3">{(data?.badges||[]).map((b:any)=>{const earned=(data?.earned||[]).some((e:any)=>e.badgeId===b._id);return <Card key={b._id} className="p-6"><div className={`grid h-16 w-16 place-items-center rounded-2xl ${earned?"bg-[#F6C85F]":"bg-[#E7E9E1] text-[#75847B]"}`}><Trophy/></div><h2 className="mt-4 text-xl font-bold">{b.title}</h2><p className="mt-2 text-sm text-[#75847B]">{b.description}</p><p className="mt-4 text-sm font-bold text-[#3B8B68]">{earned?"Earned":"Keep going"}</p></Card>})}</div>{!data&&<Card className="mt-6 p-8 text-[#75847B]">Achievements will appear after the demo data is seeded.</Card>}</DashboardLayout>;
}

function ChildProfile(){
  const {user}=useAuth();return <DashboardLayout role="child"><Card className="max-w-3xl p-8"><div className="flex items-center gap-5"><div className="grid h-20 w-20 place-items-center rounded-[1.5rem] bg-[#B8D9A8]/50 text-4xl">🌱</div><div><h1 className="text-3xl font-bold">{user?.name}</h1><p className="mt-1 text-[#75847B]">Pocket-Wise learner</p></div></div><div className="mt-8 grid gap-4 sm:grid-cols-3"><StatCard label="Learning" value="Growing" icon={GraduationCap}/><StatCard label="Streak" value="Active" icon={Trophy}/><StatCard label="Role" value="Child" icon={BadgeCheck}/></div></Card></DashboardLayout>;
}

function Notifications(){
  const [notifications,setNotifications]=useState<any[]>([]);
  useEffect(()=>{api.get("/notifications").then(r=>setNotifications(r.data.notifications)).catch(()=>setNotifications([]))},[]);
  const markRead=async(id:string)=>{await api.post(`/notifications/${id}/read`);setNotifications(v=>v.map(n=>n._id===id?{...n,isRead:true}:n))};
  return <PublicLayout><section className="mx-auto max-w-3xl px-5 py-12"><h1 className="text-3xl font-bold text-[#174C3C]">Notifications</h1><div className="mt-6 space-y-3">{notifications.map(n=><Card key={n._id} className={`p-5 ${n.isRead?"":"border-[#3B8B68]"}`}><div className="flex items-start justify-between gap-4"><div><h2 className="font-bold">{n.title}</h2><p className="mt-1 text-sm text-[#75847B]">{n.message}</p></div>{!n.isRead&&<button onClick={()=>markRead(n._id)} className="text-sm font-bold text-[#3B8B68]">Mark read</button>}</div></Card>)}</div>{!notifications.length&&<Card className="mt-6 p-8 text-center text-[#75847B]">You’re all caught up.</Card>}</section></PublicLayout>;
}

function StaticPage({title,children}:{title:string;children:ReactNode}){return <PublicLayout><PageHero eyebrow="Pocket-Wise" title={title} text="Clear information for families using the Pocket-Wise platform."/><section className="mx-auto max-w-3xl px-5 py-12"><Card className="p-8 text-[#75847B]"><div className="space-y-5 leading-8">{children}</div></Card></section></PublicLayout>}

function Onboarding(){return <PublicLayout><PageHero eyebrow="Welcome" title="Let’s set up your money journey" text="Follow a few short steps to personalize Pocket-Wise."/><section className="mx-auto max-w-3xl px-5 pb-16"><Card className="p-8"><div className="flex items-center gap-3 text-sm font-bold"><span className="grid h-8 w-8 place-items-center rounded-full bg-[#174C3C] text-white">1</span><span>Family profile</span><span className="h-px flex-1 bg-[#E7E9E1]"/></div><p className="mt-5 text-[#75847B]">Parent accounts can add children from the family management page. Child accounts can create their first savings goal from the dashboard.</p><div className="mt-6 flex gap-3"><Link to="/parent/children" className="rounded-xl bg-[#174C3C] px-5 py-3 font-bold text-white">Parent setup</Link><Link to="/child/savings" className="rounded-xl border px-5 py-3 font-bold">Child setup</Link></div></Card></section></PublicLayout>}

export default function App() {
  return <Routes>
    <Route path="/" element={<Landing />} />
    <Route path="/how-it-works" element={<HowItWorks />} />
    <Route path="/login" element={<AuthPage mode="login" />} />
    <Route path="/register" element={<AuthPage mode="register" />} />
    <Route path="/onboarding" element={<Onboarding />} />

    <Route path="/parent/dashboard" element={<Protected role="parent"><ParentDashboard /></Protected>} />
    <Route path="/parent/children" element={<Protected role="parent"><ParentChildren /></Protected>} />
    <Route path="/parent/children/:childId" element={<Protected role="parent"><ParentChildDetail /></Protected>} />
    <Route path="/parent/chores" element={<Protected role="parent"><ParentChores /></Protected>} />
    <Route path="/parent/allowance" element={<Protected role="parent"><ParentAllowance /></Protected>} />
    <Route path="/parent/controls" element={<Protected role="parent"><ParentControls /></Protected>} />
    <Route path="/parent/analytics" element={<Protected role="parent"><ParentAnalytics /></Protected>} />

    <Route path="/child/dashboard" element={<Protected role="child"><ChildDashboard /></Protected>} />
    <Route path="/child/wallet" element={<Protected role="child"><ChildWallet /></Protected>} />
    <Route path="/child/chores" element={<Protected role="child"><ChildChores /></Protected>} />
    <Route path="/child/savings" element={<Protected role="child"><ChildSavings /></Protected>} />
    <Route path="/child/academy" element={<Protected role="child"><Academy /></Protected>} />
    <Route path="/child/academy/tracks/:trackId" element={<Protected role="child"><AcademyTrack /></Protected>} />
    <Route path="/child/academy/lessons/:lessonId" element={<Protected role="child"><LessonPlayer /></Protected>} />
    <Route path="/child/investments" element={<Protected role="child"><Investments /></Protected>} />
    <Route path="/child/rewards" element={<Protected role="child"><Rewards /></Protected>} />
    <Route path="/child/profile" element={<Protected role="child"><ChildProfile /></Protected>} />

    <Route path="/notifications" element={<Notifications />} />
    <Route path="/about" element={<StaticPage title="About Pocket-Wise"><p>Pocket-Wise is an educational financial literacy platform designed for children and supervised by their parents or guardians.</p><p>Our mission is to make responsible money habits approachable, practical, and joyful.</p></StaticPage>} />
    <Route path="/privacy" element={<StaticPage title="Privacy"><p>Pocket-Wise minimizes collection of personal information and protects child accounts through parent-controlled family memberships.</p><p>Passwords and PINs are hashed, sessions use secure HTTP-only cookies, and family data is isolated through authorization checks.</p></StaticPage>} />
    <Route path="/terms" element={<StaticPage title="Terms"><p>All coins, balances, rewards, savings, and investment activity in Pocket-Wise are virtual simulations.</p><p>No real money is stored, transferred, or invested through the platform.</p></StaticPage>} />
    <Route path="/contact" element={<StaticPage title="Contact"><p>For family support, privacy questions, or product feedback, contact your deployment’s support team.</p><p>Please do not send passwords, PINs, or sensitive financial information.</p></StaticPage>} />
    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes>;
}

