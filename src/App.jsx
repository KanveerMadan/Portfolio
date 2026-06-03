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
    desc: "Full-stack AI system to analyze human gait from video using MediaPipe and OpenCV, generating clinical-style reports with AI-driven exercise prescriptions via a RAG pipeline.",
    stack: ["React", "FastAPI", "Python", "MediaPipe", "OpenCV", "Groq", "PostgreSQL", "JWT"],
    live: "#",
    github: "#",
    accent: "#00e5a0",
    icon: "🦿",
  },
  {
    title: "GreenPrint",
    year: "2026",
    desc: "Web app that scores users' digital carbon footprint (0–100 BDCI) based on internet habits, calibrated to India's power grid which is 1.67× more carbon-intensive than the global average.",
    stack: ["React", "Tailwind CSS", "FastAPI", "Scikit-learn", "XGBoost", "Gemini 2.0 Flash"],
    live: "#",
    github: "#",
    accent: "#4ade80",
    icon: "🌱",
  },
  {
    title: "ResQBot",
    year: "2025",
    desc: "Production-ready earthquake monitoring system using an ensemble ML model to classify USGS seismic events in real-time, delivering tiered alerts and natural language QA over WhatsApp.",
    stack: ["Python", "FastAPI", "Docker", "PostgreSQL", "Scikit-learn", "REST APIs"],
    live: "#",
    github: "#",
    accent: "#f97316",
    icon: "🌍",
  },
];

const RESEARCH = [
  {
    title: "AI-Driven Earthquake Prediction and Alert System: A Hybrid Approach Using Seismic Data and Metadata",
    venue: "ICSDCT-2025, VIPS Delhi",
    type: "Published & Presented",
    color: "#f97316",
  },
  {
    title: "Adversarially Robust Phishing Email Detection via Deep Learning Architectures",
    venue: "IICTDS-2025, NMIMS Chandigarh",
    type: "Presented",
    color: "#00e5a0",
  },
];

function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, inView];
}

function FadeIn({ children, delay = 0, y = 24 }) {
  const [ref, inView] = useInView();
  return (
    <div ref={ref} style={{
      opacity: inView ? 1 : 0,
      transform: inView ? "translateY(0)" : `translateY(${y}px)`,
      transition: `opacity 0.65s ease ${delay}s, transform 0.65s ease ${delay}s`,
    }}>
      {children}
    </div>
  );
}

