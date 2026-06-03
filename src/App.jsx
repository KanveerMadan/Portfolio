import { useState, useEffect, useRef } from "react";

const NAV_LINKS = ["About", "Skills", "Projects", "Research", "Experience", "Contact"];

const SKILLS = {
  Languages: ["Python", "Java", "JavaScript"],
  Frontend: ["React", "HTML", "CSS", "Tailwind CSS"],
  Backend: ["FastAPI", "Flask"],
  Databases: ["PostgreSQL"],
  "Core CS": ["DSA", "OOP", "DBMS"],
  Libraries: ["Pandas", "NumPy", "Scikit-learn", "XGBoost", "MediaPipe", "OpenCV"],
  Tools: ["Git", "Docker", "VS Code"],
};

const PROJECTS = [
  {
    title: "GaitScan",
    year: "2026",
    desc: "Full-stack AI system to analyze human gait from video using MediaPipe and OpenCV, generating clinical-style reports with AI-driven exercise prescriptions via a RAG pipeline and LLM integration.",
    stack: ["React", "FastAPI", "Python", "MediaPipe", "OpenCV", "Groq", "PostgreSQL", "JWT"],
    links: [
      { label: "Live", url: "https://gaitscan-frontend.vercel.app" },
      { label: "Frontend", url: "https://github.com/KanveerMadan/gaitscan-frontend.git" },
      { label: "Backend", url: "https://github.com/KanveerMadan/GaitScan.git" },
    ],
    tag: "AI · Health",
  },
  {
    title: "GreenPrint",
    year: "2026",
    desc: "Web app that scores users' digital carbon footprint (0–100 BDCI) based on internet habits, calibrated to India's power grid which is 1.67× more carbon-intensive than the global average.",
    stack: ["React", "Tailwind CSS", "FastAPI", "Scikit-learn", "XGBoost", "Gemini 2.0 Flash"],
    links: [
      { label: "Live", url: "https://greenprint-bdci.vercel.app" },
      { label: "GitHub", url: "https://github.com/KanveerMadan/greenprint-bdci.git" },
    ],
    tag: "AI · Sustainability",
  },
  {
    title: "ResQBot",
    year: "2025",
    desc: "Production-ready earthquake monitoring system using an ensemble ML model to classify USGS seismic events in real-time, delivering tiered alerts and natural language QA over WhatsApp.",
    stack: ["Python", "FastAPI", "Docker", "PostgreSQL", "Scikit-learn", "REST APIs"],
    links: [
      { label: "Demo", url: "https://youtube.com/shorts/6s9CHeJ8sJw?si=eZGm1suR_LybZDrm" },
      { label: "GitHub", url: "https://github.com/KanveerMadan/ResQbot.git" },
    ],
    tag: "ML · Systems",
  },
  {
    title: "Music Recommender",
    year: "2025",
    desc: "Content-based music recommendation engine that suggests tracks based on audio features and listening patterns, deployed as a full-stack web app.",
    stack: ["Python", "React", "Scikit-learn", "Pandas", "REST APIs"],
    links: [
      { label: "Live", url: "https://music-recommender-ly2d.onrender.com" },
      { label: "GitHub", url: "https://github.com/KanveerMadan/music-recommender.git" },
    ],
    tag: "ML · Web",
  },
];

const RESEARCH = [
  {
    title: "AI-Driven Earthquake Prediction and Alert System: A Hybrid Approach Using Seismic Data and Metadata",
    venue: "ICSDCT-2025, VIPS Delhi",
    type: "Published & Presented",
  },
  {
    title: "Adversarially Robust Phishing Email Detection via Deep Learning Architectures",
    venue: "IICTDS-2025, NMIMS Chandigarh",
    type: "Presented",
  },
];

function useInView(threshold = 0.12) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, inView];
}

function FadeIn({ children, delay = 0, y = 20 }) {
  const [ref, inView] = useInView();
  return (
    <div ref={ref} style={{
      opacity: inView ? 1 : 0,
      transform: inView ? "translateY(0)" : `translateY(${y}px)`,
      transition: `opacity 0.6s ease ${delay}s, transform 0.6s ease ${delay}s`,
    }}>
      {children}
    </div>
  );
}

const O = "#C84B11"; // orange accent
const OL = "#FDF0E8"; // orange tint bg

