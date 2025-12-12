// src/components/About.jsx
import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

const INTRO_LINES = [
  "I design and build production-ready web applications.",
  "I focus on performance, accessibility and developer experience.",
];

const ABOUT_PARAGRAPH =
  "I’m a Full-Stack developer who loves turning ideas into scalable products. I work across the stack — building modern UIs, creating robust APIs, and designing data models that scale.";

const FRONTEND = [
  { name: "HTML", pct: 95 },
  { name: "CSS", pct: 92 },
  { name: "JavaScript", pct: 90 },
  { name: "Tailwind CSS", pct: 88 },
  { name: "React.js", pct: 90 },
  { name: "Next.js", pct: 85 },
];

const BACKEND = [
  { name: "Node.js", pct: 88 },
  { name: "Express.js", pct: 85 },
  { name: "MongoDB", pct: 80 },
];

/* -----------------------
   Typewriter hook that types a block of lines once when `play` toggles true.
   When `resetKey` changes (used to replay), it restarts.
   ----------------------- */
function useTypewriterLines(lines, play, typingSpeed = 36) {
  const [lineIndex, setLineIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [display, setDisplay] = useState("");
  const [done, setDone] = useState(false);

  // Whenever play becomes true, start typing from scratch
  useEffect(() => {
    if (!play) return;

    setLineIndex(0);
    setCharIndex(0);
    setDisplay("");
    setDone(false);
  }, [play]);

  // typing effect
  useEffect(() => {
    if (!play) return;
    if (done) return;

    const currentLine = lines[lineIndex] || "";
    if (charIndex <= currentLine.length) {
      const t = setTimeout(() => {
        setDisplay(currentLine.slice(0, charIndex));
        setCharIndex((c) => c + 1);
      }, typingSpeed);
      return () => clearTimeout(t);
    }

    // line complete: pause a bit, then move to next line or finish
    const pause = setTimeout(() => {
      if (lineIndex < lines.length - 1) {
        setLineIndex((i) => i + 1);
        setCharIndex(0);
      } else {
        setDone(true); // finished typing all lines
      }
    }, 700);
    return () => clearTimeout(pause);
  }, [charIndex, lineIndex, lines, play, done, typingSpeed]);

  return { display, done, fullLines: lines };
}

/* -----------------------
   Small helper: animated skill bar using Framer Motion
   Accepts pct (0-100) and animates width when in view
   ----------------------- */
function SkillBar({ name, pct, delay = 0 }) {
  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm text-text-primary">{name}</span>
        <span className="text-xs text-text-muted">{pct}%</span>
      </div>

      <div className="w-full h-2 bg-white/4 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${pct}%` }}
          transition={{ duration: 1.1, delay }}
          viewport={{ once: true, amount: 0.6 }}
          className="h-full rounded-full bg-gradient-to-r from-brand to-brand-dark"
        />
      </div>
    </div>
  );
}

/* -----------------------
   Main Component
   ----------------------- */