function Navbar({ active, onNav }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);
  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
      padding: "0 2rem",
      background: scrolled ? "rgba(8,8,12,0.92)" : "transparent",
      backdropFilter: scrolled ? "blur(16px)" : "none",
      borderBottom: scrolled ? "1px solid rgba(255,255,255,0.06)" : "none",
      transition: "all 0.3s ease",
      display: "flex", alignItems: "center", justifyContent: "space-between", height: 64,
    }}>
      <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 15, color: "#00e5a0", letterSpacing: "0.08em" }}>
        KM<span style={{ color: "rgba(255,255,255,0.3)" }}>.dev</span>
      </span>
      <div style={{ display: "flex", gap: "2rem" }} className="nav-links">
        {NAV_LINKS.map(l => (
          <a key={l} href={`#${l.toLowerCase()}`} onClick={() => onNav(l)}
            style={{
              fontFamily: "'Space Mono', monospace", fontSize: 12, letterSpacing: "0.08em",
              color: active === l ? "#00e5a0" : "rgba(255,255,255,0.5)",
              textDecoration: "none", transition: "color 0.2s",
              textTransform: "uppercase",
            }}
            onMouseEnter={e => e.target.style.color = "#fff"}
            onMouseLeave={e => e.target.style.color = active === l ? "#00e5a0" : "rgba(255,255,255,0.5)"}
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
    }, 45);
    return () => clearInterval(t);
  }, []);

  return (
    <section id="about" style={{
      minHeight: "100vh", display: "flex", flexDirection: "column",
      justifyContent: "center", padding: "0 clamp(1.5rem, 8vw, 8rem)",
      position: "relative", overflow: "hidden",
    }}>
      {/* Grid bg */}
      <div style={{
        position: "absolute", inset: 0,
        backgroundImage: "linear-gradient(rgba(0,229,160,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(0,229,160,0.04) 1px, transparent 1px)",
        backgroundSize: "60px 60px",
        maskImage: "radial-gradient(ellipse 80% 80% at 50% 50%, black 30%, transparent 100%)",
      }} />
      {/* Glow */}
      <div style={{
        position: "absolute", top: "20%", left: "60%",
        width: 500, height: 500, borderRadius: "50%",
        background: "radial-gradient(circle, rgba(0,229,160,0.08) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />

      <div style={{ position: "relative", zIndex: 1, maxWidth: 900 }}>
        <div style={{
          fontFamily: "'Space Mono', monospace", fontSize: 13, color: "#00e5a0",
          letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: "1.5rem",
          opacity: 0, animation: "fadeUp 0.6s ease 0.2s forwards",
        }}>
          Hello, World — I'm
        </div>
        <h1 style={{
          fontSize: "clamp(3rem, 10vw, 7rem)", fontFamily: "'Syne', sans-serif",
          fontWeight: 800, lineHeight: 1.0, margin: "0 0 1.5rem",
          color: "#fff",
          opacity: 0, animation: "fadeUp 0.6s ease 0.4s forwards",
        }}>
          Kanveer<br />
          <span style={{ color: "#00e5a0" }}>Madan</span>
        </h1>
        <div style={{
          fontSize: "clamp(1rem, 2.5vw, 1.35rem)", color: "rgba(255,255,255,0.55)",
          fontFamily: "'Space Mono', monospace", marginBottom: "2.5rem", minHeight: "2rem",
          opacity: 0, animation: "fadeUp 0.6s ease 0.6s forwards",
        }}>
          {typed}<span style={{ animation: "blink 1s infinite", color: "#00e5a0" }}>|</span>
        </div>
        <p style={{
          fontSize: "clamp(0.95rem, 1.5vw, 1.1rem)", color: "rgba(255,255,255,0.45)",
          maxWidth: 560, lineHeight: 1.8, marginBottom: "3rem",
          fontFamily: "'DM Sans', sans-serif",
          opacity: 0, animation: "fadeUp 0.6s ease 0.8s forwards",
        }}>
          Third-year B.Tech student in AI & Machine Learning at VIPS, Delhi.
          Building end-to-end systems across AI, full-stack, and research domains.
          CGPA: <span style={{ color: "#fff" }}>8.73/10</span>
        </p>
        <div style={{
          display: "flex", gap: "1rem", flexWrap: "wrap",
          opacity: 0, animation: "fadeUp 0.6s ease 1s forwards",
        }}>
          <a href="#projects" style={{
            padding: "0.8rem 2rem", background: "#00e5a0", color: "#08080c",
            fontFamily: "'Space Mono', monospace", fontSize: 13, fontWeight: 700,
            letterSpacing: "0.1em", textTransform: "uppercase", textDecoration: "none",
            borderRadius: 2, transition: "transform 0.2s, box-shadow 0.2s",
          }}
            onMouseEnter={e => { e.target.style.transform = "translateY(-2px)"; e.target.style.boxShadow = "0 8px 24px rgba(0,229,160,0.3)"; }}
            onMouseLeave={e => { e.target.style.transform = "translateY(0)"; e.target.style.boxShadow = "none"; }}
          >View Projects</a>
          <a href="mailto:kanveermadan@gmail.com" style={{
            padding: "0.8rem 2rem", background: "transparent",
            border: "1px solid rgba(255,255,255,0.2)", color: "rgba(255,255,255,0.7)",
            fontFamily: "'Space Mono', monospace", fontSize: 13,
            letterSpacing: "0.1em", textTransform: "uppercase", textDecoration: "none",
            borderRadius: 2, transition: "all 0.2s",
          }}
            onMouseEnter={e => { e.target.style.borderColor = "#00e5a0"; e.target.style.color = "#00e5a0"; }}
            onMouseLeave={e => { e.target.style.borderColor = "rgba(255,255,255,0.2)"; e.target.style.color = "rgba(255,255,255,0.7)"; }}
          >Get In Touch</a>
        </div>
        {/* Social row */}
        <div style={{
          display: "flex", gap: "1.5rem", marginTop: "3rem", alignItems: "center",
          opacity: 0, animation: "fadeUp 0.6s ease 1.2s forwards",
        }}>
          <a href="https://linkedin.com/in/kanveer-madan" target="_blank" rel="noreferrer"
            style={{ color: "rgba(255,255,255,0.3)", textDecoration: "none", fontSize: 13, fontFamily: "'Space Mono', monospace", transition: "color 0.2s" }}
            onMouseEnter={e => e.target.style.color = "#00e5a0"}
            onMouseLeave={e => e.target.style.color = "rgba(255,255,255,0.3)"}
          >LinkedIn ↗</a>
          <span style={{ color: "rgba(255,255,255,0.1)" }}>|</span>
          <span style={{ color: "rgba(255,255,255,0.3)", fontSize: 13, fontFamily: "'Space Mono', monospace" }}>Delhi, India</span>
          <span style={{ color: "rgba(255,255,255,0.1)" }}>|</span>
          <span style={{ color: "rgba(255,255,255,0.3)", fontSize: 13, fontFamily: "'Space Mono', monospace" }}>+91 8882798258</span>
        </div>
      </div>

      {/* Scroll hint */}
      <div style={{
        position: "absolute", bottom: "2rem", left: "50%", transform: "translateX(-50%)",
        display: "flex", flexDirection: "column", alignItems: "center", gap: 8,
        opacity: 0, animation: "fadeUp 0.6s ease 1.5s forwards",
      }}>
        <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, color: "rgba(255,255,255,0.2)", letterSpacing: "0.15em" }}>SCROLL</span>
        <div style={{ width: 1, height: 48, background: "linear-gradient(to bottom, rgba(0,229,160,0.5), transparent)", animation: "scrollLine 1.5s ease infinite" }} />
      </div>
    </section>
  );
}