function Navbar({ active }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);
  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
      padding: "0 clamp(1.5rem, 6vw, 6rem)",
      background: scrolled ? "rgba(255,255,255,0.94)" : "transparent",
      backdropFilter: scrolled ? "blur(12px)" : "none",
      borderBottom: scrolled ? "1px solid #f0ede8" : "none",
      transition: "all 0.35s ease",
      display: "flex", alignItems: "center", justifyContent: "space-between", height: 64,
    }}>
      <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 22, fontWeight: 600, color: "#1a1208", letterSpacing: "0.02em" }}>
        KM
      </span>
      <div style={{ display: "flex", gap: "2.5rem" }}>
        {NAV_LINKS.map(l => (
          <a key={l} href={`#${l.toLowerCase()}`}
            style={{
              fontFamily: "'DM Sans', sans-serif", fontSize: 13, letterSpacing: "0.06em",
              color: active === l ? O : "#888070",
              textDecoration: "none", transition: "color 0.2s",
              fontWeight: active === l ? 500 : 400,
              borderBottom: active === l ? `1.5px solid ${O}` : "1.5px solid transparent",
              paddingBottom: 2,
            }}
          >{l}</a>
        ))}
      </div>
    </nav>
  );
}

function Hero() {
  const [typed, setTyped] = useState("");
  const full = "AI/ML Engineer & Full-Stack Developer";
  useEffect(() => {
    let i = 0;
    const t = setInterval(() => {
      if (i <= full.length) { setTyped(full.slice(0, i)); i++; }
      else clearInterval(t);
    }, 48);
    return () => clearInterval(t);
  }, []);

  return (
    <section id="about" style={{
      minHeight: "100vh", display: "flex", flexDirection: "column",
      justifyContent: "center", padding: "0 clamp(1.5rem, 6vw, 6rem)",
      background: "#FDFAF6", position: "relative", overflow: "hidden",
    }}>
      {/* Subtle decorative circle */}
      <div style={{
        position: "absolute", top: "10%", right: "-5%",
        width: 420, height: 420, borderRadius: "50%",
        border: "1px solid #f0e4d4", pointerEvents: "none",
      }} />
      <div style={{
        position: "absolute", top: "15%", right: "2%",
        width: 260, height: 260, borderRadius: "50%",
        border: "1px solid #f5dcc8", pointerEvents: "none",
      }} />

      <div style={{ position: "relative", zIndex: 1, maxWidth: 820 }}>
        <div style={{
          fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: O,
          letterSpacing: "0.18em", textTransform: "uppercase", marginBottom: "1.75rem",
          fontWeight: 500,
          opacity: 0, animation: "fadeUp 0.55s ease 0.2s forwards",
        }}>
          B.Tech AI & ML · VIPS Delhi · 8.73 CGPA
        </div>

        <h1 style={{
          fontSize: "clamp(3.5rem, 11vw, 7.5rem)",
          fontFamily: "'Cormorant Garamond', serif",
          fontWeight: 600, lineHeight: 0.95, margin: "0 0 2rem",
          color: "#1a1208", letterSpacing: "-0.01em",
          opacity: 0, animation: "fadeUp 0.55s ease 0.35s forwards",
        }}>
          Kanveer<br />
          <em style={{ color: O, fontStyle: "italic" }}>Madan</em>
        </h1>

        <p style={{
          fontFamily: "'DM Sans', sans-serif", fontSize: "clamp(0.95rem, 1.4vw, 1.1rem)",
          color: "#9a8e7e", lineHeight: 1.9, maxWidth: 520, marginBottom: "3rem",
          fontWeight: 400,
          opacity: 0, animation: "fadeUp 0.55s ease 0.5s forwards",
        }}>
          Building end-to-end AI and full-stack systems — from gait analysis
          platforms to earthquake alert networks. Two published research papers.
          Based in Delhi, India.
        </p>

        <div style={{
          display: "flex", gap: "1rem", flexWrap: "wrap",
          opacity: 0, animation: "fadeUp 0.55s ease 0.65s forwards",
        }}>
          <a href="#projects" style={{
            padding: "0.85rem 2.25rem",
            background: O, color: "#fff",
            fontFamily: "'DM Sans', sans-serif", fontSize: 13, fontWeight: 500,
            letterSpacing: "0.08em", textTransform: "uppercase", textDecoration: "none",
            borderRadius: 1, transition: "opacity 0.2s",
          }}
            onMouseEnter={e => e.target.style.opacity = "0.87"}
            onMouseLeave={e => e.target.style.opacity = "1"}
          >View Work</a>
          <a href="mailto:kanveermadan@gmail.com" style={{
            padding: "0.85rem 2.25rem",
            background: "transparent",
            border: "1px solid #d8cfc4", color: "#5a5040",
            fontFamily: "'DM Sans', sans-serif", fontSize: 13,
            letterSpacing: "0.08em", textTransform: "uppercase", textDecoration: "none",
            borderRadius: 1, transition: "all 0.2s",
          }}
            onMouseEnter={e => { e.target.style.borderColor = O; e.target.style.color = O; }}
            onMouseLeave={e => { e.target.style.borderColor = "#d8cfc4"; e.target.style.color = "#5a5040"; }}
          >Get In Touch</a>
        </div>

        <div style={{
          display: "flex", gap: "2rem", marginTop: "3.5rem", alignItems: "center",
          opacity: 0, animation: "fadeUp 0.55s ease 0.8s forwards",
        }}>
          {[
            { label: "LinkedIn", url: "https://linkedin.com/in/kanveer-madan" },
            { label: "GitHub", url: "https://github.com/KanveerMadan" },
            { label: "+91 8882798258", url: null },
          ].map((item, i) => (
            <span key={i} style={{ display: "flex", alignItems: "center", gap: "2rem" }}>
              {i > 0 && <span style={{ width: 1, height: 14, background: "#d8cfc4", display: "inline-block" }} />}
              {item.url
                ? <a href={item.url} target="_blank" rel="noreferrer" style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: "#9a8e7e", textDecoration: "none", transition: "color 0.2s" }}
                    onMouseEnter={e => e.target.style.color = O}
                    onMouseLeave={e => e.target.style.color = "#9a8e7e"}
                  >{item.label} ↗</a>
                : <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: "#9a8e7e" }}>{item.label}</span>
              }
            </span>
          ))}
        </div>
      </div>

      {/* Scroll cue */}
      <div style={{
        position: "absolute", bottom: "2.5rem", left: "clamp(1.5rem, 6vw, 6rem)",
        display: "flex", alignItems: "center", gap: 12,
        opacity: 0, animation: "fadeUp 0.55s ease 1.1s forwards",
      }}>
        <div style={{ width: 40, height: 1, background: "#d0c4b4" }} />
        <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: "#c0b4a0", letterSpacing: "0.15em", textTransform: "uppercase" }}>Scroll</span>
      </div>
    </section>
  );
}

