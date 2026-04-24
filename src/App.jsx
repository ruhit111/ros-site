import { useState, useEffect, useRef, useMemo } from "react";
import {
  ArrowUpRight, Check, Send, Clock, Users, Cpu, Inbox, BarChart3,
  ArrowLeft, Search, HelpCircle, Target, Shield, RotateCcw, TrendingUp, Mail,
  Calendar, DollarSign
} from "lucide-react";

const Linkedin = ({ size = 24, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
    <rect x="2" y="9" width="4" height="12"></rect>
    <circle cx="4" cy="4" r="2"></circle>
  </svg>
);

// ============================================================================
// CALENDLY POPUP HELPER
// ============================================================================
const CALENDLY_URL = "https://calendly.com/ruhitahmed111/30min";

function openCalendly(e) {
  if (e) e.preventDefault();
  if (typeof window !== "undefined" && window.Calendly && typeof window.Calendly.initPopupWidget === "function") {
    window.Calendly.initPopupWidget({ url: CALENDLY_URL });
  } else {
    // Fallback if the widget script hasn't loaded yet — open in new tab
    window.open(CALENDLY_URL, "_blank", "noopener,noreferrer");
  }
  return false;
}

// ============================================================================
// ROUTER
// ============================================================================
function useRouter() {
  const [route, setRoute] = useState(() => {
    if (typeof window === "undefined") return "home";
    const hash = window.location.hash.replace("#/", "").replace("#", "");
    return hash || "home";
  });

  useEffect(() => {
    const onHashChange = () => {
      const hash = window.location.hash.replace("#/", "").replace("#", "");
      setRoute(hash || "home");
      window.scrollTo(0, 0);
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  const navigate = (path) => {
    window.location.hash = path === "home" ? "" : `/${path}`;
    window.scrollTo(0, 0);
  };

  return { route, navigate };
}

// ============================================================================
// MAIN APP
// ============================================================================
export default function App() {
  const { route, navigate } = useRouter();

  // Load Calendly widget (CSS + JS) once on mount
  useEffect(() => {
    if (typeof document === "undefined") return;
    // Skip if already loaded
    if (document.getElementById("calendly-widget-css") && document.getElementById("calendly-widget-js")) return;

    if (!document.getElementById("calendly-widget-css")) {
      const link = document.createElement("link");
      link.id = "calendly-widget-css";
      link.rel = "stylesheet";
      link.href = "https://assets.calendly.com/assets/external/widget.css";
      document.head.appendChild(link);
    }
    if (!document.getElementById("calendly-widget-js")) {
      const script = document.createElement("script");
      script.id = "calendly-widget-js";
      script.src = "https://assets.calendly.com/assets/external/widget.js";
      script.async = true;
      document.body.appendChild(script);
    }
  }, []);

  return (
    <div style={{ background: "var(--black)", color: "var(--white)", minHeight: "100vh", fontFamily: "var(--body)" }}>
      <style>{STYLES}</style>
      <Nav route={route} navigate={navigate} />
      {route === "home" && <HomePage navigate={navigate} />}
      {route === "services" && <ServicesPage navigate={navigate} />}
      {route === "process" && <ProcessPage navigate={navigate} />}
      {route === "calculator" && <CalculatorPage navigate={navigate} />}
      {route === "faq" && <FAQPage navigate={navigate} />}
    </div>
  );
}

// ============================================================================
// NAV (shared)
// ============================================================================
function Nav({ route, navigate }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const goTo = (path) => { setMenuOpen(false); navigate(path); };

  return (
    <>
      <nav className="nav-wrap" style={{ position: "sticky", top: 0, zIndex: 50, background: "rgba(10,10,10,0.85)", backdropFilter: "blur(12px)", borderBottom: "1px solid var(--gray-dim)", padding: "16px 40px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <button onClick={() => goTo("home")} style={{ display: "flex", alignItems: "center", gap: 12, background: "none", border: "none", cursor: "pointer", padding: 0 }}>
          <div style={{ fontFamily: "var(--mono)", fontSize: 22, fontWeight: 700, letterSpacing: "-0.02em", color: "var(--white)" }}>
            R<span style={{ color: "var(--orange)" }}>O</span>S
          </div>
          <span className="nav-tagline" style={{ fontFamily: "var(--mono)", fontSize: 11, color: "var(--gray)", letterSpacing: "0.05em", paddingLeft: 12, borderLeft: "1px solid var(--gray-dim)" }}>
            Ruhit Outreach Solutions
          </span>
        </button>
        <div className="desktop-nav" style={{ gap: 32 }}>
          <button className={`nav-link ${route === "services" ? "active" : ""}`} onClick={() => goTo("services")}>Services</button>
          <button className={`nav-link ${route === "process" ? "active" : ""}`} onClick={() => goTo("process")}>Process</button>
          <button className={`nav-link ${route === "calculator" ? "active" : ""}`} onClick={() => goTo("calculator")}>Calculator</button>
          <button className={`nav-link ${route === "faq" ? "active" : ""}`} onClick={() => goTo("faq")}>FAQ</button>
        </div>
        <button type="button" onClick={openCalendly} className="btn-primary nav-cta-desktop" style={{ padding: "10px 20px", borderRadius: 4, textDecoration: "none", fontSize: 13, alignItems: "center", gap: 8, display: "inline-flex" }}>
          Book a free call <ArrowUpRight size={14} />
        </button>
        <button className="mobile-menu-btn" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu" style={{ display: "none", width: 40, height: 40, background: "transparent", border: "1px solid var(--gray-dim)", borderRadius: 4, cursor: "pointer", placeItems: "center", color: "var(--cyan)", padding: 0 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            <span style={{ width: 18, height: 2, background: "var(--cyan)", transition: "all 0.3s", transform: menuOpen ? "rotate(45deg) translate(4px,4px)" : "none" }}></span>
            <span style={{ width: 18, height: 2, background: "var(--cyan)", transition: "all 0.3s", opacity: menuOpen ? 0 : 1 }}></span>
            <span style={{ width: 18, height: 2, background: "var(--cyan)", transition: "all 0.3s", transform: menuOpen ? "rotate(-45deg) translate(4px,-4px)" : "none" }}></span>
          </div>
        </button>
      </nav>

      <div className={`mobile-backdrop ${menuOpen ? "open" : ""}`} onClick={() => setMenuOpen(false)}></div>
      <div className={`mobile-drawer ${menuOpen ? "open" : ""}`}>
        <button className="nav-item" onClick={() => goTo("services")}>Services</button>
        <button className="nav-item" onClick={() => goTo("process")}>Process</button>
        <button className="nav-item" onClick={() => goTo("calculator")}>Calculator</button>
        <button className="nav-item" onClick={() => goTo("faq")}>FAQ</button>
        <button type="button" onClick={(e) => { setMenuOpen(false); openCalendly(e); }} className="btn-primary" style={{ marginTop: 24, padding: "14px 20px", borderRadius: 4, textDecoration: "none", fontSize: 14, justifyContent: "center", display: "flex", alignItems: "center", gap: 8 }}>
          Book a free call <ArrowUpRight size={14} />
        </button>
      </div>
    </>
  );
}

// ============================================================================
// FOOTER (shared)
// ============================================================================
function Footer({ navigate }) {
  return (
    <footer className="footer-wrap" style={{ background: "var(--black)", color: "var(--white)", padding: "60px 40px 28px", borderTop: "1px solid var(--gray-dim)" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <div className="footer-grid" style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: 40, marginBottom: 56 }}>
          <div className="footer-brand">
            <div style={{ fontFamily: "var(--mono)", fontSize: 28, fontWeight: 700, letterSpacing: "-0.02em", marginBottom: 12 }}>
              R<span style={{ color: "var(--orange)" }}>O</span>S
            </div>
            <div style={{ fontFamily: "var(--mono)", fontSize: 12, color: "var(--cyan)", marginBottom: 20, letterSpacing: "0.05em" }}>
              Ruhit Outreach Solutions
            </div>
            <p style={{ color: "var(--gray)", fontSize: 13, maxWidth: 320, lineHeight: 1.7, fontStyle: "italic" }}>
              Building pipeline, not just sending emails.
            </p>
          </div>
          <div>
            <div style={{ fontFamily: "var(--mono)", fontSize: 10, textTransform: "uppercase", letterSpacing: "0.15em", color: "var(--green)", marginBottom: 18 }}>Explore</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 10, fontSize: 13 }}>
              {[["Services", "services"], ["Process", "process"], ["Calculator", "calculator"], ["FAQ", "faq"]].map(([label, path]) => (
                <button key={path} onClick={() => navigate(path)} style={{ color: "var(--white)", opacity: 0.8, background: "none", border: "none", cursor: "pointer", padding: 0, textAlign: "left", fontFamily: "var(--body)", fontSize: 13 }}>{label}</button>
              ))}
            </div>
          </div>
          <div>
            <div style={{ fontFamily: "var(--mono)", fontSize: 10, textTransform: "uppercase", letterSpacing: "0.15em", color: "var(--green)", marginBottom: 18 }}>Services</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 10, fontSize: 13 }}>
              {["Cold Email Systems", "B2B Outbound Growth", "AI Automation", "Done-For-You"].map(label => (
                <button key={label} onClick={() => navigate("services")} style={{ color: "var(--white)", opacity: 0.8, background: "none", border: "none", cursor: "pointer", padding: 0, textAlign: "left", fontFamily: "var(--body)", fontSize: 13 }}>{label}</button>
              ))}
            </div>
          </div>
          <div>
            <div style={{ fontFamily: "var(--mono)", fontSize: 10, textTransform: "uppercase", letterSpacing: "0.15em", color: "var(--green)", marginBottom: 18 }}>Connect</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 10, fontSize: 13 }}>
              <a href="https://www.linkedin.com/company/107543736/" target="_blank" rel="noopener noreferrer" style={{ color: "var(--cyan)", textDecoration: "none" }}>LinkedIn ↗</a>
              <a href="mailto:ruhitahmed111@gmail.com" style={{ color: "var(--cyan)", textDecoration: "none" }}>Email ↗</a>
            </div>
          </div>
        </div>
        <div className="footer-bottom" style={{ borderTop: "1px solid var(--gray-dim)", paddingTop: 24, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 16, fontFamily: "var(--mono)", fontSize: 11, color: "var(--gray)", letterSpacing: "0.05em" }}>
          <div>© 2026 Ruhit Outreach Solutions · All rights reserved</div>
          <div>Confidential · ROS · 2025–2026</div>
        </div>
      </div>
    </footer>
  );
}

function BackToHome({ navigate }) {
  return (
    <div style={{ marginBottom: 28 }}>
      <button onClick={() => navigate("home")} style={{ display: "inline-flex", alignItems: "center", gap: 8, color: "var(--gray)", fontFamily: "var(--mono)", fontSize: 12, textDecoration: "none", letterSpacing: "0.05em", background: "none", border: "none", cursor: "pointer", padding: 0 }}>
        <ArrowLeft size={14} /> BACK TO HOME
      </button>
    </div>
  );
}