function Skills() {
  const [ref, inView] = useInView();
  return (
    <section id="skills" style={{ padding: "8rem clamp(1.5rem, 8vw, 8rem)" }}>
      <FadeIn>
        <div style={{ display: "flex", alignItems: "center", gap: "1.5rem", marginBottom: "4rem" }}>
          <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 12, color: "#00e5a0", letterSpacing: "0.2em" }}>02 /</span>
          <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: "clamp(2rem, 5vw, 3.5rem)", fontWeight: 800, color: "#fff", margin: 0 }}>Skills</h2>
          <div style={{ flex: 1, height: 1, background: "rgba(255,255,255,0.08)" }} />
        </div>
      </FadeIn>
      <div ref={ref} style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "1.5rem" }}>
        {Object.entries(SKILLS).map(([cat, items], i) => (
          <div key={cat} style={{
            background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)",
            borderRadius: 8, padding: "1.5rem",
            opacity: inView ? 1 : 0,
            transform: inView ? "translateY(0)" : "translateY(24px)",
            transition: `opacity 0.5s ease ${i * 0.07}s, transform 0.5s ease ${i * 0.07}s`,
          }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(0,229,160,0.25)"; e.currentTarget.style.background = "rgba(0,229,160,0.04)"; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.07)"; e.currentTarget.style.background = "rgba(255,255,255,0.03)"; }}
          >
            <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, color: "#00e5a0", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: "1rem" }}>{cat}</div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
              {items.map(s => (
                <span key={s} style={{
                  fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: "rgba(255,255,255,0.65)",
                  background: "rgba(255,255,255,0.06)", borderRadius: 3, padding: "3px 10px",
                }}>{s}</span>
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
    <section id="projects" style={{ padding: "8rem clamp(1.5rem, 8vw, 8rem)" }}>
      <FadeIn>
        <div style={{ display: "flex", alignItems: "center", gap: "1.5rem", marginBottom: "4rem" }}>
          <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 12, color: "#00e5a0", letterSpacing: "0.2em" }}>03 /</span>
          <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: "clamp(2rem, 5vw, 3.5rem)", fontWeight: 800, color: "#fff", margin: 0 }}>Projects</h2>
          <div style={{ flex: 1, height: 1, background: "rgba(255,255,255,0.08)" }} />
        </div>
      </FadeIn>
      <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
        {PROJECTS.map((p, i) => (
          <FadeIn key={p.title} delay={i * 0.1}>
            <div style={{
              display: "grid", gridTemplateColumns: "1fr 2fr",
              gap: "3rem", padding: "2.5rem",
              background: "rgba(255,255,255,0.02)",
              border: `1px solid rgba(255,255,255,0.07)`,
              borderRadius: 8, position: "relative", overflow: "hidden",
              transition: "all 0.3s ease",
            }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = `${p.accent}40`; e.currentTarget.style.background = `${p.accent}08`; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.07)"; e.currentTarget.style.background = "rgba(255,255,255,0.02)"; }}
            >
              {/* Left */}
              <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                <div>
                  <div style={{ fontSize: 40, marginBottom: "1rem" }}>{p.icon}</div>
                  <h3 style={{ fontFamily: "'Syne', sans-serif", fontSize: "1.8rem", fontWeight: 800, color: "#fff", margin: "0 0 0.5rem" }}>{p.title}</h3>
                  <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, color: p.accent, letterSpacing: "0.15em" }}>{p.year}</span>
                </div>
                <div style={{ display: "flex", gap: "1rem", marginTop: "2rem" }}>
                  <a href={p.live} style={{ fontFamily: "'Space Mono', monospace", fontSize: 12, color: p.accent, textDecoration: "none", letterSpacing: "0.1em" }}>LIVE ↗</a>
                  <a href={p.github} style={{ fontFamily: "'Space Mono', monospace", fontSize: 12, color: "rgba(255,255,255,0.35)", textDecoration: "none", letterSpacing: "0.1em", transition: "color 0.2s" }}
                    onMouseEnter={e => e.target.style.color = "#fff"}
                    onMouseLeave={e => e.target.style.color = "rgba(255,255,255,0.35)"}
                  >GITHUB ↗</a>
                </div>
              </div>
              {/* Right */}
              <div style={{ display: "flex", flexDirection: "column", justifyContent: "center" }}>
                <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "1rem", color: "rgba(255,255,255,0.5)", lineHeight: 1.8, marginBottom: "1.5rem" }}>{p.desc}</p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
                  {p.stack.map(s => (
                    <span key={s} style={{
                      fontFamily: "'Space Mono', monospace", fontSize: 11,
                      color: "rgba(255,255,255,0.4)", background: "rgba(255,255,255,0.05)",
                      border: "1px solid rgba(255,255,255,0.08)", borderRadius: 2, padding: "3px 10px",
                      letterSpacing: "0.05em",
                    }}>{s}</span>
                  ))}
                </div>
              </div>
              {/* Index */}
              <div style={{
                position: "absolute", right: "2rem", top: "2rem",
                fontFamily: "'Syne', sans-serif", fontSize: "5rem", fontWeight: 800,
                color: "rgba(255,255,255,0.03)", lineHeight: 1, userSelect: "none",
              }}>0{i + 1}</div>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}