function SectionHead({ num, title }) {
  return (
    <FadeIn>
      <div style={{ display: "flex", alignItems: "baseline", gap: "1.25rem", marginBottom: "3.5rem" }}>
        <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: O, letterSpacing: "0.15em", fontWeight: 500 }}>{num}</span>
        <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(2rem, 5vw, 3rem)", fontWeight: 600, color: "#1a1208", margin: 0, letterSpacing: "-0.01em" }}>{title}</h2>
        <div style={{ flex: 1, height: 1, background: "#ede5da", marginLeft: "0.5rem" }} />
      </div>
    </FadeIn>
  );
}

function Skills() {
  const [ref, inView] = useInView();
  return (
    <section id="skills" style={{ padding: "7rem clamp(1.5rem, 6vw, 6rem)", background: "#fff" }}>
      <SectionHead num="02 /" title="Skills" />
      <div ref={ref} style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "1px", border: "1px solid #ede5da", borderRadius: 4, overflow: "hidden" }}>
        {Object.entries(SKILLS).map(([cat, items], i) => (
          <div key={cat} style={{
            padding: "1.5rem",
            background: "#fff",
            borderRight: "1px solid #ede5da",
            borderBottom: "1px solid #ede5da",
            opacity: inView ? 1 : 0,
            transform: inView ? "translateY(0)" : "translateY(16px)",
            transition: `opacity 0.5s ease ${i * 0.06}s, transform 0.5s ease ${i * 0.06}s`,
          }}
            onMouseEnter={e => { e.currentTarget.style.background = OL; }}
            onMouseLeave={e => { e.currentTarget.style.background = "#fff"; }}
          >
            <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: O, letterSpacing: "0.14em", textTransform: "uppercase", fontWeight: 600, marginBottom: "1rem" }}>{cat}</div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
              {items.map(s => (
                <span key={s} style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12.5, color: "#6a5e4e", background: "#f5f0eb", borderRadius: 2, padding: "3px 9px" }}>{s}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section id="projects" style={{ padding: "7rem clamp(1.5rem, 6vw, 6rem)", background: "#FDFAF6" }}>
      <SectionHead num="03 /" title="Projects" />
      <div style={{ display: "flex", flexDirection: "column" }}>
        {PROJECTS.map((p, i) => (
          <FadeIn key={p.title} delay={i * 0.08}>
            <div style={{
              display: "grid", gridTemplateColumns: "200px 1fr auto",
              gap: "3rem", alignItems: "start",
              padding: "2.25rem 0",
              borderBottom: "1px solid #ede5da",
              transition: "background 0.2s",
            }}
              onMouseEnter={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.querySelector(".proj-title").style.color = O; }}
              onMouseLeave={e => { e.currentTarget.querySelector(".proj-title").style.color = "#1a1208"; }}
            >
              {/* Left col */}
              <div>
                <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: "#b0a090", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: "0.4rem" }}>{p.year}</div>
                <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: O, letterSpacing: "0.1em", background: OL, display: "inline-block", padding: "2px 8px", borderRadius: 2 }}>{p.tag}</div>
              </div>

              {/* Center col */}
              <div>
                <h3 className="proj-title" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.6rem", fontWeight: 600, color: "#1a1208", margin: "0 0 0.75rem", transition: "color 0.2s", letterSpacing: "-0.01em" }}>{p.title}</h3>
                <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: "#9a8e7e", lineHeight: 1.8, margin: "0 0 1.25rem", maxWidth: 560 }}>{p.desc}</p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
                  {p.stack.map(s => (
                    <span key={s} style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11.5, color: "#8a7e6e", background: "#f0ebe4", borderRadius: 2, padding: "2px 8px", letterSpacing: "0.03em" }}>{s}</span>
                  ))}
                </div>
              </div>

              {/* Right col — links */}
              <div style={{ display: "flex", flexDirection: "column", gap: "0.6rem", minWidth: 90, alignItems: "flex-end" }}>
                {p.links.map(l => (
                  <a key={l.label} href={l.url} target="_blank" rel="noreferrer" style={{
                    fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: "#9a8e7e",
                    textDecoration: "none", letterSpacing: "0.06em", transition: "color 0.2s",
                    display: "flex", alignItems: "center", gap: 4,
                  }}
                    onMouseEnter={e => e.currentTarget.style.color = O}
                    onMouseLeave={e => e.currentTarget.style.color = "#9a8e7e"}
                  >{l.label} ↗</a>
                ))}
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}

