// src/App.jsx
import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaReact, FaLaravel, FaHtml5, FaCss3Alt, FaJs, FaGithub, FaLinkedin
} from "react-icons/fa";
import { SiTailwindcss, SiVite, SiFramer, SiFigma, SiFiverr } from "react-icons/si";

/* -------------------- Helpers: animations & utils -------------------- */
const reveal = {
  hidden: { opacity: 0, y: 28, filter: "blur(6px)" },
  visible: (i = 0) => ({
    opacity: 1, y: 0, filter: "blur(0)",
    transition: { delay: i * 0.07, duration: 0.55, ease: "easeOut" },
  }),
};

const useTypewriter = (phrases, speed = 45, pause = 1200) => {
  const [idx, setIdx] = useState(0);
  const [text, setText] = useState("");
  const [phase, setPhase] = useState("typing");
  useEffect(() => {
    let t;
    if (phase === "typing") {
      if (text.length < phrases[idx].length) {
        t = setTimeout(() => setText(phrases[idx].slice(0, text.length + 1)), speed);
      } else {
        t = setTimeout(() => setPhase("pausing"), pause);
      }
    } else if (phase === "pausing") {
      t = setTimeout(() => setPhase("deleting"), 400);
    } else if (phase === "deleting") {
      if (text.length > 0) {
        t = setTimeout(() => setText(phrases[idx].slice(0, text.length - 1)), speed / 1.8);
      } else {
        setIdx((idx + 1) % phrases.length);
        setPhase("typing");
      }
    }
    return () => clearTimeout(t);
  }, [text, phase, idx, phrases, speed, pause]);
  return text;
};

/* -------------------- Neon Cursor -------------------- */
const NeonCursor = () => {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  useEffect(() => {
    const handler = (e) => setPos({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", handler);
    return () => window.removeEventListener("mousemove", handler);
  }, []);
  return (
    <>
      {/* halo */}
      <div
        className="pointer-events-none fixed z-[100] h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
        style={{
          left: pos.x, top: pos.y,
          background:
            "radial-gradient(closest-side, rgba(56,189,248,.45), rgba(168,85,247,.35), rgba(0,0,0,0))",
        }}
      />
      {/* point */}
      <div
        className="pointer-events-none fixed z-[101] h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full shadow-[0_0_12px_rgba(34,211,238,0.8)]"
        style={{ left: pos.x, top: pos.y, background: "#22d3ee" }}
      />
    </>
  );
};

/* -------------------- Section Title -------------------- */
const SectionTitle = ({ children, subtitle }) => (
  <div className="mx-auto mb-12 max-w-3xl text-center">
    <motion.h2
      className="text-3xl md:text-4xl font-extrabold tracking-tight text-white drop-shadow-[0_0_25px_rgba(168,85,247,.35)]"
      variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }}
    >
      {children}
    </motion.h2>
    {subtitle && (
      <motion.p
        className="mt-3 text-sm md:text-base text-violet-200/80"
        variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={1}
      >
        {subtitle}
      </motion.p>
    )}
    <svg className="mx-auto mt-5" width="180" height="10" viewBox="0 0 180 10">
      <defs>
        <linearGradient id="g" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0%" stopColor="#22d3ee" />
          <stop offset="50%" stopColor="#a855f7" />
          <stop offset="100%" stopColor="#ec4899" />
        </linearGradient>
        <filter id="glow">
          <feGaussianBlur stdDeviation="3.5" result="b" />
          <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
      </defs>
      <rect x="0" y="4" width="180" height="2" fill="url(#g)" filter="url(#glow)" />
    </svg>
  </div>
);