export default function About() {
  const sectionRef = useRef(null);

  // visible toggles when section is in viewport
  const [visible, setVisible] = useState(false);
  const [playTypingKey, setPlayTypingKey] = useState(0); // toggles to reset typing on re-entry

  // use our typewriter hook - it types once for each `play` true sequence
  const { display: typedLine, done } = useTypewriterLines(INTRO_LINES, visible, 36);

  // IntersectionObserver: when section enters viewport -> set visible true,
  // when leaves -> set visible false and reset typing key (so re-entry will replay)
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // enter: trigger play
            setVisible(true);
          } else {
            // leave: stop and reset so next enter replays the typing
            setVisible(false);
            // bump the key to force any internal reset if needed
            setPlayTypingKey((k) => k + 1);
          }
        });
      },
      { threshold: 0.35 }
    );

    obs.observe(el);
    return () => obs.unobserve(el);
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="min-h-screen py-20 px-6 md:px-10 lg:px-16 flex items-center"
    >
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        {/* LEFT: Typewriter intro + paragraph */}
        <div className="space-y-6">
          {/* small preheading */}
          <div className="text-sm font-medium text-brand/90">About</div>

          {/* Animated Title (typewriter style) */}
          <div>
            <h2 className="text-4xl md:text-5xl font-extrabold text-text-primary leading-tight">
              {/* show the typed line; show cursor while typing */}
              <span>{typedLine}</span>
              {!done && visible && <span className="ml-1 inline-block text-brand">▉</span>}
            </h2>

            {/* If the typed line finished, show the rest of lines (support multi-line) */}
            {done && (
              <p className="mt-4 text-text-muted max-w-2xl text-lg">{ABOUT_PARAGRAPH}</p>
            )}

            {/* If not finished, show a muted placeholder */}
            {!done && (
              <p className="mt-4 text-text-muted max-w-2xl text-lg opacity-80">
                {ABOUT_PARAGRAPH}
              </p>
            )}
          </div>

          {/* small CTA or summary */}
          <div className="mt-4">
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="inline-block px-4 py-2 bg-brand text-dark rounded-md font-semibold shadow hover:-translate-y-0.5 transition"
            >
              See my work
            </a>
          </div>
        </div>

        {/* RIGHT: Creative skills panel */}
        <div className="space-y-6">
          {/* Glass card with intro */}
          <div className="rounded-2xl p-6 bg-[rgba(255,255,255,0.02)] border border-white/6 shadow-lg">
            <h3 className="text-text-primary font-semibold text-lg mb-1">Tech Stack</h3>
            <p className="text-text-muted text-sm mb-4">Tools & languages I work with</p>

            {/* Visual skill zones */}
            <div className="grid grid-cols-1 gap-4">
              {/* Frontend zone */}
              <div className="rounded-xl p-4 bg-[rgba(255,255,255,0.01)] border border-white/6">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <div className="text-text-primary font-semibold">Frontend</div>
                    <div className="text-text-muted text-xs -mt-0.5">HTML • CSS • JS • React</div>
                  </div>
                  <div className="text-xs text-text-muted">Strength</div>
                </div>

                <div className="space-y-3 mt-2">
                  {FRONTEND.map((s, i) => (
                    <div key={s.name}>
                      <SkillBarItem name={s.name} pct={s.pct} delay={i * 0.08} />
                    </div>
                  ))}
                </div>
              </div>

              {/* Backend zone */}
              <div className="rounded-xl p-4 bg-[rgba(255,255,255,0.01)] border border-white/6">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <div className="text-text-primary font-semibold">Backend</div>
                    <div className="text-text-muted text-xs -mt-0.5">Server & database</div>
                  </div>
                  <div className="text-xs text-text-muted">Strength</div>
                </div>

                <div className="space-y-3 mt-2">
                  {BACKEND.map((s, i) => (
                    <div key={s.name}>
                      <SkillBarItem name={s.name} pct={s.pct} delay={i * 0.08} />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* bottom small notes */}
            <div className="mt-4 text-xs text-text-muted">
              I focus on building maintainable code, clear APIs, and performant UIs.
            </div>
          </div>

          {/* Extra creative cards: quick facts or metrics */}
          <div className="grid grid-cols-2 gap-4">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="rounded-xl p-4 bg-[rgba(255,255,255,0.02)] border border-white/6"
            >
              <div className="text-text-primary font-semibold text-2xl">5+</div>
              <div className="text-text-muted text-sm">Projects shipped</div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.06 }}
              viewport={{ once: true }}
              className="rounded-xl p-4 bg-[rgba(255,255,255,0.02)] border border-white/6"
            >
              <div className="text-text-primary font-semibold text-2xl">2</div>
              <div className="text-text-muted text-sm">Years experience</div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* -----------------------------------
   Small extracted skill bar component
   ----------------------------------- */
function SkillBarItem({ name, pct = 70, delay = 0 }) {
  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <div className="text-sm text-text-primary">{name}</div>
        <div className="text-xs text-text-muted">{pct}%</div>
      </div>

      <div className="w-full h-2 bg-white/4 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${pct}%` }}
          transition={{ duration: 1.1, delay }}
          viewport={{ once: true, amount: 0.6 }}
          className="h-full rounded-full bg-gradient-to-r from-brand to-brand-dark"
        />
      </div>
    </div>
  );
}