function Research() {
  return (
    <section id="research" style={{ padding: "7rem clamp(1.5rem, 6vw, 6rem)", background: "#fff" }}>
      <SectionHead num="04 /" title="Research" />
      <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
        {RESEARCH.map((r, i) => (
          <FadeIn key={i} delay={i * 0.1}>
            <div style={{
              display: "grid", gridTemplateColumns: "160px 1fr",
              gap: "2.5rem", alignItems: "start",
              padding: "2rem",
              background: OL,
              border: "1px solid #eaddd0",
              borderRadius: 4,
            }}>
              <div>
                <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: O, letterSpacing: "0.14em", textTransform: "uppercase", fontWeight: 600, marginBottom: "0.4rem" }}>{r.type}</div>
                <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: "#b0a090" }}>{r.venue}</div>
              </div>
              <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.2rem", fontWeight: 600, color: "#2a1e10", lineHeight: 1.55, margin: 0 }}>{r.title}</h3>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" style={{ padding: "7rem clamp(1.5rem, 6vw, 6rem)", background: "#FDFAF6" }}>
      <SectionHead num="05 /" title="Experience" />

      <FadeIn>
        <div style={{ display: "grid", gridTemplateColumns: "160px 1fr", gap: "2.5rem", alignItems: "start", paddingBottom: "3rem", borderBottom: "1px solid #ede5da" }}>
          <div>
            <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: "#b0a090", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "0.5rem" }}>June – July 2025</div>
            <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: O, letterSpacing: "0.08em", background: OL, display: "inline-block", padding: "2px 8px", borderRadius: 2 }}>Internship</div>
          </div>
          <div>
            <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.6rem", fontWeight: 600, color: "#1a1208", margin: "0 0 0.25rem", letterSpacing: "-0.01em" }}>Java & MERN Development Intern</h3>
            <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: O, marginBottom: "1rem" }}>CodeSquadz Education Pvt. Ltd</div>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: "#9a8e7e", lineHeight: 1.8, marginBottom: "1.25rem" }}>
              Built <strong style={{ color: "#5a4e3e", fontWeight: 500 }}>EduCrypt</strong> — a full-stack Student Management System with modules for student records, attendance tracking, grade management, and fee processing.
            </p>
            <div style={{ display: "flex", gap: "0.4rem", flexWrap: "wrap" }}>
              {["React", "Java Servlets", "JSP"].map(t => (
                <span key={t} style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11.5, color: "#8a7e6e", background: "#f0ebe4", borderRadius: 2, padding: "2px 8px" }}>{t}</span>
              ))}
            </div>
          </div>
        </div>
      </FadeIn>

      {/* Certifications */}
      <FadeIn delay={0.15}>
        <div style={{ marginTop: "3rem" }}>
          <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: "#b0a090", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: "1.5rem" }}>Certifications</div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "1rem" }}>
            {["Winter School Certificate — Advanced ML (2025)", "Research Presentation — IICTDS-2025, NMIMS Chandigarh", "Research Presentation — ICSDCT-2025, VIPS Delhi", "Summer Internship — Advanced Java with MERN"].map((cert, i) => (
              <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: "0.75rem", padding: "1rem 1.25rem", background: "#fff", border: "1px solid #ede5da", borderRadius: 4 }}>
                <span style={{ color: O, fontSize: 14, marginTop: 1, flexShrink: 0 }}>✦</span>
                <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: "#7a6e5e", lineHeight: 1.5 }}>{cert}</span>
              </div>
            ))}
          </div>
        </div>
      </FadeIn>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" style={{ padding: "8rem clamp(1.5rem, 6vw, 6rem)", background: "#1a1208" }}>
      <FadeIn>
        <div style={{ maxWidth: 680 }}>
          <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: O, letterSpacing: "0.18em", textTransform: "uppercase", fontWeight: 500, marginBottom: "1.5rem" }}>06 / Contact</div>
          <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(2.5rem, 8vw, 5.5rem)", fontWeight: 600, color: "#fff", margin: "0 0 1.75rem", lineHeight: 1.0, letterSpacing: "-0.01em" }}>
            Let's build<br /><em style={{ color: O, fontStyle: "italic" }}>something great.</em>
          </h2>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "1rem", color: "#8a7e70", lineHeight: 1.85, marginBottom: "3rem", maxWidth: 460 }}>
            Open to internships, research collaborations, and interesting projects. Reach out anytime.
          </p>
          <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
            <a href="mailto:kanveermadan@gmail.com" style={{
              padding: "0.9rem 2.25rem", background: O, color: "#fff",
              fontFamily: "'DM Sans', sans-serif", fontSize: 13, fontWeight: 500,
              letterSpacing: "0.08em", textTransform: "uppercase", textDecoration: "none",
              borderRadius: 1, transition: "opacity 0.2s",
            }}
              onMouseEnter={e => e.target.style.opacity = "0.85"}
              onMouseLeave={e => e.target.style.opacity = "1"}
            >Send Email</a>
            <a href="https://linkedin.com/in/kanveer-madan" target="_blank" rel="noreferrer" style={{
              padding: "0.9rem 2.25rem", background: "transparent",
              border: "1px solid rgba(255,255,255,0.12)", color: "rgba(255,255,255,0.5)",
              fontFamily: "'DM Sans', sans-serif", fontSize: 13,
              letterSpacing: "0.08em", textTransform: "uppercase", textDecoration: "none",
              borderRadius: 1, transition: "all 0.2s",
            }}
              onMouseEnter={e => { e.target.style.borderColor = O; e.target.style.color = O; }}
              onMouseLeave={e => { e.target.style.borderColor = "rgba(255,255,255,0.12)"; e.target.style.color = "rgba(255,255,255,0.5)"; }}
            >LinkedIn ↗</a>
          </div>
        </div>
      </FadeIn>
    </section>
  );
}