function Research() {
  return (
    <section id="research" style={{ padding: "8rem clamp(1.5rem, 8vw, 8rem)" }}>
      <FadeIn>
        <div style={{ display: "flex", alignItems: "center", gap: "1.5rem", marginBottom: "4rem" }}>
          <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 12, color: "#00e5a0", letterSpacing: "0.2em" }}>04 /</span>
          <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: "clamp(2rem, 5vw, 3.5rem)", fontWeight: 800, color: "#fff", margin: 0 }}>Research</h2>
          <div style={{ flex: 1, height: 1, background: "rgba(255,255,255,0.08)" }} />
        </div>
      </FadeIn>
      <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
        {RESEARCH.map((r, i) => (
          <FadeIn key={i} delay={i * 0.15}>
            <div style={{
              padding: "2rem 2.5rem",
              background: "rgba(255,255,255,0.02)",
              border: "1px solid rgba(255,255,255,0.07)",
              borderLeft: `3px solid ${r.color}`,
              borderRadius: "0 8px 8px 0",
              transition: "all 0.3s ease",
            }}
              onMouseEnter={e => { e.currentTarget.style.background = `${r.color}08`; }}
              onMouseLeave={e => { e.currentTarget.style.background = "rgba(255,255,255,0.02)"; }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "2rem", flexWrap: "wrap" }}>
                <div style={{ flex: 1 }}>
                  <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, color: r.color, letterSpacing: "0.15em", textTransform: "uppercase", display: "block", marginBottom: "0.75rem" }}>{r.type}</span>
                  <h3 style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "1rem", fontWeight: 600, color: "#fff", margin: "0 0 0.75rem", lineHeight: 1.6 }}>{r.title}</h3>
                  <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, color: "rgba(255,255,255,0.35)" }}>{r.venue}</span>
                </div>
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" style={{ padding: "8rem clamp(1.5rem, 8vw, 8rem)" }}>
      <FadeIn>
        <div style={{ display: "flex", alignItems: "center", gap: "1.5rem", marginBottom: "4rem" }}>
          <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 12, color: "#00e5a0", letterSpacing: "0.2em" }}>05 /</span>
          <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: "clamp(2rem, 5vw, 3.5rem)", fontWeight: 800, color: "#fff", margin: 0 }}>Experience</h2>
          <div style={{ flex: 1, height: 1, background: "rgba(255,255,255,0.08)" }} />
        </div>
      </FadeIn>
      <FadeIn delay={0.1}>
        <div style={{
          padding: "2.5rem",
          background: "rgba(255,255,255,0.02)",
          border: "1px solid rgba(255,255,255,0.07)",
          borderRadius: 8,
        }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "1rem", marginBottom: "1.5rem" }}>
            <div>
              <h3 style={{ fontFamily: "'Syne', sans-serif", fontSize: "1.4rem", fontWeight: 800, color: "#fff", margin: "0 0 0.4rem" }}>Java & MERN Development Intern</h3>
              <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 13, color: "#00e5a0" }}>CodeSquadz Education Pvt. Ltd</span>
            </div>
            <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 12, color: "rgba(255,255,255,0.3)", padding: "0.4rem 1rem", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 2 }}>June 2025 – July 2025</span>
          </div>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "1rem", color: "rgba(255,255,255,0.5)", lineHeight: 1.8, margin: "0 0 1.5rem" }}>
            Built <strong style={{ color: "rgba(255,255,255,0.8)" }}>EduCrypt</strong> — a full-stack Student Management System featuring modules for student records, attendance tracking, grade management, and fee processing.
          </p>
          <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
            {["React", "Java Servlets", "JSP"].map(t => (
              <span key={t} style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, color: "rgba(255,255,255,0.4)", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 2, padding: "3px 10px" }}>{t}</span>
            ))}
          </div>
        </div>
      </FadeIn>

      {/* Certifications */}
      <FadeIn delay={0.2}>
        <div style={{ marginTop: "3rem" }}>
          <h3 style={{ fontFamily: "'Space Mono', monospace", fontSize: 12, color: "rgba(255,255,255,0.3)", letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: "1.5rem" }}>Certifications</h3>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "1rem" }}>
            {["Winter School Certificate – Advanced ML (2025)", "Research Presentation Certificate – IICTDS-2025", "Research Presentation Certificate – ICSDCT-2025", "Summer Internship – Advanced Java with MERN"].map((cert, i) => (
              <div key={i} style={{
                padding: "1rem 1.25rem",
                background: "rgba(255,255,255,0.02)",
                border: "1px solid rgba(255,255,255,0.07)",
                borderRadius: 6,
                display: "flex", alignItems: "flex-start", gap: "0.75rem",
              }}>
                <span style={{ color: "#00e5a0", fontSize: 16, marginTop: 2 }}>✦</span>
                <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: "rgba(255,255,255,0.5)", lineHeight: 1.5 }}>{cert}</span>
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
    <section id="contact" style={{ padding: "8rem clamp(1.5rem, 8vw, 8rem)", textAlign: "center" }}>
      <FadeIn>
        <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 12, color: "#00e5a0", letterSpacing: "0.2em", marginBottom: "1.5rem" }}>06 / CONTACT</div>
        <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: "clamp(2.5rem, 8vw, 5rem)", fontWeight: 800, color: "#fff", margin: "0 0 1.5rem", lineHeight: 1.1 }}>
          Let's Build<br />
          <span style={{ color: "#00e5a0" }}>Something.</span>
        </h2>
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "1.1rem", color: "rgba(255,255,255,0.4)", marginBottom: "3rem", maxWidth: 480, margin: "0 auto 3rem" }}>
          Open to internships, collaborations, and interesting projects. Let's connect.
        </p>
        <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
          <a href="mailto:kanveermadan@gmail.com" style={{
            padding: "1rem 2.5rem", background: "#00e5a0", color: "#08080c",
            fontFamily: "'Space Mono', monospace", fontSize: 13, fontWeight: 700,
            letterSpacing: "0.1em", textTransform: "uppercase", textDecoration: "none",
            borderRadius: 2, transition: "transform 0.2s, box-shadow 0.2s",
          }}
            onMouseEnter={e => { e.target.style.transform = "translateY(-2px)"; e.target.style.boxShadow = "0 8px 32px rgba(0,229,160,0.3)"; }}
            onMouseLeave={e => { e.target.style.transform = "translateY(0)"; e.target.style.boxShadow = "none"; }}
          >Send Email ↗</a>
          <a href="https://linkedin.com/in/kanveer-madan" target="_blank" rel="noreferrer" style={{
            padding: "1rem 2.5rem", background: "transparent",
            border: "1px solid rgba(255,255,255,0.15)", color: "rgba(255,255,255,0.6)",
            fontFamily: "'Space Mono', monospace", fontSize: 13,
            letterSpacing: "0.1em", textTransform: "uppercase", textDecoration: "none",
            borderRadius: 2, transition: "all 0.2s",
          }}
            onMouseEnter={e => { e.target.style.borderColor = "#00e5a0"; e.target.style.color = "#00e5a0"; }}
            onMouseLeave={e => { e.target.style.borderColor = "rgba(255,255,255,0.15)"; e.target.style.color = "rgba(255,255,255,0.6)"; }}
          >LinkedIn ↗</a>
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
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;700;800&family=Space+Mono:wght@400;700&family=DM+Sans:wght@300;400;500;600&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        body { background: #08080c; color: #fff; }
        @keyframes fadeUp { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes blink { 0%, 100% { opacity: 1; } 50% { opacity: 0; } }
        @keyframes scrollLine { 0% { transform: scaleY(0); transform-origin: top; } 50% { transform: scaleY(1); transform-origin: top; } 51% { transform: scaleY(1); transform-origin: bottom; } 100% { transform: scaleY(0); transform-origin: bottom; } }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: #08080c; }
        ::-webkit-scrollbar-thumb { background: rgba(0,229,160,0.3); border-radius: 2px; }
        @media (max-width: 768px) {
          .nav-links { display: none; }
          section[id="projects"] > div > div > div { grid-template-columns: 1fr !important; }
        }
      `}</style>
      <div style={{ background: "#08080c", minHeight: "100vh" }}>
        <Navbar active={activeNav} onNav={setActiveNav} />
        <Hero />
        {/* Section separator */}
        <div style={{ height: 1, background: "linear-gradient(to right, transparent, rgba(0,229,160,0.15), transparent)", margin: "0 clamp(1.5rem, 8vw, 8rem)" }} />
        <Skills />
        <div style={{ height: 1, background: "linear-gradient(to right, transparent, rgba(255,255,255,0.05), transparent)", margin: "0 clamp(1.5rem, 8vw, 8rem)" }} />
        <Projects />
        <div style={{ height: 1, background: "linear-gradient(to right, transparent, rgba(255,255,255,0.05), transparent)", margin: "0 clamp(1.5rem, 8vw, 8rem)" }} />
        <Research />
        <div style={{ height: 1, background: "linear-gradient(to right, transparent, rgba(255,255,255,0.05), transparent)", margin: "0 clamp(1.5rem, 8vw, 8rem)" }} />
        <Experience />
        <div style={{ height: 1, background: "linear-gradient(to right, transparent, rgba(0,229,160,0.15), transparent)", margin: "0 clamp(1.5rem, 8vw, 8rem)" }} />
        <Contact />
        <footer style={{ textAlign: "center", padding: "2rem", borderTop: "1px solid rgba(255,255,255,0.05)" }}>
          <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, color: "rgba(255,255,255,0.2)", letterSpacing: "0.1em" }}>
            © 2026 KANVEER MADAN — BUILT WITH REACT
          </span>
        </footer>
      </div>
    </>
  );
}