/* -------------------- HERO: neon + parallax + grid -------------------- */
const Hero = () => {
  const titlePhrases = useMemo(
    () => [
      "Landing pages qui convertissent.",
      "Intégrations pixel-perfect.",
      "Animations fluides & subtiles.",
      "Déploiements propres.",
      'Dévellopement fullstack',
    ],
    []
  );
  const typed = useTypewriter(titlePhrases);
  const layer1 = useRef(null);
  const layer2 = useRef(null);

  useEffect(() => {
    const onMove = (e) => {
      const { innerWidth: w, innerHeight: h } = window;
      const x = (e.clientX / w - 0.5) * 10;
      const y = (e.clientY / h - 0.5) * 10;
      if (layer1.current) layer1.current.style.transform = `translate(${x}px, ${y}px)`;
      if (layer2.current) layer2.current.style.transform = `translate(${x * -1.2}px, ${y * -1.2}px)`;
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <section
      className="relative min-h-[92vh] w-full overflow-hidden text-white cursor-none"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1600&q=80')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <NeonCursor />

      {/* overlay gradient + vignette */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-violet-900/40 to-black/90" />

      {/* grid animée */}
      <div className="pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,white,transparent_70%)]">
        <svg className="h-full w-full opacity-20" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="url(#stroke)" strokeWidth="0.5" />
            </pattern>
            <linearGradient id="stroke" x1="0" x2="1" y1="0" y2="0">
              <stop offset="0%" stopColor="#22d3ee" />
              <stop offset="50%" stopColor="#a855f7" />
              <stop offset="100%" stopColor="#ec4899" />
            </linearGradient>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)">
            <animate attributeName="x" from="0" to="40" dur="6s" repeatCount="indefinite" />
          </rect>
        </svg>
      </div>

      {/* parallax blobs */}
      <div ref={layer1} className="absolute -top-24 -left-24 h-72 w-72 rounded-full bg-fuchsia-500/30 blur-3xl will-change-transform" />
      <div ref={layer2} className="absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-cyan-400/30 blur-3xl will-change-transform" />

      {/* content */}
      <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center px-6 pt-28 pb-24 text-center">
        <motion.span
          className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1 text-xs tracking-wide text-cyan-200 backdrop-blur"
          initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .2 }}
        >
          <span className="h-2 w-2 rounded-full bg-cyan-400 animate-pulse" /> portfolio • web dev
        </motion.span>

        <motion.h1
          className="text-4xl md:text-6xl font-black leading-[1.05] drop-shadow-[0_0_40px_rgba(56,189,248,.35)]"
          variants={reveal} initial="hidden" animate="visible"
        >
          Sites statiques <span className="text-cyan-300">ultra rapides</span>, design{" "}
          <span className="text-fuchsia-300">néon</span>, UX <span className="text-violet-300">chirurgicale</span>.
        </motion.h1>

        <motion.p
          className="mt-5 max-w-2xl text-sm md:text-base text-violet-100/80"
          variants={reveal} initial="hidden" animate="visible" custom={1}
        >
          {typed}<span className="ml-1 inline-block h-5 w-[2px] translate-y-[2px] animate-pulse bg-cyan-300" />
        </motion.p>

        <motion.div className="mt-8 flex flex-wrap justify-center gap-3"
          variants={reveal} initial="hidden" animate="visible" custom={2}
        >
          <a
            href="#portfolio"
            className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-500 to-fuchsia-500 px-6 py-3 text-sm font-bold text-white shadow-[0_0_25px_rgba(168,85,247,.35)] transition hover:scale-[1.03]"
          >
            Voir les projets
            <svg width="16" height="16" viewBox="0 0 24 24" className="transition group-hover:translate-x-0.5">
              <path fill="currentColor" d="M13 5l7 7l-7 7v-4H4v-6h9V5z"/>
            </svg>
          </a>
          <a
            href="https://www.fiverr.com/"
            target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/30 px-6 py-3 text-sm font-semibold text-white/90 backdrop-blur hover:bg-white/10"
          >
            <SiFiverr /> Commander
          </a>
        </motion.div>

        {/* badges */}
        <div className="mt-10 flex flex-wrap justify-center gap-2 text-[11px] text-white/70">
          {["React", "Vite", "Tailwind v4", "HTML&CSS", "Backend", "Bases de données"].map((b, i) => (
            <span key={i} className="rounded-full border border-white/10 bg-white/5 px-3 py-1">{b}</span>
          ))}
        </div>
      </div>
    </section>
  );
};