export default function Portfolio() {
  const [activeNav, setActiveNav] = useState("About");
  useEffect(() => {
    const sections = NAV_LINKS.map(l => document.getElementById(l.toLowerCase()));
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) setActiveNav(e.target.id.charAt(0).toUpperCase() + e.target.id.slice(1)); });
    }, { threshold: 0.3 });
    sections.forEach(s => s && obs.observe(s));
    return () => obs.disconnect();
  }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,600&family=DM+Sans:wght@300;400;500&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        body { background: #FDFAF6; color: #1a1208; }
        @keyframes fadeUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        ::-webkit-scrollbar { width: 3px; }
        ::-webkit-scrollbar-track { background: #f5f0eb; }
        ::-webkit-scrollbar-thumb { background: #d8c8b4; border-radius: 2px; }
        @media (max-width: 700px) {
          nav > div:last-child { display: none; }
          .proj-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
      <div>
        <Navbar active={activeNav} />
        <Hero />
        <Skills />
        <Projects />
        <Research />
        <Experience />
        <Contact />
        <footer style={{ textAlign: "center", padding: "1.5rem", background: "#1a1208", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
          <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: "rgba(255,255,255,0.2)", letterSpacing: "0.1em" }}>
            © 2026 KANVEER MADAN
          </span>
        </footer>
      </div>
    </>
  );
}