// ============================================================================
// HOME PAGE
// ============================================================================
function HomePage({ navigate }) {
  const [sent, setSent] = useState(284719);
  const [meetings, setMeetings] = useState(127);
  const [calcLeads, setCalcLeads] = useState(250);
  const [calcValue, setCalcValue] = useState(3500);
  const [activeFaq, setActiveFaq] = useState(0);
  const [termLine, setTermLine] = useState(0);
  const [hoveredService, setHoveredService] = useState(null);

  useEffect(() => {
    const i = setInterval(() => {
      setSent((s) => s + Math.floor(Math.random() * 4) + 1);
      if (Math.random() > 0.65) setMeetings((m) => m + 1);
    }, 1600);
    return () => clearInterval(i);
  }, []);

  const termLines = [
    "> connecting to outbound-engine.ros",
    "> warming 14 domains...............[OK]",
    "> verifying 2,500 prospects.........[OK]",
    "> personalizing sequences...........[OK]",
    "> sending at human cadence..........[OK]",
    "> pipeline status: growing"
  ];

  useEffect(() => {
    if (termLine < termLines.length) {
      const t = setTimeout(() => setTermLine(termLine + 1), 600);
      return () => clearTimeout(t);
    }
  }, [termLine]);

  const services = [
    { icon: Inbox, title: "Cold Email Systems", tag: "01", desc: "Fix the infra before the copy. Domain setup, SPF/DKIM/DMARC, warm-up, deliverability monitoring. Then hand-crafted sequences that actually land in the primary inbox.", stats: ["8–12% reply rate", "<0.3% spam rate", "20+ sending accounts"] },
    { icon: Linkedin, title: "B2B Outbound Growth", tag: "02", desc: "Multi-channel outbound built around your ICP, not a lookalike list. LinkedIn sequences, email orchestration, and followups timed like a human who actually wants to help.", stats: ["35% connect rate", "Multi-touch cadence", "ICP-verified targeting"] },
    { icon: Cpu, title: "AI Automation", tag: "03", desc: "AI where it helps, humans where it matters. Automated research, intent signal tracking, smart personalization at scale. No GPT slop — sequences a human would actually send.", stats: ["10x research speed", "Intent-triggered sends", "Reply classification"] },
    { icon: BarChart3, title: "Done-For-You Pipeline", tag: "04", desc: "You hand us a calendar. We hand it back full. Strategy, stack, copy, sending, reply handling, reporting — the whole outbound engine, owned and operated.", stats: ["Full-stack managed", "Weekly reporting", "Your CRM integrated"] },
  ];

  const faqs = [
    { q: "How fast until we see replies?", a: "Usually 10–14 days from kickoff. The first week goes to domain warm-up and ICP tightening. We'd rather start slow and get replies that matter than blast fast and get spam complaints." },
    { q: "Won't cold outreach hurt our brand?", a: "Only if it's done badly. We send fewer, sharper emails than most — properly segmented, properly warmed, properly written. If it reads like spam, we haven't done our job." },
    { q: "What industries do you work with?", a: "B2B — SaaS, agencies, professional services, fintech, devtools. If your deal size is above $2k and you sell to a definable buyer, we can probably help. If not, we'll tell you upfront." },
    { q: "Do I need to supply the prospect list?", a: "No. Building the right list is half the work and most of the results. You tell us who your best customers look like, we go find more of them — verified emails, real humans, active roles." },
    { q: "What does it cost?", a: "Monthly retainer starting at $399, scaling with volume and complexity. No lock-ins past 90 days. We keep you because the pipeline is working, not because the contract says so." },
  ];

  const projectedMeetings = Math.round(calcLeads * 0.085);
  const projectedPipeline = projectedMeetings * calcValue;

  return (
    <>
      {/* HERO */}
      <section className="hero-section grid-bg" style={{ padding: "100px 40px 80px", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2, background: "linear-gradient(90deg, transparent, var(--cyan), transparent)" }}></div>
        <div style={{ maxWidth: 1280, margin: "0 auto", position: "relative" }}>
          <div className="hero-grid" style={{ display: "grid", gridTemplateColumns: "1.3fr 1fr", gap: 64, alignItems: "center" }}>
            <div>
              <div className="reveal" style={{ display: "inline-flex", alignItems: "center", gap: 10, padding: "6px 14px", background: "rgba(0,229,160,0.08)", border: "1px solid rgba(0,229,160,0.3)", borderRadius: 4, fontSize: 11, fontFamily: "var(--mono)", marginBottom: 32, color: "var(--green)", letterSpacing: "0.1em", textTransform: "uppercase" }}>
                <span style={{ width: 6, height: 6, background: "var(--green)", borderRadius: "50%", animation: "pulse-dot 2s infinite" }}></span>
                accepting 2 clients · Q3 2026
              </div>
              <h1 className="reveal" style={{ fontFamily: "var(--body)", fontSize: "clamp(40px, 6.5vw, 82px)", lineHeight: 1, fontWeight: 700, letterSpacing: "-0.03em", margin: "0 0 28px" }}>
                Building <span style={{ color: "var(--cyan)" }}>pipeline</span>, <br />
                not just sending <br />
                <span style={{ color: "var(--gray)", fontStyle: "italic", fontWeight: 400 }}>emails.</span>
              </h1>
              <p className="reveal" style={{ fontSize: 17, lineHeight: 1.6, maxWidth: 520, marginBottom: 40, color: "var(--white)", opacity: 0.75, animationDelay: "0.15s" }}>
                B2B outbound growth, cold email systems, and AI automation for founders who'd rather see booked meetings than open rates. Fix the infra before the copy.
              </p>
              <div className="reveal cta-buttons" style={{ display: "flex", gap: 12, marginBottom: 48, animationDelay: "0.25s", flexWrap: "wrap" }}>
                <button type="button" onClick={openCalendly} className="btn-primary" style={{ padding: "14px 24px", borderRadius: 4, textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 8, fontSize: 14 }}>
                  Book a free call <ArrowUpRight size={16} />
                </button>
                <button onClick={() => navigate("calculator")} className="btn-ghost" style={{ padding: "14px 24px", borderRadius: 4, display: "inline-flex", alignItems: "center", gap: 8, fontSize: 14 }}>
                  Run the numbers →
                </button>
              </div>
              <div className="reveal hero-stats-row" style={{ display: "flex", gap: 32, flexWrap: "wrap", animationDelay: "0.4s" }}>
                {[{v:"2,500+",l:"leads generated"},{v:"11.4%",l:"avg reply rate"},{v:"94",l:"clients since 2024"}].map((s,i)=>(
                  <div key={i}>
                    <div style={{ fontFamily: "var(--body)", fontSize: 36, fontWeight: 700, color: "var(--green)", lineHeight: 1 }}>{s.v}</div>
                    <div style={{ fontSize: 11, fontFamily: "var(--mono)", color: "var(--gray)", marginTop: 6, letterSpacing: "0.1em", textTransform: "uppercase" }}>{s.l}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="reveal" style={{ background: "var(--navy)", border: "1px solid var(--gray-dim)", borderRadius: 8, overflow: "hidden", position: "relative", animationDelay: "0.3s" }}>
              <div style={{ padding: "12px 16px", borderBottom: "1px solid var(--gray-dim)", display: "flex", alignItems: "center", gap: 8, background: "rgba(0,0,0,0.3)" }}>
                <div style={{ display: "flex", gap: 6 }}>
                  <div style={{ width: 10, height: 10, borderRadius: "50%", background: "var(--orange)", opacity: 0.6 }}></div>
                  <div style={{ width: 10, height: 10, borderRadius: "50%", background: "var(--green)", opacity: 0.6 }}></div>
                  <div style={{ width: 10, height: 10, borderRadius: "50%", background: "var(--cyan)", opacity: 0.6 }}></div>
                </div>
                <span style={{ fontFamily: "var(--mono)", fontSize: 11, color: "var(--gray)", marginLeft: "auto" }}>~/outreach-engine</span>
              </div>
              <div className="terminal-body" style={{ padding: "24px 20px", minHeight: 260, fontFamily: "var(--mono)", fontSize: 13, lineHeight: 1.9 }}>
                {termLines.slice(0, termLine).map((line, i) => {
                  const isOk = line.includes("[OK]");
                  const isStatus = line.includes("pipeline status");
                  return (
                    <div key={i} style={{ color: isOk ? "var(--white)" : isStatus ? "var(--green)" : "var(--cyan)", opacity: isOk ? 0.85 : 1 }}>
                      {isOk ? (<><span style={{ color: "var(--cyan)" }}>{line.replace("[OK]", "")}</span><span style={{ color: "var(--green)", fontWeight: 700 }}>[OK]</span></>) : line}
                    </div>
                  );
                })}
                {termLine >= termLines.length ? (
                  <div style={{ color: "var(--white)", marginTop: 8 }}>
                    <span style={{ color: "var(--cyan)" }}>$ </span><span className="cursor"></span>
                  </div>
                ) : <span className="cursor"></span>}
              </div>
              <div className="terminal-footer-stats" style={{ borderTop: "1px solid var(--gray-dim)", padding: "14px 20px", display: "flex", justifyContent: "space-between", background: "rgba(0,0,0,0.3)" }}>
                <div>
                  <div style={{ fontSize: 10, fontFamily: "var(--mono)", color: "var(--gray)", letterSpacing: "0.1em", textTransform: "uppercase" }}>emails sent (30d)</div>
                  <div style={{ fontFamily: "var(--body)", fontSize: 20, fontWeight: 700, color: "var(--green)", marginTop: 2 }}>{sent.toLocaleString()}</div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontSize: 10, fontFamily: "var(--mono)", color: "var(--gray)", letterSpacing: "0.1em", textTransform: "uppercase" }}>meetings booked</div>
                  <div style={{ fontFamily: "var(--body)", fontSize: 20, fontWeight: 700, color: "var(--green)", marginTop: 2 }}>{meetings}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MARQUEE */}
      <section className="marquee-section" style={{ padding: "24px 0", borderTop: "1px solid var(--gray-dim)", borderBottom: "1px solid var(--gray-dim)", overflow: "hidden", background: "var(--navy)" }}>
        <div style={{ display: "flex", overflow: "hidden" }}>
          <div className="marquee-track" style={{ display: "flex", gap: 48, whiteSpace: "nowrap", paddingRight: 48 }}>
            {[...Array(2)].map((_, r) => (
              <div key={r} style={{ display: "flex", gap: 48, alignItems: "center" }}>
                {["COLD EMAIL", "LINKEDIN OUTBOUND", "LEAD RESEARCH", "AI AUTOMATION", "DELIVERABILITY", "ICP STRATEGY", "REPLY HANDLING", "PIPELINE OPS"].map((item, i) => (
                  <span key={`${r}-${i}`} className="marquee-item" style={{ fontFamily: "var(--mono)", fontSize: 14, fontWeight: 500, letterSpacing: "0.15em", color: "var(--gray)", display: "inline-flex", alignItems: "center", gap: 48 }}>
                    {item}<span style={{ color: "var(--cyan)" }}>◆</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="section-pad" style={{ padding: "120px 40px", position: "relative" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <div style={{ marginBottom: 64 }}>
            <span className="tag">— what we do</span>
            <h2 style={{ fontFamily: "var(--body)", fontSize: "clamp(36px, 5.5vw, 72px)", lineHeight: 1, fontWeight: 700, letterSpacing: "-0.03em", margin: "20px 0 0", maxWidth: "18ch" }}>
              Four systems. <span style={{ color: "var(--cyan)" }}>One engine.</span>
            </h2>
            <p style={{ fontSize: 16, lineHeight: 1.6, color: "var(--gray)", maxWidth: 560, marginTop: 20 }}>
              Pick one, pick all four, or let us audit what your growth stage actually needs.
            </p>
          </div>
          <div className="services-grid" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 16 }}>
            {services.map((s, i) => (
              <div key={i} className="service-card" onMouseEnter={() => setHoveredService(i)} onMouseLeave={() => setHoveredService(null)} onClick={() => navigate("services")} style={{ padding: "32px 28px", borderRadius: 8, minHeight: 360, display: "flex", flexDirection: "column", cursor: "pointer" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 28 }}>
                  <div style={{ width: 48, height: 48, background: "var(--black)", border: "1px solid var(--cyan)", color: "var(--cyan)", borderRadius: 6, display: "grid", placeItems: "center" }}>
                    <s.icon size={22} />
                  </div>
                  <span style={{ fontFamily: "var(--mono)", fontSize: 11, color: "var(--gray)", letterSpacing: "0.15em" }}>{s.tag}</span>
                </div>
                <h3 style={{ fontFamily: "var(--body)", fontSize: 24, fontWeight: 700, margin: "0 0 14px", letterSpacing: "-0.02em", color: hoveredService === i ? "var(--cyan)" : "var(--white)", transition: "color 0.3s" }}>{s.title}</h3>
                <p style={{ fontSize: 14, lineHeight: 1.6, marginBottom: 24, color: "var(--gray)", flex: 1 }}>{s.desc}</p>
                <div style={{ display: "flex", flexDirection: "column", gap: 8, paddingTop: 20, borderTop: "1px solid var(--gray-dim)" }}>
                  {s.stats.map((stat, j) => (
                    <div key={j} style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 12, fontFamily: "var(--mono)", color: "var(--white)", opacity: 0.85 }}>
                      <Check size={12} style={{ color: "var(--green)" }} /> {stat}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div style={{ textAlign: "center", marginTop: 48 }}>
            <button onClick={() => navigate("services")} className="btn-ghost" style={{ padding: "14px 28px", borderRadius: 4, fontSize: 14, display: "inline-flex", alignItems: "center", gap: 8 }}>
              See all services in detail <ArrowUpRight size={14} />
            </button>
          </div>
        </div>
      </section>

      {/* CALCULATOR */}
      <section className="section-pad dotted-bg" style={{ padding: "120px 40px", background: "var(--navy)", position: "relative", overflow: "hidden" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <span className="tag">— napkin math</span>
          <h2 style={{ fontFamily: "var(--body)", fontSize: "clamp(32px, 4.5vw, 60px)", lineHeight: 1.05, fontWeight: 700, letterSpacing: "-0.025em", margin: "20px 0 48px", maxWidth: "20ch" }}>
            Drag the sliders. See what your <span style={{ color: "var(--cyan)" }}>pipeline</span> could look like.
          </h2>
          <div className="calc-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48, alignItems: "stretch" }}>
            <div className="calc-panel" style={{ display: "flex", flexDirection: "column", gap: 40, background: "var(--black)", border: "1px solid var(--gray-dim)", padding: "36px 32px", borderRadius: 8, position: "relative" }}>
              <div className="corner-mark" style={{ top: -1, left: -1, borderRight: "none", borderBottom: "none" }}></div>
              <div className="corner-mark" style={{ top: -1, right: -1, borderLeft: "none", borderBottom: "none" }}></div>
              <div className="corner-mark" style={{ bottom: -1, left: -1, borderRight: "none", borderTop: "none" }}></div>
              <div className="corner-mark" style={{ bottom: -1, right: -1, borderLeft: "none", borderTop: "none" }}></div>
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 14 }}>
                  <label style={{ fontFamily: "var(--mono)", fontSize: 11, color: "var(--gray)", textTransform: "uppercase", letterSpacing: "0.1em" }}>leads contacted / month</label>
                  <span style={{ fontFamily: "var(--body)", fontSize: 22, fontWeight: 700, color: "var(--cyan)" }}>{calcLeads * 10}</span>
                </div>
                <input type="range" min="25" max="500" value={calcLeads} onChange={(e) => setCalcLeads(+e.target.value)} />
              </div>
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 14 }}>
                  <label style={{ fontFamily: "var(--mono)", fontSize: 11, color: "var(--gray)", textTransform: "uppercase", letterSpacing: "0.1em" }}>avg deal value ($)</label>
                  <span style={{ fontFamily: "var(--body)", fontSize: 22, fontWeight: 700, color: "var(--cyan)" }}>${calcValue.toLocaleString()}</span>
                </div>
                <input type="range" min="500" max="25000" step="500" value={calcValue} onChange={(e) => setCalcValue(+e.target.value)} />
              </div>
              <div style={{ paddingTop: 20, borderTop: "1px solid var(--gray-dim)", fontFamily: "var(--mono)", fontSize: 11, color: "var(--gray)", lineHeight: 1.7 }}>
                {"// based on 8.5% reply-to-meeting conversion across our book."}<br />
                {"// your numbers may run higher with tighter ICP."}
              </div>
            </div>
            <div className="calc-panel" style={{ background: "var(--black)", border: "1px solid var(--cyan)", padding: "36px 32px", borderRadius: 8, position: "relative", boxShadow: "0 0 40px -10px var(--cyan-dim)" }}>
              <div style={{ position: "absolute", top: 20, right: 20, fontFamily: "var(--mono)", fontSize: 10, color: "var(--cyan)", letterSpacing: "0.1em", textTransform: "uppercase", display: "inline-flex", alignItems: "center", gap: 6 }}>
                <span style={{ width: 6, height: 6, background: "var(--green)", borderRadius: "50%", animation: "pulse-dot 2s infinite" }}></span>
                projection
              </div>
              <div style={{ marginBottom: 32 }}>
                <div style={{ fontFamily: "var(--mono)", fontSize: 11, color: "var(--gray)", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 10 }}>projected meetings / month</div>
                <div className="projection-value" style={{ fontFamily: "var(--body)", fontSize: 64, fontWeight: 700, color: "var(--green)", lineHeight: 1, letterSpacing: "-0.03em" }}>{projectedMeetings * 10}</div>
              </div>
              <div style={{ height: 1, background: "var(--gray-dim)", margin: "24px 0" }}></div>
              <div>
                <div style={{ fontFamily: "var(--mono)", fontSize: 11, color: "var(--gray)", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 10 }}>projected pipeline value</div>
                <div className="projection-sub" style={{ fontFamily: "var(--body)", fontSize: 44, fontWeight: 700, color: "var(--green)", lineHeight: 1, letterSpacing: "-0.03em" }}>${(projectedPipeline * 10).toLocaleString()}</div>
              </div>
              <div style={{ marginTop: 32 }}>
                <button onClick={() => navigate("calculator")} className="btn-primary" style={{ padding: "12px 20px", borderRadius: 4, display: "inline-flex", alignItems: "center", gap: 8, fontSize: 13 }}>
                  Try the full calculator <ArrowUpRight size={14} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="section-pad" style={{ padding: "120px 40px" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <span className="tag">— how it goes</span>
          <h2 style={{ fontFamily: "var(--body)", fontSize: "clamp(36px, 5.5vw, 72px)", lineHeight: 1, fontWeight: 700, letterSpacing: "-0.03em", margin: "20px 0 64px", maxWidth: "18ch" }}>
            Four weeks from <span style={{ color: "var(--cyan)" }}>hello</span> to hello-back.
          </h2>
          <div>
            {[
              { week: "WK.01", title: "Discovery & ICP", desc: "We interview you like a journalist — wins, losses, the one client you wish you had ten of. We leave with an ICP sharp enough to cut glass." },
              { week: "WK.02", title: "Infra & Targeting", desc: "Domains warmed, inboxes configured, SPF/DKIM/DMARC locked down. List built, emails verified, copy drafted." },
              { week: "WK.03", title: "Launch at Low Volume", desc: "Sending starts at controlled cadence. We monitor deliverability like hawks. The first replies trickle in." },
              { week: "WK.04+", title: "Scale & Optimize", desc: "Volume scales, copy iterates on what's working, meetings land in your inbox. Weekly reporting. You close. We keep the engine running." },
            ].map((step, i) => (
              <div key={i} className="process-row" style={{ display: "grid", gridTemplateColumns: "120px 1fr auto", gap: 32, padding: "32px 0", borderTop: "1px solid var(--gray-dim)", alignItems: "center" }}>
                <div style={{ fontFamily: "var(--mono)", fontSize: 13, color: "var(--cyan)", fontWeight: 700, letterSpacing: "0.05em" }}>{step.week}</div>
                <div>
                  <h3 style={{ fontFamily: "var(--body)", fontSize: "clamp(24px, 3.5vw, 40px)", fontWeight: 700, margin: "0 0 8px", letterSpacing: "-0.02em" }}>{step.title}</h3>
                  <p style={{ fontSize: 15, lineHeight: 1.6, color: "var(--gray)", margin: 0, maxWidth: 560 }}>{step.desc}</p>
                </div>
                <div className="process-num" style={{ fontFamily: "var(--mono)", fontSize: 80, fontWeight: 700, color: "var(--cyan)", opacity: 0.1, lineHeight: 1 }}>0{i + 1}</div>
              </div>
            ))}
            <div style={{ borderTop: "1px solid var(--gray-dim)" }}></div>
          </div>
          <div style={{ textAlign: "center", marginTop: 48 }}>
            <button onClick={() => navigate("process")} className="btn-ghost" style={{ padding: "14px 28px", borderRadius: 4, fontSize: 14, display: "inline-flex", alignItems: "center", gap: 8 }}>
              See the full day-by-day breakdown <ArrowUpRight size={14} />
            </button>
          </div>
        </div>
      </section>

      {/* PHILOSOPHY */}
      <section className="section-pad" style={{ padding: "120px 40px", background: "var(--navy)", borderTop: "1px solid var(--gray-dim)", borderBottom: "1px solid var(--gray-dim)" }}>
        <div style={{ maxWidth: 1000, margin: "0 auto", textAlign: "center" }}>
          <span className="tag">— the philosophy</span>
          <p className="philosophy-text" style={{ fontFamily: "var(--body)", fontSize: "clamp(28px, 3.8vw, 48px)", lineHeight: 1.25, fontWeight: 500, letterSpacing: "-0.02em", margin: "32px 0 0", color: "var(--white)" }}>
            Most outbound fails because the <span style={{ color: "var(--gray)" }}>infra</span> is broken before the first email goes out. <span style={{ color: "var(--cyan)" }}>Fix the infra before the copy.</span> Then the copy starts doing its job.
          </p>
          <div style={{ fontFamily: "var(--mono)", fontSize: 12, color: "var(--gray)", letterSpacing: "0.1em", marginTop: 40, textTransform: "uppercase" }}>— Ruhit · Founder, ROS</div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-pad" style={{ padding: "120px 40px" }}>
        <div style={{ maxWidth: 900, margin: "0 auto" }}>
          <span className="tag">— questions</span>
          <h2 style={{ fontFamily: "var(--body)", fontSize: "clamp(36px, 5.5vw, 72px)", lineHeight: 1, fontWeight: 700, letterSpacing: "-0.03em", margin: "20px 0 56px" }}>
            Things founders <span style={{ color: "var(--cyan)" }}>always ask</span>.
          </h2>
          <div>
            {faqs.map((faq, i) => (
              <div key={i} onClick={() => setActiveFaq(activeFaq === i ? null : i)} style={{ borderTop: "1px solid var(--gray-dim)", borderBottom: i === faqs.length - 1 ? "1px solid var(--gray-dim)" : "none", padding: "24px 0", cursor: "pointer" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 24 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 16, flex: 1, minWidth: 0 }}>
                    <span style={{ fontFamily: "var(--mono)", fontSize: 12, color: "var(--gray)", flexShrink: 0 }}>0{i + 1}.</span>
                    <h3 className="faq-question" style={{ fontFamily: "var(--body)", fontSize: "clamp(18px, 2.2vw, 24px)", fontWeight: 600, margin: 0, letterSpacing: "-0.015em", color: activeFaq === i ? "var(--cyan)" : "var(--white)", transition: "color 0.3s" }}>{faq.q}</h3>
                  </div>
                  <div style={{ width: 32, height: 32, borderRadius: 4, border: "1px solid var(--gray-dim)", color: "var(--cyan)", display: "grid", placeItems: "center", fontSize: 18, flexShrink: 0, transition: "all 0.3s", transform: activeFaq === i ? "rotate(45deg)" : "rotate(0)", borderColor: activeFaq === i ? "var(--cyan)" : "var(--gray-dim)" }}>+</div>
                </div>
                <div className="faq-answer-wrap" style={{ maxHeight: activeFaq === i ? 300 : 0, overflow: "hidden", transition: "max-height 0.5s ease, margin 0.3s, opacity 0.3s", marginTop: activeFaq === i ? 16 : 0, marginLeft: 40, opacity: activeFaq === i ? 1 : 0 }}>
                  <p style={{ fontSize: 15, lineHeight: 1.7, color: "var(--gray)", margin: 0, maxWidth: "70ch" }}>{faq.a}</p>
                </div>
              </div>
            ))}
          </div>
          <div style={{ textAlign: "center", marginTop: 48 }}>
            <button onClick={() => navigate("faq")} className="btn-ghost" style={{ padding: "14px 28px", borderRadius: 4, fontSize: 14, display: "inline-flex", alignItems: "center", gap: 8 }}>
              See all 22 questions <ArrowUpRight size={14} />
            </button>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-pad grid-bg" style={{ padding: "120px 40px", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: "20%", left: "10%", width: 400, height: 400, borderRadius: "50%", background: "radial-gradient(circle, var(--cyan) 0%, transparent 70%)", opacity: 0.12, filter: "blur(60px)" }}></div>
        <div style={{ maxWidth: 900, margin: "0 auto", position: "relative", textAlign: "center" }}>
          <span className="tag">— let's talk</span>
          <h2 style={{ fontFamily: "var(--body)", fontSize: "clamp(40px, 8vw, 108px)", lineHeight: 0.95, fontWeight: 700, letterSpacing: "-0.035em", margin: "24px 0 28px" }}>
            Book the <span style={{ color: "var(--cyan)" }}>first 10 meetings</span>.
          </h2>
          <p style={{ fontSize: 18, lineHeight: 1.6, maxWidth: 560, margin: "0 auto 40px", color: "var(--gray)" }}>
            30-minute call, no pitch deck. Bring your ICP, your pipeline, your skepticism.
          </p>
          <div className="cta-buttons-contact" style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap", marginBottom: 48 }}>
            <button type="button" onClick={openCalendly} className="btn-primary" style={{ padding: "16px 32px", borderRadius: 4, textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 10, fontSize: 15 }}>
              Book a free call <ArrowUpRight size={18} />
            </button>
            <a href="https://www.linkedin.com/company/107543736/" target="_blank" rel="noopener noreferrer" className="btn-ghost" style={{ padding: "16px 32px", borderRadius: 4, textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 10, fontSize: 15 }}>
              <Linkedin size={16} /> Connect on LinkedIn
            </a>
          </div>
          <div style={{ fontFamily: "var(--mono)", fontSize: 13, color: "var(--gray)", letterSpacing: "0.02em", wordBreak: "break-word" }}>
            or email directly — <span style={{ color: "var(--cyan)" }}>ruhitahmed111@gmail.com</span>
          </div>
        </div>
      </section>

      <Footer navigate={navigate} />
    </>
  );
}

// ============================================================================
// SERVICES PAGE
// ============================================================================
function ServicesPage({ navigate }) {
  const [activeService, setActiveService] = useState(0);

  const services = [
    { icon: Inbox, title: "Cold Email Systems", tag: "01", subtitle: "Deliverability-first outbound. Infra before copy.", price: "from $399/mo",
      description: "Most cold email fails in the spam folder, not the inbox. We fix the plumbing before we write a single word — domains, authentication, warm-up, reputation monitoring. Then we layer on sequences that sound like humans wrote them.",
      whatYouGet: ["Up to 20 dedicated sending accounts", "Full SPF, DKIM, DMARC configuration", "21-day gradual domain warm-up", "Hand-crafted 4-step email sequences", "A/B tested subject lines + openers", "Inbox placement monitoring", "Weekly deliverability + reply reporting", "Positive/negative reply classification"],
      benchmarks: [{label:"reply rate",value:"8–12%"},{label:"spam complaints",value:"<0.3%"},{label:"inbox placement",value:"95%+"},{label:"setup time",value:"21 days"}],
      ideal: "Founders with product-market fit, $2k+ deal size, and 50+ contactable prospects per week." },
    { icon: Linkedin, title: "B2B Outbound Growth", tag: "02", subtitle: "Multi-channel sequences. LinkedIn + email orchestrated.", price: "from $444/mo",
      description: "One channel is a tactic. Multi-channel is a system. We sync LinkedIn connection requests, follow-ups, and cold emails into a single cadence — so prospects see you three times before they decide to reply.",
      whatYouGet: ["LinkedIn Sales Navigator campaigns", "Connection request + 3-touch follow-up sequences", "Synchronized email layer (non-duplicative)", "Profile optimization for the target buyer", "InMail campaigns for high-value targets", "Daily activity within platform safety limits", "Personalized voice notes (where applicable)", "CRM sync with full activity history"],
      benchmarks: [{label:"connection rate",value:"32–38%"},{label:"reply-from-connection",value:"18%"},{label:"channels synced",value:"3"},{label:"touches per prospect",value:"7"}],
      ideal: "Teams selling to VP+ titles, mid-market to enterprise, where trust signals and social proof move deals forward." },
    { icon: Cpu, title: "AI Automation", tag: "03", subtitle: "AI where it helps. Humans where it matters.", price: "from $1555/mo",
      description: "GPT slop is why prospects hate cold email. We use AI for research, signal detection, and reply classification — then humans write the actual copy. The result: personalization at scale that still sounds like a person.",
      whatYouGet: ["Custom tools built for your workflow", "Automated prospect research", "Intent signal tracking (funding, hiring, tech stack changes)", "AI-assisted personalization layer", "Reply classification + auto-routing", "Smart sending windows (timezone-aware)", "Custom enrichment workflows", "Integration with Clay, Apollo, or your stack", "Monthly automation review + optimization"],
      benchmarks: [{label:"research speed",value:"10x"},{label:"personalization depth",value:"3 fields"},{label:"signals tracked",value:"12+"},{label:"reply auto-sorted",value:"100%"}],
      ideal: "Scaling teams sending 5k+ emails/month who need personalization without adding a research headcount." },
    { icon: BarChart3, title: "Done-For-You Pipeline", tag: "04", subtitle: "The full engine. You get meetings, we handle everything else.", price: "from $777/mo",
      description: "For founders who want the outcome, not the overhead. We run the whole outbound function — strategy, stack, sending, replies, reporting — and deliver booked meetings to your calendar. You show up and close.",
      whatYouGet: ["Everything in prior tiers", "Dedicated account strategist (weekly calls)", "Full reply handling + meeting scheduling", "Custom CRM integration + deal stage tracking", "Quarterly ICP refinement based on close rate", "Competitive positioning + messaging updates", "Sales collateral review + recommendations", "SLA: first meetings booked within 30 days"],
      benchmarks: [{label:"meetings/month (avg)",value:"18–25"},{label:"qualified meeting rate",value:"70%+"},{label:"time-to-first-meeting",value:"<30d"},{label:"account strategist",value:"Dedicated"}],
      ideal: "Founders who've tried outbound, know it works, but don't want to build the team or tech stack internally." },
  ];

  const comparisonRows = [
    { feature: "Dedicated sending domains", values: ["✓", "✓", "✓", "✓"] },
    { feature: "Domain warm-up + deliverability", values: ["✓", "✓", "✓", "✓"] },
    { feature: "Hand-written sequences", values: ["✓", "✓", "✓", "✓"] },
    { feature: "LinkedIn outreach layer", values: ["—", "✓", "✓", "✓"] },
    { feature: "Multi-channel orchestration", values: ["—", "✓", "✓", "✓"] },
    { feature: "AI-assisted research", values: ["—", "—", "✓", "✓"] },
    { feature: "Intent signal tracking", values: ["—", "—", "✓", "—"] },
    { feature: "Custom tools", values: ["—", "—", "✓", "—"] },
    { feature: "Reply handling + scheduling", values: ["—", "—", "—", "✓"] },
    { feature: "Dedicated strategist", values: ["—", "—", "—", "✓"] },
    { feature: "Weekly strategy calls", values: ["—", "—", "—", "✓"] },
  ];

  return (
    <>
      <section className="page-hero grid-bg" style={{ padding: "80px 40px 72px", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2, background: "linear-gradient(90deg, transparent, var(--cyan), transparent)" }}></div>
        <div style={{ maxWidth: 1280, margin: "0 auto", position: "relative" }}>
          <BackToHome navigate={navigate} />
          <span className="tag">— services</span>
          <h1 className="reveal" style={{ fontFamily: "var(--body)", fontSize: "clamp(40px, 7vw, 88px)", lineHeight: 1, fontWeight: 700, letterSpacing: "-0.03em", margin: "20px 0 24px", maxWidth: "16ch" }}>
            Four ways to build <span style={{ color: "var(--cyan)" }}>pipeline</span>.
          </h1>
          <p className="reveal" style={{ fontSize: 18, lineHeight: 1.6, color: "var(--gray)", maxWidth: 640, animationDelay: "0.15s" }}>
            Each service stacks on the last. Start where your team bottlenecks. Scale when you're ready. No bloated retainers for services you don't need yet.
          </p>
        </div>
      </section>

      <section className="section-pad" style={{ padding: "80px 40px" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <div className="services-layout" style={{ display: "grid", gridTemplateColumns: "320px 1fr", gap: 40, alignItems: "start" }}>
            <div className="services-sidebar" style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {services.map((s, i) => (
                <button key={i} className={`service-tab ${activeService === i ? "active" : ""}`} onClick={() => setActiveService(i)}>
                  <div style={{ width: 40, height: 40, background: "var(--black)", border: "1px solid var(--cyan)", color: "var(--cyan)", borderRadius: 6, display: "grid", placeItems: "center", flexShrink: 0 }}>
                    <s.icon size={18} />
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontFamily: "var(--mono)", fontSize: 10, color: "var(--gray)", letterSpacing: "0.1em", marginBottom: 2 }}>{s.tag}</div>
                    <div style={{ fontSize: 15, fontWeight: 600 }}>{s.title}</div>
                  </div>
                </button>
              ))}
            </div>
            <div className="service-detail" style={{ background: "var(--navy)", border: "1px solid var(--gray-dim)", borderRadius: 12, padding: "48px 44px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 24, flexWrap: "wrap", gap: 12 }}>
                <span style={{ fontFamily: "var(--mono)", fontSize: 11, color: "var(--cyan)", letterSpacing: "0.15em" }}>SERVICE {services[activeService].tag}</span>
                <span style={{ fontFamily: "var(--mono)", fontSize: 12, color: "var(--green)", padding: "4px 10px", border: "1px solid var(--green)", borderRadius: 4 }}>{services[activeService].price}</span>
              </div>
              <h2 className="service-title" style={{ fontFamily: "var(--body)", fontSize: 40, fontWeight: 700, letterSpacing: "-0.025em", margin: "0 0 12px", lineHeight: 1.1 }}>{services[activeService].title}</h2>
              <p style={{ fontSize: 16, color: "var(--cyan)", fontWeight: 500, margin: "0 0 24px", fontStyle: "italic" }}>{services[activeService].subtitle}</p>
              <p style={{ fontSize: 15, lineHeight: 1.7, color: "var(--gray)", margin: "0 0 40px" }}>{services[activeService].description}</p>
              <div className="benchmarks-grid" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 1, background: "var(--gray-dim)", border: "1px solid var(--gray-dim)", borderRadius: 8, overflow: "hidden", marginBottom: 40 }}>
                {services[activeService].benchmarks.map((b, j) => (
                  <div key={j} style={{ background: "var(--black)", padding: "20px 18px" }}>
                    <div style={{ fontFamily: "var(--body)", fontSize: 22, fontWeight: 700, color: "var(--green)", lineHeight: 1, marginBottom: 6 }}>{b.value}</div>
                    <div style={{ fontFamily: "var(--mono)", fontSize: 10, color: "var(--gray)", letterSpacing: "0.1em", textTransform: "uppercase" }}>{b.label}</div>
                  </div>
                ))}
              </div>
              <div style={{ marginBottom: 40 }}>
                <div style={{ fontFamily: "var(--mono)", fontSize: 11, color: "var(--green)", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 20 }}>— what's included</div>
                <div className="deliverables-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 32px" }}>
                  {services[activeService].whatYouGet.map((item, j) => (
                    <div key={j} style={{ display: "flex", alignItems: "flex-start", gap: 12, padding: "14px 0", borderBottom: "1px dashed var(--gray-dim)" }}>
                      <Check size={16} style={{ color: "var(--green)", marginTop: 2, flexShrink: 0 }} />
                      <span style={{ fontSize: 14, lineHeight: 1.5, color: "var(--white)" }}>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div style={{ background: "var(--black)", border: "1px solid var(--cyan-dim)", borderRadius: 8, padding: "20px 24px", borderLeft: "3px solid var(--cyan)" }}>
                <div style={{ fontFamily: "var(--mono)", fontSize: 10, color: "var(--cyan)", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 8 }}>ideal for</div>
                <p style={{ fontSize: 14, lineHeight: 1.6, color: "var(--white)", margin: 0 }}>{services[activeService].ideal}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad" style={{ padding: "100px 40px", background: "var(--navy)", borderTop: "1px solid var(--gray-dim)", borderBottom: "1px solid var(--gray-dim)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <span className="tag">— side by side</span>
          <h2 style={{ fontFamily: "var(--body)", fontSize: "clamp(32px, 5vw, 56px)", lineHeight: 1.05, fontWeight: 700, letterSpacing: "-0.025em", margin: "20px 0 48px", maxWidth: "18ch" }}>
            Pick the tier that matches your <span style={{ color: "var(--cyan)" }}>growth stage</span>.
          </h2>
          <div className="comparison-wrap">
            <table className="comparison-table">
              <thead>
                <tr>
                  <th style={{ width: "36%" }}>Feature</th>
                  {services.map((s, i) => (
                    <th key={i} style={{ textAlign: "center" }}>
                      <div style={{ color: "var(--cyan)", marginBottom: 4 }}>{s.tag}</div>
                      <div style={{ color: "var(--white)", fontSize: 12, textTransform: "none", letterSpacing: 0, fontFamily: "var(--body)" }}>{s.title.replace(" Systems", "").replace(" Pipeline", "").replace("B2B ", "")}</div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {comparisonRows.map((row, i) => (
                  <tr key={i}>
                    <td style={{ color: "var(--white)" }}>{row.feature}</td>
                    {row.values.map((v, j) => (
                      <td key={j} className={v === "✓" ? "check-yes" : "check-no"}>{v}</td>
                    ))}
                  </tr>
                ))}
                <tr>
                  <td style={{ color: "var(--gray)", fontFamily: "var(--mono)", fontSize: 11, textTransform: "uppercase", letterSpacing: "0.1em" }}>Starting price</td>
                  {services.map((s, j) => (
                    <td key={j} style={{ color: "var(--green)", fontWeight: 700, fontSize: 13 }}>{s.price.replace("from ", "")}</td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section-pad grid-bg" style={{ padding: "120px 40px", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: "20%", left: "10%", width: 400, height: 400, borderRadius: "50%", background: "radial-gradient(circle, var(--cyan) 0%, transparent 70%)", opacity: 0.12, filter: "blur(60px)" }}></div>
        <div style={{ maxWidth: 800, margin: "0 auto", position: "relative", textAlign: "center" }}>
          <span className="tag">— not sure which tier?</span>
          <h2 style={{ fontFamily: "var(--body)", fontSize: "clamp(36px, 6vw, 72px)", lineHeight: 0.95, fontWeight: 700, letterSpacing: "-0.035em", margin: "24px 0 24px" }}>
            We'll tell you <span style={{ color: "var(--cyan)" }}>straight</span> on the call.
          </h2>
          <p style={{ fontSize: 17, lineHeight: 1.6, maxWidth: 560, margin: "0 auto 40px", color: "var(--gray)" }}>
            30 minutes. Your stage, your ICP, your pipeline. We'll recommend what fits — even if that's "not yet" or "you don't need us."
          </p>
          <div className="final-cta-buttons" style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <button type="button" onClick={openCalendly} className="btn-primary" style={{ padding: "16px 32px", borderRadius: 4, textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 10, fontSize: 15 }}>
              Book a free call <ArrowUpRight size={18} />
            </button>
            <button onClick={() => navigate("calculator")} className="btn-ghost" style={{ padding: "16px 32px", borderRadius: 4, display: "inline-flex", alignItems: "center", gap: 10, fontSize: 15 }}>
              Run the calculator →
            </button>
          </div>
        </div>
      </section>

      <Footer navigate={navigate} />
    </>
  );
}

// Continued - this file is long. Adding process, calculator, faq + styles below.

// ============================================================================
// PROCESS PAGE
// ============================================================================
function ProcessPage({ navigate }) {
  const [activeWeek, setActiveWeek] = useState(0);

  const weeks = [
    { week: "WK.01", title: "Discovery & ICP", subtitle: "We interview you like a journalist.", duration: "5 working days", color: "var(--cyan)", icon: Target,
      overview: "Before we touch a single domain or line of copy, we need to understand who you are, who your best customers look like, and why they actually buy. This is the week that determines whether the rest of the engine runs hot or sputters.",
      days: [
        { day: "Day 1", title: "Kickoff call", desc: "90-minute founder interview. Your wins, your losses, your positioning, your competition. The client you wish you had ten of." },
        { day: "Day 2", title: "Customer call review", desc: "We listen to your recorded sales calls and read your closed-won deal notes. Pattern-match the language that actually closes." },
        { day: "Day 3", title: "ICP construction", desc: "Build the Ideal Customer Profile — firmographics, technographics, role titles, triggering events." },
        { day: "Day 4", title: "Messaging workshop", desc: "Draft the core value prop, primary pain points, and differentiation angles. You review, we revise." },
        { day: "Day 5", title: "Strategy lock-in", desc: "Final ICP approval. Channel mix decided. Campaign structure mapped." },
      ],
      deliverables: ["ICP document (10–15 pages)", "Competitive positioning brief", "Approved campaign structure", "Messaging framework"],
      tools: ["Clay", "Gong/Fathom", "Notion", "Miro"] },
    { week: "WK.02", title: "Infra & Targeting", subtitle: "Fix the plumbing before the water runs.", duration: "5 working days", color: "var(--green)", icon: Shield,
      overview: "Most outbound agencies skip this week. That's why most outbound fails. We spend five days making sure every email has the best possible chance of reaching the inbox — domains, authentication, warm-up, verification.",
      days: [
        { day: "Day 1", title: "Domain procurement", desc: "Purchase 3–14 lookalike domains based on sending volume. Setup Google Workspace or Microsoft 365 inboxes." },
        { day: "Day 2", title: "DNS & authentication", desc: "Full SPF, DKIM, DMARC configuration. Custom tracking domain. Proper MX records. Reverse DNS." },
        { day: "Day 3", title: "Warm-up begins", desc: "Kick off automated domain warm-up via Instantly or Smartlead. Slow ramp over 14–21 days." },
        { day: "Day 4", title: "List building", desc: "Build prospect list from approved ICP. Verify every email with NeverBounce + ZeroBounce." },
        { day: "Day 5", title: "Sequence drafting", desc: "Draft 4-touch email sequence based on Week 1 messaging framework." },
      ],
      deliverables: ["Configured sending infrastructure", "2,500+ verified prospects", "Approved 4-touch email sequence", "LinkedIn sequence draft"],
      tools: ["Instantly", "Smartlead", "Clay", "NeverBounce", "Apollo"] },
    { week: "WK.03", title: "Launch at Low Volume", subtitle: "Start slow. Stay sharp.", duration: "7 calendar days", color: "var(--orange)", icon: Send,
      overview: "Launch week. We start sending, but conservatively — 20–30 emails per domain per day, slowly ramping. We're watching deliverability metrics like hawks. One spike in spam complaints and we pause, diagnose, fix.",
      days: [
        { day: "Day 1–2", title: "Soft launch", desc: "20 emails per sending inbox. Monitor open rates, bounces, spam placement. No replies yet — too early." },
        { day: "Day 3–4", title: "Ramp to 40/day", desc: "Double volume. First replies start trickling in. We classify: positive, neutral, objection, negative." },
        { day: "Day 5–6", title: "Full volume", desc: "Hit planned daily volume (50–80/inbox). First meetings get booked. Iterate subject lines based on open rate data." },
        { day: "Day 7", title: "Week 1 review", desc: "Review deliverability report, reply rate, meeting conversion. Make data-informed adjustments." },
      ],
      deliverables: ["Live sending operation", "First replies + classification", "Initial meetings booked", "Week 1 performance report"],
      tools: ["Instantly", "Smartlead", "GlockApps", "HubSpot/Pipedrive"] },
    { week: "WK.04+", title: "Scale & Optimize", subtitle: "Keep what works. Cut what doesn't.", duration: "Ongoing", color: "var(--cyan)", icon: BarChart3,
      overview: "From here, it's an engine. We scale volume as deliverability holds, iterate on messaging based on what's replying, and tighten the ICP based on which meetings actually convert. Weekly reporting. Monthly strategy calls.",
      days: [
        { day: "Weekly", title: "Performance review", desc: "Reply rate, meeting rate, show rate, qualified rate. Compare against benchmarks. Flag any drift." },
        { day: "Weekly", title: "Copy iteration", desc: "Swap underperforming subject lines, openers, CTAs. A/B test continuously. Winners stay, losers die." },
        { day: "Bi-weekly", title: "List refresh", desc: "Remove unresponsive prospects after 4 touches. Add fresh prospects based on new trigger events." },
        { day: "Monthly", title: "Strategy call", desc: "Review funnel metrics end-to-end. Did meetings convert? If not, why? Adjust ICP, messaging, or targeting." },
      ],
      deliverables: ["Weekly performance reports", "Monthly strategy review", "Ongoing copy iteration", "Scalable pipeline"],
      tools: ["Everything from prior weeks", "Custom dashboards", "Slack channel"] },
  ];

  return (
    <>
      <section className="page-hero grid-bg" style={{ padding: "80px 40px 72px", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2, background: "linear-gradient(90deg, transparent, var(--cyan), transparent)" }}></div>
        <div style={{ maxWidth: 1280, margin: "0 auto", position: "relative" }}>
          <BackToHome navigate={navigate} />
          <span className="tag">— process</span>
          <h1 className="reveal" style={{ fontFamily: "var(--body)", fontSize: "clamp(40px, 7vw, 88px)", lineHeight: 1, fontWeight: 700, letterSpacing: "-0.03em", margin: "20px 0 24px", maxWidth: "18ch" }}>
            Four weeks. <span style={{ color: "var(--cyan)" }}>One working pipeline.</span>
          </h1>
          <p className="reveal" style={{ fontSize: 18, lineHeight: 1.6, color: "var(--gray)", maxWidth: 640, animationDelay: "0.15s" }}>
            The same sequence we run for every client — tightened over 94 engagements. Discovery, infrastructure, launch, scale. No shortcuts. No mystery.
          </p>
        </div>
      </section>

      <section className="section-pad" style={{ padding: "60px 40px 40px" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <div className="timeline-wrap">
            <svg className="timeline-svg" viewBox="0 0 1200 120" style={{ width: "100%", height: "auto" }}>
              <line x1="80" y1="60" x2="1120" y2="60" stroke="var(--gray-dim)" strokeWidth="2" strokeDasharray="4 4" />
              <line x1="80" y1="60" x2={80 + (activeWeek + 1) * 260} y2="60" stroke="var(--cyan)" strokeWidth="2" className="timeline-line" />
              {weeks.map((w, i) => {
                const x = 80 + i * 260 + 130;
                const isActive = i === activeWeek;
                return (
                  <g key={i} style={{ cursor: "pointer" }} onClick={() => setActiveWeek(i)}>
                    <circle cx={x} cy="60" r={isActive ? 14 : 8} fill={isActive ? "var(--cyan)" : "var(--black)"} stroke={isActive ? "var(--cyan)" : "var(--gray-dim)"} strokeWidth="2" />
                    {isActive && <circle cx={x} cy="60" r="22" fill="none" stroke="var(--cyan)" strokeWidth="1" opacity="0.4" />}
                    <text x={x} y="30" textAnchor="middle" fontSize="11" fontFamily="var(--mono)" fill={isActive ? "var(--cyan)" : "var(--gray)"} fontWeight="700" letterSpacing="1">{w.week}</text>
                    <text x={x} y="92" textAnchor="middle" fontSize="13" fontFamily="var(--body)" fill={isActive ? "var(--white)" : "var(--gray)"} fontWeight="600">{w.title}</text>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>
      </section>

      <section className="section-pad" style={{ padding: "0 40px 60px" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <div className="week-tabs" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12 }}>
            {weeks.map((w, i) => (
              <button key={i} className={`week-pill ${activeWeek === i ? "active" : ""}`} onClick={() => setActiveWeek(i)}>
                <div style={{ width: 36, height: 36, borderRadius: 6, border: `1px solid ${activeWeek === i ? "var(--cyan)" : "var(--gray-dim)"}`, background: "var(--black)", display: "grid", placeItems: "center", color: activeWeek === i ? "var(--cyan)" : "var(--gray)", flexShrink: 0, transition: "all 0.3s" }}>
                  <w.icon size={16} />
                </div>
                <div>
                  <div style={{ fontFamily: "var(--mono)", fontSize: 10, color: "var(--gray)", letterSpacing: "0.1em", marginBottom: 2 }}>{w.week}</div>
                  <div style={{ fontSize: 14, fontWeight: 600 }}>{w.title}</div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad" style={{ padding: "20px 40px 100px" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <div className="overview-card" style={{ background: "var(--navy)", border: "1px solid var(--gray-dim)", borderRadius: 12, padding: "40px 44px", marginBottom: 32, borderLeft: `4px solid ${weeks[activeWeek].color}` }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20, flexWrap: "wrap", gap: 12 }}>
              <div style={{ display: "inline-flex", alignItems: "center", gap: 10, fontFamily: "var(--mono)", fontSize: 11, color: weeks[activeWeek].color, letterSpacing: "0.15em" }}>
                <Clock size={12} /> {weeks[activeWeek].duration.toUpperCase()}
              </div>
              <span style={{ fontFamily: "var(--mono)", fontSize: 11, color: "var(--gray)", letterSpacing: "0.1em" }}>{weeks[activeWeek].week}</span>
            </div>
            <h2 className="overview-title" style={{ fontFamily: "var(--body)", fontSize: 40, fontWeight: 700, letterSpacing: "-0.025em", margin: "0 0 10px", lineHeight: 1.1 }}>{weeks[activeWeek].title}</h2>
            <p style={{ fontSize: 16, color: weeks[activeWeek].color, fontWeight: 500, margin: "0 0 24px", fontStyle: "italic" }}>{weeks[activeWeek].subtitle}</p>
            <p style={{ fontSize: 15, lineHeight: 1.7, color: "var(--gray)", margin: 0, maxWidth: "75ch" }}>{weeks[activeWeek].overview}</p>
          </div>

          <div style={{ marginBottom: 40 }}>
            <div style={{ fontFamily: "var(--mono)", fontSize: 11, color: "var(--green)", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 20 }}>— day by day</div>
            <div className="days-grid" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 14 }}>
              {weeks[activeWeek].days.map((day, i) => (
                <div key={i} className="day-card">
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
                    <span style={{ fontFamily: "var(--mono)", fontSize: 11, color: "var(--cyan)", letterSpacing: "0.1em", fontWeight: 700 }}>{day.day.toUpperCase()}</span>
                    <span style={{ fontFamily: "var(--mono)", fontSize: 10, color: "var(--gray)" }}>0{i + 1}</span>
                  </div>
                  <h3 style={{ fontSize: 17, fontWeight: 700, margin: "0 0 10px", letterSpacing: "-0.01em" }}>{day.title}</h3>
                  <p style={{ fontSize: 13, lineHeight: 1.6, color: "var(--gray)", margin: 0 }}>{day.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="deliverables-tools-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
            <div style={{ background: "var(--navy)", border: "1px solid var(--gray-dim)", borderRadius: 8, padding: "28px 28px" }}>
              <div style={{ fontFamily: "var(--mono)", fontSize: 11, color: "var(--green)", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 16 }}>— what you get</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {weeks[activeWeek].deliverables.map((d, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
                    <Check size={16} style={{ color: "var(--green)", marginTop: 2, flexShrink: 0 }} />
                    <span style={{ fontSize: 14, color: "var(--white)", lineHeight: 1.5 }}>{d}</span>
                  </div>
                ))}
              </div>
            </div>
            <div style={{ background: "var(--navy)", border: "1px solid var(--gray-dim)", borderRadius: 8, padding: "28px 28px" }}>
              <div style={{ fontFamily: "var(--mono)", fontSize: 11, color: "var(--cyan)", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 16 }}>— our stack</div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {weeks[activeWeek].tools.map((t, i) => (
                  <span key={i} style={{ fontFamily: "var(--mono)", fontSize: 12, color: "var(--cyan)", padding: "8px 14px", border: "1px solid var(--cyan-dim)", borderRadius: 4, background: "rgba(0,194,255,0.04)" }}>{t}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad" style={{ padding: "100px 40px", background: "var(--navy)", borderTop: "1px solid var(--gray-dim)", borderBottom: "1px solid var(--gray-dim)" }}>
        <div style={{ maxWidth: 900, margin: "0 auto", textAlign: "center" }}>
          <span className="tag">— why this order matters</span>
          <p style={{ fontFamily: "var(--body)", fontSize: "clamp(22px, 3.2vw, 38px)", lineHeight: 1.35, fontWeight: 500, letterSpacing: "-0.02em", margin: "28px 0 0", color: "var(--white)" }}>
            Skip Week 1 and your messaging misses. Skip Week 2 and you land in spam. Skip Week 3 and you burn your domains. <span style={{ color: "var(--cyan)" }}>Every step earns the next one.</span>
          </p>
        </div>
      </section>

      <section className="section-pad grid-bg" style={{ padding: "120px 40px", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: "20%", left: "10%", width: 400, height: 400, borderRadius: "50%", background: "radial-gradient(circle, var(--cyan) 0%, transparent 70%)", opacity: 0.12, filter: "blur(60px)" }}></div>
        <div style={{ maxWidth: 800, margin: "0 auto", position: "relative", textAlign: "center" }}>
          <span className="tag">— ready when you are</span>
          <h2 style={{ fontFamily: "var(--body)", fontSize: "clamp(36px, 6vw, 72px)", lineHeight: 0.95, fontWeight: 700, letterSpacing: "-0.035em", margin: "24px 0 24px" }}>
            Start the <span style={{ color: "var(--cyan)" }}>four-week clock</span>.
          </h2>
          <p style={{ fontSize: 17, lineHeight: 1.6, maxWidth: 560, margin: "0 auto 40px", color: "var(--gray)" }}>
            30-minute call. We'll walk you through exactly what Weeks 1–4 look like for your specific business.
          </p>
          <div className="cta-buttons-final" style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <button type="button" onClick={openCalendly} className="btn-primary" style={{ padding: "16px 32px", borderRadius: 4, textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 10, fontSize: 15 }}>
              Book a free call <ArrowUpRight size={18} />
            </button>
            <button onClick={() => navigate("services")} className="btn-ghost" style={{ padding: "16px 32px", borderRadius: 4, display: "inline-flex", alignItems: "center", gap: 10, fontSize: 15 }}>
              See pricing tiers →
            </button>
          </div>
        </div>
      </section>

      <Footer navigate={navigate} />
    </>
  );
}


// ============================================================================
// CALCULATOR PAGE
// ============================================================================
const SliderRow = ({ icon: Icon, label, value, min, max, step, rawValue, onChange, hint }) => (
  <div>
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 10 }}>
      <div style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
        <Icon size={13} style={{ color: "var(--gray)" }} />
        <label style={{ fontFamily: "var(--mono)", fontSize: 11, color: "var(--gray)", textTransform: "uppercase", letterSpacing: "0.08em" }}>{label}</label>
      </div>
      <span style={{ fontFamily: "var(--body)", fontSize: 18, fontWeight: 700, color: "var(--cyan)" }}>{value}</span>
    </div>
    <input type="range" min={min} max={max} step={step} value={rawValue} onChange={(e) => onChange(+e.target.value)} />
    {hint && <div style={{ fontFamily: "var(--mono)", fontSize: 10, color: "var(--gray)", opacity: 0.6, marginTop: 6, letterSpacing: "0.05em" }}>{hint}</div>}
  </div>
);

function CalculatorPage({ navigate }) {
  const [preset, setPreset] = useState("saas");
  const [leads, setLeads] = useState(2500);
  const [replyRate, setReplyRate] = useState(9);
  const [meetingRate, setMeetingRate] = useState(55);
  const [closeRate, setCloseRate] = useState(22);
  const [dealValue, setDealValue] = useState(6500);
  const [salesCycle, setSalesCycle] = useState(45);

  const presets = {
    saas: { label: "B2B SaaS", leads: 2500, replyRate: 9, meetingRate: 55, closeRate: 22, dealValue: 6500, salesCycle: 45 },
    agency: { label: "Agency/Services", leads: 1500, replyRate: 11, meetingRate: 60, closeRate: 28, dealValue: 4200, salesCycle: 30 },
    fintech: { label: "Fintech", leads: 3500, replyRate: 7, meetingRate: 48, closeRate: 18, dealValue: 12000, salesCycle: 75 },
    devtools: { label: "DevTools", leads: 2000, replyRate: 12, meetingRate: 65, closeRate: 25, dealValue: 8500, salesCycle: 60 },
    enterprise: { label: "Enterprise", leads: 1000, replyRate: 6, meetingRate: 52, closeRate: 15, dealValue: 45000, salesCycle: 120 },
  };

  const applyPreset = (key) => {
    setPreset(key);
    const p = presets[key];
    setLeads(p.leads); setReplyRate(p.replyRate); setMeetingRate(p.meetingRate);
    setCloseRate(p.closeRate); setDealValue(p.dealValue); setSalesCycle(p.salesCycle);
  };

  const metrics = useMemo(() => {
    const replies = Math.round(leads * (replyRate / 100));
    const meetings = Math.round(replies * (meetingRate / 100));
    const deals = Math.round(meetings * (closeRate / 100));
    const newRevenue = deals * dealValue;
    const pipelineValue = meetings * dealValue;
    const annualRevenue = newRevenue * 12;
    return { replies, meetings, deals, newRevenue, pipelineValue, annualRevenue };
  }, [leads, replyRate, meetingRate, closeRate, dealValue]);

  const funnelStages = [
    { label: "Leads contacted", value: leads, pct: 100, color: "var(--gray)" },
    { label: "Replies", value: metrics.replies, pct: replyRate, color: "var(--cyan)" },
    { label: "Meetings booked", value: metrics.meetings, pct: (metrics.meetings / leads) * 100, color: "var(--cyan)" },
    { label: "Deals closed", value: metrics.deals, pct: (metrics.deals / leads) * 100, color: "var(--green)" },
  ];

  return (
    <>
      <section className="page-hero grid-bg" style={{ padding: "80px 40px 64px", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2, background: "linear-gradient(90deg, transparent, var(--cyan), transparent)" }}></div>
        <div style={{ maxWidth: 1280, margin: "0 auto", position: "relative" }}>
          <BackToHome navigate={navigate} />
          <span className="tag">— pipeline calculator</span>
          <h1 className="reveal" style={{ fontFamily: "var(--body)", fontSize: "clamp(40px, 7vw, 88px)", lineHeight: 1, fontWeight: 700, letterSpacing: "-0.03em", margin: "20px 0 24px", maxWidth: "18ch" }}>
            What could your <span style={{ color: "var(--cyan)" }}>outbound actually</span> produce?
          </h1>
          <p className="reveal" style={{ fontSize: 18, lineHeight: 1.6, color: "var(--gray)", maxWidth: 640, animationDelay: "0.15s" }}>
            Pick your industry. Tune the levers. See the pipeline. Based on real benchmarks from 94 client engagements — not hopium.
          </p>
        </div>
      </section>

      <section className="section-pad" style={{ padding: "40px 40px 20px" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <div style={{ fontFamily: "var(--mono)", fontSize: 11, color: "var(--green)", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 16 }}>— start with a preset</div>
          <div className="presets-scroll" style={{ display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center" }}>
            {Object.entries(presets).map(([key, p]) => (
              <button key={key} className={`preset-btn ${preset === key ? "active" : ""}`} onClick={() => applyPreset(key)}>{p.label}</button>
            ))}
            <button onClick={() => applyPreset("saas")} className="preset-btn" style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
              <RotateCcw size={12} /> Reset
            </button>
          </div>
        </div>
      </section>

      <section className="section-pad dotted-bg" style={{ padding: "60px 40px 100px", position: "relative" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <div className="calc-layout" style={{ display: "grid", gridTemplateColumns: "1fr 1.1fr", gap: 32, alignItems: "start" }}>
            <div className="inputs-panel" style={{ background: "var(--navy)", border: "1px solid var(--gray-dim)", borderRadius: 12, padding: "36px 32px" }}>
              <div style={{ fontFamily: "var(--mono)", fontSize: 11, color: "var(--cyan)", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 28, display: "flex", alignItems: "center", gap: 8 }}>
                <span style={{ width: 6, height: 6, background: "var(--green)", borderRadius: "50%", animation: "pulse-dot 2s infinite" }}></span>
                inputs — drag to tune
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
                <SliderRow icon={Users} label="leads contacted / month" value={leads.toLocaleString()} min={250} max={10000} step={250} rawValue={leads} onChange={setLeads} />
                <SliderRow icon={Mail} label="reply rate (%)" value={`${replyRate}%`} min={3} max={20} step={0.5} rawValue={replyRate} onChange={setReplyRate} hint="industry avg: 6–12%" />
                <SliderRow icon={Calendar} label="reply → meeting (%)" value={`${meetingRate}%`} min={20} max={80} step={1} rawValue={meetingRate} onChange={setMeetingRate} hint="depends on qualification" />
                <SliderRow icon={TrendingUp} label="meeting → close (%)" value={`${closeRate}%`} min={5} max={50} step={1} rawValue={closeRate} onChange={setCloseRate} hint="your sales team's job" />
                <SliderRow icon={DollarSign} label="avg deal value ($)" value={`$${dealValue.toLocaleString()}`} min={500} max={100000} step={500} rawValue={dealValue} onChange={setDealValue} />
                <SliderRow icon={TrendingUp} label="sales cycle (days)" value={`${salesCycle}d`} min={14} max={180} step={1} rawValue={salesCycle} onChange={setSalesCycle} />
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              <div className="outputs-panel" style={{ background: "var(--black)", border: "1px solid var(--cyan)", borderRadius: 12, padding: "36px 32px", boxShadow: "0 0 40px -10px var(--cyan-dim)", position: "relative" }}>
                <div style={{ position: "absolute", top: 16, right: 20, fontFamily: "var(--mono)", fontSize: 10, color: "var(--cyan)", letterSpacing: "0.1em", textTransform: "uppercase", display: "inline-flex", alignItems: "center", gap: 6 }}>
                  <span style={{ width: 6, height: 6, background: "var(--green)", borderRadius: "50%", animation: "pulse-dot 2s infinite" }}></span>
                  projection
                </div>
                <div style={{ fontFamily: "var(--mono)", fontSize: 11, color: "var(--gray)", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 12 }}>new monthly revenue</div>
                <div className="big-stat metric-value" style={{ fontFamily: "var(--body)", fontSize: 72, fontWeight: 700, color: "var(--green)", lineHeight: 1, letterSpacing: "-0.035em", marginBottom: 24 }}>
                  ${metrics.newRevenue.toLocaleString()}
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", paddingTop: 20, borderTop: "1px solid var(--gray-dim)", flexWrap: "wrap", gap: 16 }}>
                  <div>
                    <div style={{ fontFamily: "var(--mono)", fontSize: 10, color: "var(--gray)", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 4 }}>annualized</div>
                    <div className="metric-value" style={{ fontFamily: "var(--body)", fontSize: 20, fontWeight: 700, color: "var(--cyan)" }}>${metrics.annualRevenue.toLocaleString()}</div>
                  </div>
                  <div>
                    <div style={{ fontFamily: "var(--mono)", fontSize: 10, color: "var(--gray)", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 4 }}>pipeline value</div>
                    <div className="metric-value" style={{ fontFamily: "var(--body)", fontSize: 20, fontWeight: 700, color: "var(--cyan)" }}>${metrics.pipelineValue.toLocaleString()}</div>
                  </div>
                </div>
              </div>

              <div className="metrics-grid" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 1, background: "var(--gray-dim)", border: "1px solid var(--gray-dim)", borderRadius: 8, overflow: "hidden" }}>
                {[
                  { label: "leads", value: leads.toLocaleString(), color: "var(--gray)" },
                  { label: "replies", value: metrics.replies.toLocaleString(), color: "var(--cyan)" },
                  { label: "meetings", value: metrics.meetings.toLocaleString(), color: "var(--cyan)" },
                  { label: "deals", value: metrics.deals.toLocaleString(), color: "var(--green)" },
                ].map((m, i) => (
                  <div key={i} style={{ background: "var(--black)", padding: "18px 16px" }}>
                    <div className="metric-value" style={{ fontFamily: "var(--body)", fontSize: 22, fontWeight: 700, color: m.color, lineHeight: 1, marginBottom: 6 }}>{m.value}</div>
                    <div style={{ fontFamily: "var(--mono)", fontSize: 10, color: "var(--gray)", letterSpacing: "0.1em", textTransform: "uppercase" }}>{m.label}</div>
                  </div>
                ))}
              </div>

              <div style={{ background: "var(--navy)", border: "1px solid var(--gray-dim)", borderRadius: 12, padding: "28px 28px" }}>
                <div style={{ fontFamily: "var(--mono)", fontSize: 11, color: "var(--green)", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 20 }}>— conversion funnel</div>
                <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                  {funnelStages.map((stage, i) => (
                    <div key={i} className="funnel-row" style={{ display: "grid", gridTemplateColumns: "160px 1fr 100px", gap: 16, alignItems: "center" }}>
                      <div style={{ fontFamily: "var(--body)", fontSize: 13, color: "var(--white)" }}>{stage.label}</div>
                      <div className="funnel-bar-container" style={{ height: 28, background: "var(--black)", borderRadius: 4, overflow: "hidden", position: "relative", border: "1px solid var(--gray-dim)" }}>
                        <div style={{ height: "100%", width: `${stage.pct}%`, background: `linear-gradient(90deg, ${stage.color}22 0%, ${stage.color} 100%)`, transition: "width 0.4s cubic-bezier(.2,.8,.2,1)", borderRight: `2px solid ${stage.color}` }}></div>
                      </div>
                      <div style={{ fontFamily: "var(--mono)", fontSize: 13, color: stage.color, fontWeight: 700, textAlign: "right" }}>{stage.value.toLocaleString()}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div style={{ marginTop: 24, padding: "16px 20px", background: "var(--navy)", border: "1px dashed var(--gray-dim)", borderRadius: 8, fontFamily: "var(--mono)", fontSize: 12, color: "var(--gray)", lineHeight: 1.7 }}>
            {"// projections based on median outcomes across 94 client engagements."}<br />
            {"// actual results depend on ICP quality, offer strength, and sales execution."}<br />
            {"// we don't guarantee numbers — we engineer the best shot at them."}
          </div>
        </div>
      </section>

      <section className="section-pad" style={{ padding: "100px 40px", background: "var(--navy)", borderTop: "1px solid var(--gray-dim)", borderBottom: "1px solid var(--gray-dim)" }}>
        <div style={{ maxWidth: 1000, margin: "0 auto" }}>
          <span className="tag">— how to read this</span>
          <h2 style={{ fontFamily: "var(--body)", fontSize: "clamp(28px, 4.5vw, 48px)", lineHeight: 1.1, fontWeight: 700, letterSpacing: "-0.025em", margin: "20px 0 40px", maxWidth: "20ch" }}>
            The number that matters is the one <span style={{ color: "var(--cyan)" }}>you can actually close</span>.
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 20 }}>
            {[
              { n: "01", title: "Leads are the input", text: "We control this directly. Volume is a function of your ICP size and sending infrastructure." },
              { n: "02", title: "Reply rate is our KPI", text: "This is what we're judged on. 6–12% is normal. Below that means the copy or list is broken." },
              { n: "03", title: "Meeting rate is shared", text: "Depends on how well we qualify replies AND how responsive your team is." },
              { n: "04", title: "Close rate is yours", text: "We don't close deals. If meetings convert low, the product, pricing, or sales process needs a look." },
            ].map((item, i) => (
              <div key={i} style={{ background: "var(--black)", border: "1px solid var(--gray-dim)", borderRadius: 8, padding: "24px 24px" }}>
                <div style={{ fontFamily: "var(--mono)", fontSize: 12, color: "var(--cyan)", letterSpacing: "0.1em", marginBottom: 10 }}>{item.n}</div>
                <h3 style={{ fontSize: 17, fontWeight: 700, margin: "0 0 10px", letterSpacing: "-0.01em" }}>{item.title}</h3>
                <p style={{ fontSize: 13, lineHeight: 1.6, color: "var(--gray)", margin: 0 }}>{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad grid-bg" style={{ padding: "120px 40px", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: "20%", left: "10%", width: 400, height: 400, borderRadius: "50%", background: "radial-gradient(circle, var(--cyan) 0%, transparent 70%)", opacity: 0.12, filter: "blur(60px)" }}></div>
        <div style={{ maxWidth: 800, margin: "0 auto", position: "relative", textAlign: "center" }}>
          <span className="tag">— like what you see?</span>
          <h2 style={{ fontFamily: "var(--body)", fontSize: "clamp(36px, 6vw, 72px)", lineHeight: 0.95, fontWeight: 700, letterSpacing: "-0.035em", margin: "24px 0 24px" }}>
            Let's make it <span style={{ color: "var(--cyan)" }}>real</span>.
          </h2>
          <p style={{ fontSize: 17, lineHeight: 1.6, maxWidth: 560, margin: "0 auto 40px", color: "var(--gray)" }}>
            30 minutes. We'll stress-test your assumptions and show you what it'd take.
          </p>
          <div className="cta-buttons-final" style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <button type="button" onClick={openCalendly} className="btn-primary" style={{ padding: "16px 32px", borderRadius: 4, textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 10, fontSize: 15 }}>
              Book a free call <ArrowUpRight size={18} />
            </button>
            <button onClick={() => navigate("services")} className="btn-ghost" style={{ padding: "16px 32px", borderRadius: 4, display: "inline-flex", alignItems: "center", gap: 10, fontSize: 15 }}>
              See services →
            </button>
          </div>
        </div>
      </section>

      <Footer navigate={navigate} />
    </>
  );
}


// ============================================================================
// FAQ PAGE
// ============================================================================
function FAQPage({ navigate }) {
  const [activeCategory, setActiveCategory] = useState("all");
  const [search, setSearch] = useState("");
  const [openIdx, setOpenIdx] = useState(null);

  const categories = [
    { key: "all", label: "All questions" },
    { key: "results", label: "Results & Timing" },
    { key: "process", label: "How we work" },
    { key: "fit", label: "Is this for me?" },
    { key: "pricing", label: "Pricing" },
    { key: "technical", label: "Technical" },
  ];

  const faqs = [
    { cat: "results", q: "How fast until we see replies?", a: "Usually 10–14 days from kickoff. The first week goes to domain warm-up and ICP tightening. We'd rather start slow and get replies that matter than blast fast and get spam complaints. Meetings typically start landing in Week 3–4." },
    { cat: "results", q: "What reply rate should I expect?", a: "For a properly warmed, well-targeted campaign: 6–12%. We aim for 9%+ as a healthy benchmark. Anything above 15% is exceptional and usually means the offer + ICP alignment is extremely tight. Below 4% means something's broken." },
    { cat: "results", q: "Do you guarantee meetings or results?", a: "No — anyone who does is lying or padding the bill. We guarantee the system: infrastructure, copy quality, volume, deliverability monitoring. Results depend on ICP fit, offer strength, and market timing. In 94 client engagements, 91 saw qualified meetings within 30 days." },
    { cat: "results", q: "What if it doesn't work?", a: "We diagnose first. Usually the problem is one of three things: (1) ICP isn't tight enough, (2) offer isn't compelling to that ICP, (3) sales team isn't closing what we're booking. We'll tell you honestly which it is, and either fix it together or refund the next cycle if the fix is outside our scope." },
    { cat: "process", q: "Who writes the emails?", a: "Humans — specifically, the same person who interviewed you in Week 1. We don't use ChatGPT to draft sequences. We use AI for research and personalization variables, but the actual voice and structure of every sequence is human-written and human-edited." },
    { cat: "process", q: "How much of my time does this take?", a: "Week 1: about 4 hours (kickoff call + messaging workshop + call recordings we listen to). Weeks 2–4+: 30-60 minutes per week for a sync call, plus reviewing copy drafts. You close meetings we book — that's where you spend most of your time after month one." },
    { cat: "process", q: "Do I need to supply the prospect list?", a: "No. Building the right list is half the work and most of the results. You tell us who your best customers look like — titles, company size, industry, trigger events — and we find them, verify their emails, and load them into the sequence." },
    { cat: "process", q: "Can I see the emails before they go out?", a: "Yes. Every sequence gets your approval before launch, and you can request changes mid-flight. What you can't do is override deliverability best practices — like demanding we send 500 emails/day from a single domain on Day 2." },
    { cat: "process", q: "Who handles replies?", a: "Depends on the tier. In Cold Email Systems and B2B Outbound Growth, you handle replies (we classify them for you). In AI Automation, we auto-sort them into buckets. In Done-For-You Pipeline, we reply to qualify, handle objections, and book meetings directly to your calendar." },
    { cat: "fit", q: "What industries do you work with?", a: "B2B — SaaS, agencies, professional services, fintech, devtools, data/AI. If your deal size is above $2k and you sell to a definable buyer with a clear job title, we can probably help. We've said no to crypto, MLM, shady lead gen, and anything selling to individuals." },
    { cat: "fit", q: "Minimum deal size or company stage?", a: "$2,000 minimum ACV for the math to work. Below that, your close rate × deal value rarely covers our retainer. Stage-wise: post-revenue is ideal. Pre-revenue is fine if you have a clear ICP hypothesis." },
    { cat: "fit", q: "Are we too small for this?", a: "If you're a founder doing <$10k MRR, probably yes — you'll get more leverage from founder-led sales + your network. We shine once you've proven the model works and need to scale outbound without scaling hiring. Rough floor: $20k MRR." },
    { cat: "fit", q: "We already have an SDR team. Why would we hire you?", a: "Two reasons people do: (1) you want the system behind the SDRs upgraded — deliverability, sequences, tools — without retraining the team, or (2) you want us to handle top-of-funnel prospecting so your SDRs focus only on qualified conversations." },
    { cat: "pricing", q: "What does it cost?", a: "Four tiers: Cold Email Systems from $399/mo, B2B Outbound Growth from $444/mo, AI Automation from $1555/mo, Done-For-You Pipeline from $777/mo. Setup fees are included. Tools (domains, sending platforms, data) are passed through at cost — typically $300–800/mo additional." },
    { cat: "pricing", q: "How long is the contract?", a: "3-month minimum to give the system time to work. After that, month-to-month. No auto-renewal clauses, no cancellation fees. We keep you because the pipeline is working, not because the paperwork says so." },
    { cat: "pricing", q: "Is there a setup fee?", a: "No separate setup fee — it's included in Month 1. That said, Month 1 is heavy on infrastructure work with less sending volume, so the ROI curve starts slow and ramps. By Month 2, you're running at full volume." },
    { cat: "pricing", q: "What if I want to pause?", a: "You can pause anytime after the 3-month minimum with 30 days notice. Domains stay warm for 60 days during pause. Restart is fast — no need to redo the Week 1 discovery work unless your ICP or offer has changed materially." },
    { cat: "technical", q: "What sending platforms do you use?", a: "Primarily Instantly and Smartlead — they're the gold standard for cold email infrastructure in 2026. For specific use cases we also use Lemlist (for video personalization) and Outreach.io (for enterprise CRM integration)." },
    { cat: "technical", q: "Won't cold outreach hurt our brand or main domain?", a: "Not if it's done right. We never send cold email from your main domain — we use separate lookalike domains (e.g. getros.co instead of ros.co) that we own, warm, and protect. Your primary domain's reputation stays clean." },
    { cat: "technical", q: "Is this GDPR / CAN-SPAM / CASL compliant?", a: "Yes. We follow CAN-SPAM fully. For EU prospects under GDPR, we rely on legitimate interest basis for B2B outreach with opt-out. For Canada under CASL, we require implied or express consent signals. We'll adjust strategy based on your risk tolerance." },
    { cat: "technical", q: "Do you integrate with our CRM?", a: "Yes — HubSpot, Salesforce, Pipedrive, Close, and Attio natively. For others we can build via Zapier or direct API. Meetings booked land as deals with full sequence history attached." },
    { cat: "technical", q: "How do you verify email addresses?", a: "Dual verification: NeverBounce as primary, ZeroBounce as secondary. Anything flagged as 'risky' or 'catch-all' gets a second-tier verification pass. Target bounce rate is under 3%." },
  ];

  const filtered = useMemo(() => {
    let list = faqs;
    if (activeCategory !== "all") list = list.filter(f => f.cat === activeCategory);
    if (search.trim()) {
      const s = search.toLowerCase();
      list = list.filter(f => f.q.toLowerCase().includes(s) || f.a.toLowerCase().includes(s));
    }
    return list;
  }, [activeCategory, search]);

  return (
    <>
      <section className="page-hero grid-bg" style={{ padding: "80px 40px 56px", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2, background: "linear-gradient(90deg, transparent, var(--cyan), transparent)" }}></div>
        <div style={{ maxWidth: 900, margin: "0 auto", position: "relative" }}>
          <BackToHome navigate={navigate} />
          <span className="tag">— frequently asked</span>
          <h1 className="reveal" style={{ fontFamily: "var(--body)", fontSize: "clamp(40px, 7vw, 88px)", lineHeight: 1, fontWeight: 700, letterSpacing: "-0.03em", margin: "20px 0 24px", maxWidth: "16ch" }}>
            Straight answers to <span style={{ color: "var(--cyan)" }}>every real question</span>.
          </h1>
          <p className="reveal" style={{ fontSize: 18, lineHeight: 1.6, color: "var(--gray)", maxWidth: 640, animationDelay: "0.15s" }}>
            If you're about to book a call, you probably have a dozen of these. We've answered them honestly so you can come to the call with sharper questions.
          </p>
        </div>
      </section>

      <section className="section-pad" style={{ padding: "40px 40px 40px" }}>
        <div style={{ maxWidth: 900, margin: "0 auto" }}>
          <div className="filter-row" style={{ display: "flex", alignItems: "center", gap: 20, justifyContent: "space-between" }}>
            <div className="cat-chips" style={{ display: "flex", gap: 8, flexWrap: "wrap", flex: 1 }}>
              {categories.map(c => (
                <button key={c.key} className={`cat-chip ${activeCategory === c.key ? "active" : ""}`} onClick={() => setActiveCategory(c.key)}>{c.label}</button>
              ))}
            </div>
            <div style={{ position: "relative", width: "100%", maxWidth: 280 }}>
              <Search size={16} style={{ position: "absolute", top: "50%", left: 16, transform: "translateY(-50%)", color: "var(--gray)" }} />
              <input type="text" className="search-input" placeholder="Search questions..." value={search} onChange={(e) => setSearch(e.target.value)} />
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad" style={{ padding: "20px 40px 100px" }}>
        <div style={{ maxWidth: 900, margin: "0 auto" }}>
          {filtered.length === 0 ? (
            <div style={{ padding: "60px 40px", textAlign: "center", background: "var(--navy)", border: "1px dashed var(--gray-dim)", borderRadius: 12 }}>
              <HelpCircle size={32} style={{ color: "var(--gray)", marginBottom: 16 }} />
              <div style={{ fontFamily: "var(--body)", fontSize: 18, fontWeight: 600, marginBottom: 8 }}>No matches found</div>
              <div style={{ fontSize: 14, color: "var(--gray)" }}>Try a different search term or category.</div>
            </div>
          ) : (
            <>
              <div style={{ fontFamily: "var(--mono)", fontSize: 11, color: "var(--gray)", letterSpacing: "0.1em", marginBottom: 12 }}>
                {filtered.length} {filtered.length === 1 ? "QUESTION" : "QUESTIONS"}
              </div>
              {filtered.map((faq, i) => (
                <div key={`${activeCategory}-${search}-${i}`} className="faq-item" onClick={() => setOpenIdx(openIdx === i ? null : i)}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 24 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 16, flex: 1, minWidth: 0 }}>
                      <span style={{ fontFamily: "var(--mono)", fontSize: 12, color: "var(--gray)", flexShrink: 0, width: 28 }}>0{i + 1}</span>
                      <h3 className="faq-q" style={{ fontFamily: "var(--body)", fontSize: "clamp(18px, 2.2vw, 22px)", fontWeight: 600, margin: 0, letterSpacing: "-0.015em", color: openIdx === i ? "var(--cyan)" : "var(--white)", transition: "color 0.3s" }}>
                        {faq.q}
                      </h3>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: 12, flexShrink: 0 }}>
                      <span style={{ fontFamily: "var(--mono)", fontSize: 9, color: "var(--green)", letterSpacing: "0.15em", textTransform: "uppercase", padding: "4px 8px", border: "1px solid var(--gray-dim)", borderRadius: 3 }}>
                        {categories.find(c => c.key === faq.cat)?.label.split(" ")[0]}
                      </span>
                      <div style={{ width: 32, height: 32, borderRadius: 4, border: "1px solid var(--gray-dim)", color: "var(--cyan)", display: "grid", placeItems: "center", fontSize: 18, transition: "all 0.3s", transform: openIdx === i ? "rotate(45deg)" : "rotate(0)", borderColor: openIdx === i ? "var(--cyan)" : "var(--gray-dim)" }}>+</div>
                    </div>
                  </div>
                  <div className="faq-wrap-inner" style={{ maxHeight: openIdx === i ? 400 : 0, overflow: "hidden", transition: "max-height 0.5s ease, margin 0.3s, opacity 0.3s", marginTop: openIdx === i ? 16 : 0, marginLeft: 44, opacity: openIdx === i ? 1 : 0 }}>
                    <p style={{ fontSize: 15, lineHeight: 1.7, color: "var(--gray)", margin: 0, maxWidth: "70ch" }}>{faq.a}</p>
                  </div>
                </div>
              ))}
            </>
          )}
        </div>
      </section>

      <section className="section-pad grid-bg" style={{ padding: "120px 40px", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: "20%", left: "10%", width: 400, height: 400, borderRadius: "50%", background: "radial-gradient(circle, var(--cyan) 0%, transparent 70%)", opacity: 0.12, filter: "blur(60px)" }}></div>
        <div style={{ maxWidth: 800, margin: "0 auto", position: "relative", textAlign: "center" }}>
          <span className="tag">— still have questions?</span>
          <h2 style={{ fontFamily: "var(--body)", fontSize: "clamp(36px, 6vw, 72px)", lineHeight: 0.95, fontWeight: 700, letterSpacing: "-0.035em", margin: "24px 0 24px" }}>
            Ask them <span style={{ color: "var(--cyan)" }}>on a call</span>.
          </h2>
          <p style={{ fontSize: 17, lineHeight: 1.6, maxWidth: 560, margin: "0 auto 40px", color: "var(--gray)" }}>
            30 minutes. Bring your skepticism. We'd rather over-answer your questions now than under-deliver later.
          </p>
          <div className="cta-buttons-final" style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <button type="button" onClick={openCalendly} className="btn-primary" style={{ padding: "16px 32px", borderRadius: 4, textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 10, fontSize: 15 }}>
              Book a free call <ArrowUpRight size={18} />
            </button>
            <a href="mailto:ruhitahmed111@gmail.com" className="btn-ghost" style={{ padding: "16px 32px", borderRadius: 4, textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 10, fontSize: 15 }}>
              Email directly →
            </a>
          </div>
          <div style={{ marginTop: 32, fontFamily: "var(--mono)", fontSize: 12, color: "var(--gray)" }}>
            or reach out on <a href="https://www.linkedin.com/company/107543736/" target="_blank" rel="noopener noreferrer" style={{ color: "var(--cyan)", textDecoration: "none" }}>LinkedIn ↗</a>
          </div>
        </div>
      </section>

      <Footer navigate={navigate} />
    </>
  );
}


// ============================================================================
// GLOBAL STYLES
// ============================================================================
const STYLES = `
  @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500;700&display=swap');
  :root {
    --black: #0A0A0A; --navy: #111827; --midnight: #1E3A5F;
    --cyan: #00C2FF; --cyan-dim: #00C2FF33; --green: #00E5A0;
    --orange: #F97316; --white: #FFFFFF; --gray: #7B7B7B; --gray-dim: #7B7B7B33;
    --body: 'Space Grotesk', system-ui, sans-serif;
    --mono: 'JetBrains Mono', monospace;
  }
  * { box-sizing: border-box; }
  body { margin: 0; overflow-x: hidden; background: #0A0A0A; }
  html { overflow-x: hidden; scroll-behavior: smooth; }
  .grid-bg {
    background-image:
      linear-gradient(rgba(0,194,255,0.04) 1px, transparent 1px),
      linear-gradient(90deg, rgba(0,194,255,0.04) 1px, transparent 1px);
    background-size: 48px 48px;
  }
  .dotted-bg {
    background-image: radial-gradient(var(--cyan-dim) 1px, transparent 1px);
    background-size: 24px 24px;
  }
  @keyframes pulse-dot { 0%, 100% { opacity: 1; transform: scale(1); } 50% { opacity: 0.5; transform: scale(1.4); } }
  @keyframes reveal { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: translateY(0); } }
  @keyframes blink { 50% { opacity: 0; } }
  @keyframes marq { from { transform: translateX(0); } to { transform: translateX(-50%); } }
  @keyframes dash { to { stroke-dashoffset: -20; } }
  @keyframes countUp { from { opacity: 0.3; transform: translateY(4px); } to { opacity: 1; transform: translateY(0); } }
  .reveal { animation: reveal 0.9s cubic-bezier(.2,.7,.2,1) both; }
  .cursor::after { content: '_'; animation: blink 1s infinite; color: var(--cyan); margin-left: 4px; }
  .marquee-track { animation: marq 35s linear infinite; }
  .metric-value { animation: countUp 0.3s ease; }
  .timeline-line { stroke-dasharray: 4 4; animation: dash 1s linear infinite; }

  .btn-primary {
    background: var(--cyan); color: var(--black); border: 2px solid var(--cyan);
    transition: all 0.25s; font-weight: 700; letter-spacing: 0.02em; cursor: pointer;
  }
  .btn-primary:hover { background: var(--black); color: var(--cyan); box-shadow: 0 0 24px var(--cyan-dim); }
  .btn-ghost {
    background: transparent; color: var(--cyan); border: 1px solid var(--cyan);
    transition: all 0.25s; font-weight: 500; cursor: pointer;
  }
  .btn-ghost:hover { background: var(--cyan); color: var(--black); }

  .nav-link {
    position: relative; color: var(--white); text-decoration: none;
    font-size: 14px; font-weight: 500; cursor: pointer; background: none;
    border: none; font-family: var(--body); padding: 0;
  }
  .nav-link::after {
    content: ''; position: absolute; left: 0; bottom: -6px; width: 0; height: 1px;
    background: var(--cyan); transition: width 0.3s;
  }
  .nav-link:hover { color: var(--cyan); }
  .nav-link:hover::after { width: 100%; }
  .nav-link.active { color: var(--cyan); }
  .nav-link.active::after { width: 100%; }

  .tag {
    display: inline-block; font-family: var(--mono); font-size: 10px; font-weight: 700;
    color: var(--green); text-transform: uppercase; letter-spacing: 0.15em;
    padding: 6px 10px; border: 1px solid var(--green); border-radius: 4px;
  }
  .corner-mark { position: absolute; width: 12px; height: 12px; border: 1px solid var(--cyan); }

  .service-card {
    background: var(--navy); border: 1px solid var(--gray-dim);
    transition: all 0.35s cubic-bezier(.2,.8,.2,1);
    position: relative; overflow: hidden;
  }
  .service-card:hover { border-color: var(--cyan); transform: translateY(-4px); box-shadow: 0 12px 40px -10px var(--cyan-dim); }
  .service-card::before {
    content: ''; position: absolute; top: 0; left: 0; width: 100%; height: 2px;
    background: var(--cyan); transform: scaleX(0); transform-origin: left; transition: transform 0.4s;
  }
  .service-card:hover::before { transform: scaleX(1); }

  input[type=range] { -webkit-appearance: none; background: transparent; width: 100%; }
  input[type=range]::-webkit-slider-runnable-track { height: 2px; background: var(--gray-dim); border-radius: 2px; }
  input[type=range]::-webkit-slider-thumb {
    -webkit-appearance: none; width: 20px; height: 20px; background: var(--cyan);
    border: 2px solid var(--black); border-radius: 50%; margin-top: -9px; cursor: grab;
    box-shadow: 0 0 12px var(--cyan-dim);
  }
  input[type=range]::-moz-range-track { height: 2px; background: var(--gray-dim); border-radius: 2px; }
  input[type=range]::-moz-range-thumb {
    width: 20px; height: 20px; background: var(--cyan); border: 2px solid var(--black);
    border-radius: 50%; cursor: grab;
  }

  .preset-btn, .cat-chip {
    background: var(--navy); border: 1px solid var(--gray-dim); color: var(--white);
    padding: 10px 18px; border-radius: 999px; cursor: pointer; font-family: var(--mono);
    font-size: 12px; letter-spacing: 0.05em; transition: all 0.25s; font-weight: 500;
  }
  .preset-btn:hover, .cat-chip:hover { border-color: var(--cyan); color: var(--cyan); }
  .preset-btn.active, .cat-chip.active { background: var(--cyan); color: var(--black); border-color: var(--cyan); font-weight: 700; }
  .cat-chip { color: var(--gray); }

  .search-input {
    width: 100%; background: var(--navy); border: 1px solid var(--gray-dim); color: var(--white);
    padding: 16px 16px 16px 48px; border-radius: 8px; font-family: var(--body); font-size: 15px;
    transition: all 0.25s;
  }
  .search-input:focus { outline: none; border-color: var(--cyan); box-shadow: 0 0 20px var(--cyan-dim); }
  .search-input::placeholder { color: var(--gray); }

  .week-pill {
    display: flex; align-items: center; gap: 12px; padding: 16px 20px;
    border: 1px solid var(--gray-dim); background: var(--navy); border-radius: 8px;
    cursor: pointer; transition: all 0.3s; text-align: left; width: 100%;
    font-family: var(--body); color: var(--white);
  }
  .week-pill:hover { border-color: var(--cyan); }
  .week-pill.active { border-color: var(--cyan); background: rgba(0,194,255,0.08); box-shadow: inset 3px 0 0 var(--cyan); }

  .service-tab {
    background: var(--navy); border: 1px solid var(--gray-dim); padding: 20px 24px; border-radius: 8px;
    cursor: pointer; transition: all 0.3s; display: flex; align-items: center; gap: 16px;
    text-align: left; width: 100%; font-family: var(--body); color: var(--white);
  }
  .service-tab:hover { border-color: var(--cyan); transform: translateX(4px); }
  .service-tab.active { border-color: var(--cyan); background: rgba(0,194,255,0.06); box-shadow: inset 3px 0 0 var(--cyan); }

  .day-card {
    background: var(--black); border: 1px solid var(--gray-dim); border-radius: 8px;
    padding: 24px 22px; transition: all 0.3s; position: relative;
  }
  .day-card:hover { border-color: var(--cyan); transform: translateY(-2px); }

  .services-sidebar { position: sticky; top: 100px; align-self: start; }

  .faq-item { border-top: 1px solid var(--gray-dim); padding: 24px 0; cursor: pointer; transition: padding 0.3s; }
  .faq-item:last-child { border-bottom: 1px solid var(--gray-dim); }
  .faq-item:hover .faq-q { color: var(--cyan); }

  .comparison-table { width: 100%; border-collapse: collapse; font-family: var(--body); }
  .comparison-table th, .comparison-table td {
    padding: 16px 20px; text-align: left; border-bottom: 1px solid var(--gray-dim); font-size: 14px;
  }
  .comparison-table th {
    font-family: var(--mono); font-size: 11px; text-transform: uppercase; letter-spacing: 0.1em;
    color: var(--gray); font-weight: 500; border-bottom: 2px solid var(--cyan-dim);
  }
  .comparison-table td:not(:first-child) { text-align: center; font-family: var(--mono); }
  .check-yes { color: var(--green); font-size: 16px; font-weight: 700; }
  .check-no { color: var(--gray); opacity: 0.4; }

  .mobile-menu-btn { display: none; }
  .desktop-nav { display: flex; }

  @media (max-width: 900px) {
    .desktop-nav, .nav-cta-desktop { display: none !important; }
    .mobile-menu-btn { display: grid !important; }
    .nav-wrap { padding: 14px 20px !important; }
    .hero-section, .page-hero { padding: 48px 20px 56px !important; }
    .section-pad { padding: 64px 20px !important; }
    .hero-grid { grid-template-columns: 1fr !important; gap: 40px !important; }
    .services-grid { grid-template-columns: 1fr !important; gap: 14px !important; }
    .calc-grid, .calc-layout { grid-template-columns: 1fr !important; gap: 24px !important; }
    .inputs-grid { grid-template-columns: 1fr !important; }
    .metrics-grid { grid-template-columns: 1fr 1fr !important; }
    .funnel-row { grid-template-columns: 1fr !important; gap: 6px !important; }
    .funnel-bar-container { min-height: 32px !important; }
    .process-row { grid-template-columns: 1fr !important; gap: 10px !important; padding: 24px 0 !important; }
    .process-num { display: none !important; }
    .week-tabs { grid-template-columns: 1fr 1fr !important; gap: 10px !important; }
    .days-grid { grid-template-columns: 1fr !important; }
    .deliverables-tools-grid { grid-template-columns: 1fr !important; gap: 20px !important; }
    .services-layout { grid-template-columns: 1fr !important; gap: 24px !important; }
    .services-sidebar { position: static !important; top: auto !important; }
    .deliverables-grid { grid-template-columns: 1fr !important; }
    .benchmarks-grid { grid-template-columns: repeat(2, 1fr) !important; }
    .comparison-wrap { overflow-x: auto; margin: 0 -20px; padding: 0 20px; }
    .comparison-table { min-width: 640px; }
    .filter-row { flex-direction: column; align-items: stretch !important; gap: 20px !important; }
    .cat-chips, .presets-scroll { flex-wrap: nowrap !important; overflow-x: auto; padding-bottom: 8px; margin: 0 -20px; padding-left: 20px; padding-right: 20px; }
    .cat-chip, .preset-btn { flex-shrink: 0; }
    .footer-grid { grid-template-columns: 1fr 1fr !important; gap: 32px !important; }
    .footer-brand { grid-column: span 2; }
    .footer-bottom { flex-direction: column; align-items: flex-start !important; gap: 8px !important; }
    .hero-stats-row { gap: 20px !important; }
    .hero-stats-row > div > div:first-child { font-size: 28px !important; }
    .cta-buttons, .cta-buttons-contact, .cta-buttons-final, .final-cta-buttons { flex-direction: column; }
    .cta-buttons > a, .cta-buttons-contact > a, .cta-buttons-final > a, .final-cta-buttons > a,
    .cta-buttons > button, .cta-buttons-contact > button, .cta-buttons-final > button, .final-cta-buttons > button { width: 100%; justify-content: center; }
    .terminal-body { min-height: 200px !important; font-size: 11px !important; padding: 18px 16px !important; }
    .marquee-item { font-size: 12px !important; }
    .service-card, .service-detail, .calc-panel, .inputs-panel, .outputs-panel, .overview-card { padding: 24px !important; min-height: auto !important; }
    .projection-value { font-size: 48px !important; }
    .projection-sub { font-size: 34px !important; }
    .faq-question, .faq-q { font-size: 17px !important; }
    .faq-answer-wrap, .faq-wrap-inner { margin-left: 0 !important; }
    .philosophy-text { font-size: 22px !important; line-height: 1.35 !important; }
    .timeline-wrap { overflow-x: auto; margin: 0 -20px; padding: 0 20px 12px; }
    .timeline-svg { min-width: 700px; }
    .service-title, .overview-title { font-size: 28px !important; }
    .big-stat { font-size: 56px !important; }
  }

  @media (max-width: 480px) {
    .hero-section, .page-hero { padding: 32px 16px 40px !important; }
    .section-pad { padding: 56px 16px !important; }
    .nav-wrap { padding: 12px 16px !important; }
    .nav-tagline { display: none; }
    .hero-stats-row { flex-direction: column; align-items: flex-start; gap: 16px !important; }
    .footer-grid { grid-template-columns: 1fr !important; }
    .footer-brand { grid-column: span 1; }
    .footer-wrap { padding: 48px 20px 24px !important; }
    .marquee-section { padding: 18px 0 !important; }
    .terminal-footer-stats { flex-direction: column; gap: 12px; align-items: flex-start !important; }
    .terminal-footer-stats > div:last-child { text-align: left !important; }
    .week-tabs { grid-template-columns: 1fr !important; }
    .benchmarks-grid { grid-template-columns: 1fr !important; }
    .metrics-grid { grid-template-columns: 1fr !important; }
  }

  .mobile-drawer {
    position: fixed; top: 0; right: 0; bottom: 0; width: 85%; max-width: 340px;
    background: var(--black); border-left: 1px solid var(--cyan-dim);
    z-index: 100; padding: 80px 28px 32px;
    transform: translateX(100%); transition: transform 0.35s cubic-bezier(.2,.8,.2,1);
    display: flex; flex-direction: column; gap: 4px;
  }
  .mobile-drawer.open { transform: translateX(0); }
  .mobile-backdrop {
    position: fixed; inset: 0; background: rgba(0,0,0,0.7); backdrop-filter: blur(4px);
    z-index: 99; opacity: 0; pointer-events: none; transition: opacity 0.3s;
  }
  .mobile-backdrop.open { opacity: 1; pointer-events: auto; }
  .mobile-drawer button.nav-item {
    color: var(--white); padding: 16px 0;
    border-bottom: 1px solid var(--gray-dim); font-size: 16px;
    font-family: var(--body); font-weight: 500; background: none; border-left: none;
    border-right: none; border-top: none; cursor: pointer;
    display: flex; justify-content: space-between; align-items: center; width: 100%; text-align: left;
  }
  .mobile-drawer button.nav-item:hover { color: var(--cyan); }
  .mobile-drawer button.nav-item::after { content: '→'; color: var(--cyan); font-family: var(--mono); }
`;