/* -------------------- ABOUT -------------------- */
const About = () => {
  const skills = [
    { icon: <FaReact />, label: "React" },
    { icon: <SiTailwindcss />, label: "Tailwind" },
    { icon: <SiVite />, label: "Vite" },
    { icon: <FaJs />, label: "JavaScript" },
    { icon: <FaHtml5 />, label: "HTML" },
    { icon: <FaCss3Alt />, label: "CSS" },
    { icon: <FaLaravel />, label: "Laravel" },
    { icon: <SiFramer />, label: "Framer Motion" },
    { icon: <SiFigma />, label: "Figma" },
  ];

  const cards = [
    {
      title: "Landing pages qui convertissent",
      text: "Sections claires, CTA visibles, micro-interactions utiles, hiérarchie de l’info chirurgicale.",
    },
    {
      title: "Intégration pixel-perfect",
      text: "Responsive robuste, typographies propres, systèmes de grilles, accessibilité et sémantique.",
    },
    {
      title: "Performance & déploiement",
      text: "Build léger, bonnes pratiques Lighthouse, déploiement GitHub Pages clean.",
    },
  ];

  return (
    <section className="relative bg-[#0b0b12] py-20">
      {/* motif circulaire SVG */}
      <div className="pointer-events-none absolute inset-0 opacity-20 [mask-image:linear-gradient(to_bottom,transparent,black_15%,black_85%,transparent)]">
        <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="d" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#22d3ee" />
              <stop offset="100%" stopColor="#a855f7" />
            </linearGradient>
          </defs>
          <g fill="none" stroke="url(#d)" strokeWidth="0.35">
            {Array.from({ length: 14 }).map((_, i) => (
              <circle key={i} cx={(i + 1) * 120} cy="280" r={(i + 2) * 22} />
            ))}
          </g>
        </svg>
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-6">
        <SectionTitle subtitle="Stack front moderne, intégrations propres, animations pertinentes, accessibilité et performance au cœur.">
          Ce que je fais
        </SectionTitle>

        <div className="grid gap-6 md:grid-cols-3">
          {cards.map((card, i) => (
            <motion.div
              key={i}
              className="group relative rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-sm"
              variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={i}
            >
              <div
                className="absolute inset-0 -z-10 rounded-2xl opacity-0 blur-xl transition group-hover:opacity-100"
                style={{ background: "conic-gradient(from 0deg, #22d3ee, #a855f7, #ec4899, #22d3ee)" }}
              />
              <h3 className="mb-2 text-lg font-bold text-white">{card.title}</h3>
              <p className="text-sm text-white/70">{card.text}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3"
          variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={3}
        >
          {skills.map((s, i) => (
            <div key={i} className="flex items-center gap-3 rounded-xl border border-white/10 bg-black/30 p-3">
              <span className="text-xl text-cyan-300 drop-shadow-[0_0_18px_rgba(34,211,238,.55)]">{s.icon}</span>
              <span className="text-sm text-white/90">{s.label}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

/* -------------------- PORTFOLIO: gallery + tilt 3D + lightbox -------------------- */
const Portfolio = () => {
  const projects = [
    { img: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1400&q=80", link: "#" },
    { img: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1400&q=80", link: "#" },
    { img: "https://images.unsplash.com/photo-1556761175-4b46a572b786?auto=format&fit=crop&w=1400&q=80", link: "#" },
    { img: "https://images.unsplash.com/photo-1581276879432-15a67d1f3e6b?auto=format&fit=crop&w=1400&q=80", link: "#" },
    { img: "https://images.unsplash.com/photo-1492724441997-5dc865305da7?auto=format&fit=crop&w=1400&q=80", link: "#" },
    { img: "https://images.unsplash.com/photo-1509395176047-4a66953fd231?auto=format&fit=crop&w=1400&q=80", link: "#" },
  ];
  const [lightbox, setLightbox] = useState(null);

  const Card = ({ src, i }) => {
    const ref = useRef(null);
    const onMove = (e) => {
      const el = ref.current;
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      const rx = (py - 0.5) * 10;  // rotateX
      const ry = (0.5 - px) * 12;  // rotateY
      el.style.transform = `perspective(800px) rotateX(${rx}deg) rotateY(${ry}deg) scale(1.02)`;
    };
    const onLeave = () => {
      const el = ref.current;
      el.style.transform = "perspective(800px) rotateX(0deg) rotateY(0deg) scale(1)";
    };
    return (
      <motion.button
        ref={ref}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        onClick={() => setLightbox(src)}
        className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 text-left"
        variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={i}
      >
        <img
          src={src}
          alt={`Projet ${i + 1}`}
          className="h-56 w-full object-cover transition duration-500 will-change-transform group-hover:scale-110"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-transparent opacity-0 transition group-hover:opacity-100" />
        <div className="absolute bottom-3 left-3 flex items-center gap-2 rounded-full bg-black/50 px-3 py-1 text-[11px] text-white/90 backdrop-blur">
          <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" /> demo
        </div>
      </motion.button>
    );
  };

  return (
    <section id="portfolio" className="relative bg-[#0a0a10] py-20">
      {/* mesh gradient */}
      <div className="pointer-events-none absolute inset-0 opacity-30">
        <div className="absolute -top-24 left-10 h-80 w-80 rounded-full bg-fuchsia-600/40 blur-3xl" />
        <div className="absolute bottom-0 right-10 h-96 w-96 rounded-full bg-cyan-500/30 blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-6">
        <SectionTitle subtitle="Galerie d’images de landing pages statiques. Survol = tilt 3D + zoom. Clic = aperçu fullscreen.">
          Portfolio
        </SectionTitle>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p, i) => <Card key={i} src={p.img} i={i} />)}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
          >
            <motion.img
              src={lightbox}
              alt="aperçu"
              className="max-h-[85vh] w-auto max-w-[95vw] rounded-xl shadow-2xl"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

/* -------------------- CONTACT -------------------- */
const Contact = () => (
  <section id="contact" className="relative overflow-hidden bg-gradient-to-br from-[#0b0b12] to-[#111122] py-20">
    <div className="absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,white,transparent_65%)]">
      <svg className="h-full w-full opacity-15" xmlns="http://www.w3.org/2000/svg">
        <pattern id="diag" width="24" height="24" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="24" stroke="#a855f7" strokeWidth=".6" />
        </pattern>
        <rect width="100%" height="100%" fill="url(#diag)" />
      </svg>
    </div>

    <div className="relative mx-auto max-w-3xl px-6 text-center text-white">
      <SectionTitle subtitle="Un brief net, un délai clair, un livrable propre.">On lance ?</SectionTitle>

      <motion.div variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }}>
        <a
          href="https://www.fiverr.com/"
          target="_blank" rel="noopener noreferrer"
          className="group inline-flex items-center gap-3 rounded-2xl border border-cyan-400/40 bg-black/40 px-7 py-4 text-sm font-bold text-white shadow-[0_0_30px_rgba(34,211,238,.35)] transition hover:scale-[1.02] hover:bg-black/30"
        >
          <SiFiverr className="text-emerald-400 drop-shadow-[0_0_12px_rgba(16,185,129,.8)]" />
          Commander via Fiverr
          <span className="relative ml-1 inline-block">
            <span className="absolute -inset-1 rounded-full bg-cyan-400/20 blur-sm"></span>
            <svg width="16" height="16" viewBox="0 0 24 24" className="relative">
              <path fill="currentColor" d="M13 5l7 7l-7 7v-4H4v-6h9V5z"/>
            </svg>
          </span>
        </a>

        <div className="mt-6 flex justify-center gap-4 text-white/70">
          <a href="https://github.com/" target="_blank" rel="noopener noreferrer"
             className="rounded-full border border-white/10 bg-white/5 p-3 hover:text-white">
            <FaGithub />
          </a>
          <a href="https://www.linkedin.com/" target="_blank" rel="noopener noreferrer"
             className="rounded-full border border-white/10 bg-white/5 p-3 hover:text-white">
            <FaLinkedin />
          </a>
        </div>
      </motion.div>
    </div>
  </section>
);

/* -------------------- FOOTER -------------------- */
const Footer = () => (
  <footer className="border-t border-white/10 bg-black/60 py-6 text-center text-xs text-white/50">
    © {new Date().getFullYear()} — Portfolio statique. Tous droits réservés.
  </footer>
);

/* -------------------- APP -------------------- */
export default function App() {
  return (
    <div className="min-h-screen scroll-smooth bg-black text-white">
      <Hero />
      <About />
      <Portfolio />
      <Contact />
      <Footer />
    </div>
  );
}
