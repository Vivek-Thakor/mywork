import { useRef, useEffect, useState, Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import Experience from "./Experience";
import "./index.css";

/* ─── Custom Cursor ─── */
function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    let x = 0, y = 0;
    let rx = 0, ry = 0;

    const move = (e) => {
      x = e.clientX;
      y = e.clientY;
    };

    const animate = () => {
      rx += (x - rx) * 0.18;
      ry += (y - ry) * 0.18;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${x - 5}px, ${y - 5}px)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${rx - 18}px, ${ry - 18}px)`;
      }
      requestAnimationFrame(animate);
    };

    window.addEventListener("mousemove", move);
    animate();
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <>
      <div className="cursor" ref={dotRef} />
      <div className="cursor-ring" ref={ringRef} />
    </>
  );
}

/* ─── Scroll-reveal hook ─── */
function useReveal() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold: 0.18 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return [ref, visible];
}

/* ─── Hero Section ─── */
function HeroSection() {
  return (
    <section id="hero" style={{ position: "relative" }}>
      <div className="text-col">
        <p className="hero-eyebrow">Portfolio 2025</p>

        <h1 className="hero-name">
          Vivek<br />
          <span className="gradient-text">Thakor</span>
        </h1>

        <p className="hero-headline">
          Full-Stack Engineer &amp; Creative Developer.<br />
          I build systems that scale and interfaces that sing.
        </p>

        <div className="hero-cta-row">
          <a href="#engineering" className="btn-primary">View Work</a>
          <a href="#contact" className="btn-outline">Get in Touch</a>
        </div>
      </div>

      <div className="scroll-hint">
        <div className="scroll-line" />
        Scroll to explore
      </div>
    </section>
  );
}

/* ─── Engineering Section ─── */
function EngineeringSection() {
  const [ref, visible] = useReveal();

  return (
    <section
      id="engineering"
      ref={ref}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(40px)",
        transition: "opacity 0.8s ease, transform 0.8s ease",
      }}
    >
      <div className="text-col">
        <p className="section-label">Engineering</p>
        <h2 className="section-title">Things I've<br />Shipped</h2>
        <div className="h-divider" />
        <p className="section-body">
          From real-time signal processing to full-stack financial tools,
          I turn complex problems into elegant, performant products.
        </p>

        {/* WaveMaster */}
        <div className="glass-card">
          <span className="card-tag tag-cyan">Signal Processing</span>
          <h3 className="card-title">WaveMaster</h3>
          <p className="card-desc">
            A real-time signal generator and waveform analyser. Supports sine,
            square, sawtooth &amp; custom waves with live FFT visualisation and
            configurable output channels.
          </p>
          <div className="card-chips">
            {["C++", "WebAssembly", "Web Audio API", "React", "Canvas API"].map((t) => (
              <span key={t} className="chip">{t}</span>
            ))}
          </div>
        </div>

        {/* FinTrack */}
        <div className="glass-card">
          <span className="card-tag tag-purple">MERN Stack</span>
          <h3 className="card-title">FinTrack</h3>
          <p className="card-desc">
            A full-stack financial management app. Tracks expenses, income, and
            investments with live portfolio analytics, budget alerts, and
            exportable PDF reports.
          </p>
          <div className="card-chips">
            {["MongoDB", "Express", "React", "Node.js", "Chart.js", "JWT"].map((t) => (
              <span key={t} className="chip">{t}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── Contact Section ─── */
function ContactSection() {
  const [ref, visible] = useReveal();

  return (
    <section
      id="contact"
      ref={ref}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(40px)",
        transition: "opacity 0.9s ease, transform 0.9s ease",
      }}
    >
      <div className="text-col">
        <p className="section-label">Contact</p>
        <h2 className="section-title">Let's Create<br />Something</h2>
        <div className="h-divider" />
        <p className="section-body">
          Open to full-time roles, freelance projects, and creative collabs.
          Drop a line — I reply fast.
        </p>

        <a className="contact-email" href="mailto:thakorvivek512@gmail.com">
          thakorvivek512@gmail.com
        </a>

        <div className="socials">
          <a
            className="social-link"
            href="https://github.com/vivek-thakor"
            target="_blank"
            rel="noreferrer"
          >
            <GithubIcon /> GitHub
          </a>
          <a
            className="social-link"
            href="https://linkedin.com"
            target="_blank"
            rel="noreferrer"
          >
            <LinkedinIcon /> LinkedIn
          </a>
          <a
            className="social-link"
            href="https://twitter.com"
            target="_blank"
            rel="noreferrer"
          >
            <TwitterIcon /> Twitter
          </a>
        </div>

        <a className="build-btn" href="mailto:thakorvivek512@gmail.com">
          <span>Let's Build →</span>
        </a>

        <div className="status">
          <span className="status-dot" />
          Available for new projects
        </div>
      </div>
    </section>
  );
}

/* ─── Inline SVG Icons ─── */
const GithubIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
  </svg>
);

const LinkedinIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
);

const TwitterIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.737-8.835L1.254 2.25H8.08l4.259 5.63zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
  </svg>
);

/* ─── Loading fallback ─── */
function Loader() {
  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "#030303",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 100,
        fontFamily: "Space Grotesk, sans-serif",
        color: "#00d4ff",
        fontSize: "0.75rem",
        letterSpacing: "0.2em",
        textTransform: "uppercase",
      }}
    >
      <div style={{ textAlign: "center" }}>
        <div
          style={{
            width: 40,
            height: 40,
            border: "1px solid rgba(0,212,255,0.3)",
            borderTop: "1px solid #00d4ff",
            borderRadius: "50%",
            margin: "0 auto 16px",
            animation: "spin 1s linear infinite",
          }}
        />
        Initialising
      </div>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}

/* ─── App ─── */
export default function App() {
  return (
    <div className="portfolio-wrapper">
      <CustomCursor />

      {/* Fixed 3D Canvas */}
      <div className="canvas-container">
        <Canvas
          shadows
          camera={{ position: [0, 0, 6], fov: 45 }}
          gl={{ antialias: true, alpha: false }}
          dpr={[1, 2]}
        >
          <Suspense fallback={null}>
            <Experience />
          </Suspense>
        </Canvas>
      </div>

      {/* Scrollable HTML content */}
      <div className="content-layer">
        <HeroSection />
        <EngineeringSection />
        <ContactSection />
      </div>

      {/* Google Fonts */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&family=Inter:wght@300;400;500;600&display=swap');
      `}</style>
    </div>
  );
}
