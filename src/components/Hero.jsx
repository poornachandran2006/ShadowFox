import React, { useEffect, useState } from "react";

/* -----------------------------
   CONTENT CONFIG
   ----------------------------- */
const NAME = "Poornachandran";
const TITLE = "Full-Stack Developer";

const SUBHEAD = `
I am Poornachandran Computer and Communication Engineering student at Amrita Vishwa Vidyapeetham, with a strong passion for building modern, responsive, and user-focused web applications. Beyond coding, I’m driven by curiosity and problem-solving. 

I’m currently expanding my skills through hands-on projects, internships, and continuous learning — preparing myself to build impactful, real-world products as a software engineer.
`;

const TYPEWRITER_PHRASES = [
  "Building UI with React & Next.js",
  "Developing scalable APIs with Node & Express",
  "Designing efficient MongoDB schemas",
  "Creating clean, maintainable codebases",
  "Turning ideas into real-world applications",
];

/* -----------------------------
   TYPEWRITER HOOK
   ----------------------------- */
function useTypewriter(phrases, speed = 40, pause = 1500) {
  const [i, setI] = useState(0);
  const [sub, setSub] = useState(0);
  const [blink, setBlink] = useState(true);
  const [reverse, setReverse] = useState(false);

  useEffect(() => {
    const int = setInterval(() => setBlink((b) => !b), 500);
    return () => clearInterval(int);
  }, []);

  useEffect(() => {
    if (reverse) return;
    if (sub < phrases[i].length) {
      const timeout = setTimeout(() => setSub((s) => s + 1), speed);
      return () => clearTimeout(timeout);
    }
    const pauseTimeout = setTimeout(() => setReverse(true), pause);
    return () => clearTimeout(pauseTimeout);
  }, [sub, i, reverse, phrases, speed, pause]);

  useEffect(() => {
    if (!reverse) return;
    if (sub > 0) {
      const timeout = setTimeout(() => setSub((s) => s - 1), speed / 2);
      return () => clearTimeout(timeout);
    }
    setReverse(false);
    setI((v) => (v + 1) % phrases.length);
  }, [reverse, sub, phrases.length, speed]);

  return { text: phrases[i].slice(0, sub), cursor: blink };
}

/* -----------------------------
   ANIMATED CODE BACKGROUND
   ----------------------------- */
function AnimatedCodeBackground() {
  const codeLines = [
    "const fullStack = { frontend: 'React', backend: 'Node.js' }",
    "app.get('/api/data', async (req, res) => {",
    "  const data = await Database.find()",
    "  return res.json({ success: true, data })",
    "})",
    "function buildAmazingThings() {",
    "  return creativity + passion + code",
    "}",
    "import { useState, useEffect } from 'react'",
    "const [state, setState] = useState(initialValue)",
    "MongoDB.connect(process.env.DATABASE_URL)",
    "export default NextJSComponent",
  ];

  return (
    <div className="absolute inset-0 overflow-hidden opacity-20 pointer-events-none">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-gray-900/50 to-gray-900" />
      {codeLines.map((line, i) => (
        <div
          key={i}
          className="absolute text-cyan-400/40 font-mono text-xs md:text-sm whitespace-nowrap animate-slide-left"
          style={{
            top: `${i * 8}%`,
            left: "100%",
            animationDelay: `${i * 0.5}s`,
            animationDuration: `${15 + i * 2}s`,
          }}
        >
          {line}
        </div>
      ))}
    </div>
  );
}

/* -----------------------------
   FLOATING TECH ICONS
   ----------------------------- */
function FloatingIcons() {
  const icons = [
    { label: "React", color: "from-cyan-400 to-blue-500", delay: 0 },
    { label: "Next", color: "from-white to-gray-400", delay: 0.5 },
    { label: "Node", color: "from-green-400 to-emerald-600", delay: 1 },
    { label: "MongoDB", color: "from-green-500 to-green-700", delay: 1.5 },
    { label: "API", color: "from-purple-400 to-pink-600", delay: 2 },
    { label: "JS", color: "from-yellow-300 to-yellow-600", delay: 2.5 },
  ];

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {icons.map((icon, i) => (
        <div
          key={i}
          className="absolute animate-float"
          style={{
            top: `${15 + i * 12}%`,
            left: `${10 + ((i * 15) % 80)}%`,
            animationDelay: `${icon.delay}s`,
            animationDuration: `${4 + i}s`,
          }}
        >
          <div
            className={`w-16 h-16 md:w-20 md:h-20 rounded-2xl bg-gradient-to-br ${icon.color} opacity-30 flex items-center justify-center text-white font-bold text-sm md:text-base shadow-2xl backdrop-blur-sm border border-white/20`}
          >
            {icon.label}
          </div>
        </div>
      ))}
    </div>
  );
}

/* -----------------------------
   GEOMETRIC SHAPES
   ----------------------------- */
function GeometricShapes() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <div className="absolute top-1/4 left-1/4 w-64 h-64 border-4 border-cyan-500/20 rounded-full animate-spin-slow" />
      <div className="absolute top-1/3 left-1/3 w-48 h-48 border-4 border-purple-500/20 rounded-full animate-spin-reverse" />

      <div className="absolute top-1/2 left-1/4 w-4 h-4 bg-cyan-400 rounded-full animate-pulse-glow" />
      <div
        className="absolute top-1/3 left-2/3 w-3 h-3 bg-purple-400 rounded-full animate-pulse-glow"
        style={{ animationDelay: "0.5s" }}
      />
      <div
        className="absolute top-2/3 left-1/2 w-5 h-5 bg-pink-400 rounded-full animate-pulse-glow"
        style={{ animationDelay: "1s" }}
      />

      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-gradient-to-br from-cyan-500/30 to-transparent rounded-full blur-3xl animate-pulse-slow" />
      <div
        className="absolute bottom-1/4 left-1/3 w-80 h-80 bg-gradient-to-br from-purple-500/30 to-transparent rounded-full blur-3xl animate-pulse-slow"
        style={{ animationDelay: "1s" }}
      />
    </div>
  );
}

/* -----------------------------
   HERO COMPONENT
   ----------------------------- */
export default function Hero() {
  const { text, cursor } = useTypewriter(TYPEWRITER_PHRASES);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center px-6 md:px-10 lg:px-20 py-24 overflow-hidden bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900"
    >
      <AnimatedCodeBackground />
      <GeometricShapes />

      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.02)_1px,transparent_1px)] bg-[size:50px_50px] pointer-events-none" />

      <div
        className={`relative w-full max-w-7xl flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-16 z-10 transition-all duration-1000 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        {/* LEFT VISUALS */}
        <div
          className={`w-full lg:w-1/2 flex justify-center lg:justify-start relative transition-all duration-1200 delay-200 ${
            isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"
          }`}
        >
          <div className="relative w-full max-w-[550px] aspect-square">
            <FloatingIcons />

            <div className="absolute inset-0 flex items-center justify-center">
              <div className="relative">
                <div className="absolute inset-0 w-80 h-80 border-4 border-cyan-500/30 rounded-full animate-spin-slow" />
                <div className="absolute inset-8 w-64 h-64 border-4 border-purple-500/30 rounded-full animate-spin-reverse" />

                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-48 h-48 bg-gradient-to-br from-cyan-400/40 via-purple-500/40 to-pink-500/40 rounded-full blur-2xl animate-pulse-slow" />
                </div>

                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-32 h-32 bg-gradient-to-br from-cyan-500 to-purple-600 rounded-2xl flex items-center justify-center text-white font-bold text-4xl shadow-2xl border border-white/20 backdrop-blur-sm animate-float">
                    &lt;/&gt;
                  </div>
                </div>

                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80">
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-4 h-4 bg-cyan-400 rounded-full animate-orbit" />
                  <div
                    className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-4 bg-purple-400 rounded-full animate-orbit"
                    style={{ animationDelay: "1s" }}
                  />
                  <div
                    className="absolute top-1/2 left-0 -translate-y-1/2 w-4 h-4 bg-pink-400 rounded-full animate-orbit"
                    style={{ animationDelay: "2s" }}
                  />
                  <div
                    className="absolute top-1/2 right-0 -translate-y-1/2 w-4 h-4 bg-yellow-400 rounded-full animate-orbit"
                    style={{ animationDelay: "3s" }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT CONTENT */}
        <div className="w-full lg:w-1/2 flex flex-col space-y-6">
          {/* Intro */}
          <div
            className={`transition-all duration-800 delay-300 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"
            }`}
          >
            <p className="text-sm md:text-base font-medium bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent inline-flex items-center gap-2">
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              Hi, I'm {NAME} — {TITLE}
            </p>
          </div>

          {/* HEADLINE */}
          <div
            className={`transition-all duration-800 delay-400 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
            }`}
          >
            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold text-white leading-tight">
              I build{" "}
              <span className="relative inline-block">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
                  modern
                </span>
                <span
                  className={`absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r from-cyan-400 to-blue-500 rounded transition-transform duration-600 delay-1000 origin-left ${
                    isVisible ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </span>{" "}
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500">
                & scalable Web
              </span>
              <br />{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500">
                applications
              </span>
              .
            </h1>
          </div>

          {/* SUBHEAD + TYPEWRITER */}
          <div
            className={`transition-all duration-800 delay-600 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
            }`}
          >
            <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6 shadow-2xl hover:bg-white/10 transition-all duration-300">
              <p className="text-base md:text-lg text-gray-300 leading-relaxed mb-3">
                {SUBHEAD}
              </p>

              <div className="flex items-start gap-3 mt-4 p-3 bg-gray-800/50 rounded-lg border border-cyan-500/20">
                <div className="flex flex-col gap-1">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-red-500 rounded-full" />
                    <div className="w-3 h-3 bg-yellow-500 rounded-full" />
                    <div className="w-3 h-3 bg-green-500 rounded-full" />
                  </div>
                </div>

                <div className="flex-1">
                  <span className="text-cyan-400 font-mono text-sm md:text-base font-semibold">
                    {text}
                    {cursor && (
                      <span className="ml-1 text-cyan-300 animate-pulse">
                        ▉
                      </span>
                    )}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* CTA BUTTON — CENTERED / RESUME REMOVED */}
          <div
            className={`flex justify-center transition-all duration-800 delay-800 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
            }`}
          >
            <button
              onClick={() =>
                document
                  .getElementById("projects")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className="group relative px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold rounded-xl overflow-hidden shadow-lg shadow-cyan-500/50 hover:shadow-2xl hover:shadow-cyan-500/70 transition-all duration-300 hover:-translate-y-1 hover:scale-105"
            >
              <span className="relative z-10 flex items-center gap-2">
                View Projects
                <svg
                  className="w-5 h-5 group-hover:translate-x-1 transition-transform"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 7l5 5m0 0l-5 5m5-5H6"
                  />
                </svg>
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </button>
          </div>

          <br />
        </div>
      </div>

      <style jsx>{`
        @keyframes slide-left {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-200%);
          }
        }
        @keyframes float {
          0%,
          100% {
            transform: translateY(0) rotate(0deg);
          }
          50% {
            transform: translateY(-20px) rotate(5deg);
          }
        }
        @keyframes spin-slow {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
        @keyframes spin-reverse {
          from {
            transform: rotate(360deg);
          }
          to {
            transform: rotate(0deg);
          }
        }
        @keyframes pulse-glow {
          0%,
          100% {
            opacity: 0.4;
            transform: scale(1);
          }
          50% {
            opacity: 1;
            transform: scale(1.5);
          }
        }
        @keyframes pulse-slow {
          0%,
          100% {
            opacity: 0.3;
            transform: scale(1);
          }
          50% {
            opacity: 0.5;
            transform: scale(1.1);
          }
        }
        @keyframes orbit {
          from {
            transform: rotate(0deg) translateX(160px) rotate(0deg);
          }
          to {
            transform: rotate(360deg) translateX(160px) rotate(-360deg);
          }
        }
        @keyframes scroll-down {
          0% {
            transform: translateY(0);
            opacity: 0;
          }
          50% {
            opacity: 1;
          }
          100% {
            transform: translateY(20px);
            opacity: 0;
          }
        }
        .animate-slide-left {
          animation: slide-left linear infinite;
        }
        .animate-float {
          animation: float ease-in-out infinite;
        }
        .animate-spin-slow {
          animation: spin-slow 20s linear infinite;
        }
        .animate-spin-reverse {
          animation: spin-reverse 15s linear infinite;
        }
        .animate-pulse-glow {
          animation: pulse-glow 2s ease-in-out infinite;
        }
        .animate-pulse-slow {
          animation: pulse-slow 4s ease-in-out infinite;
        }
        .animate-orbit {
          animation: orbit 8s linear infinite;
        }
        .animate-scroll-down {
          animation: scroll-down 2s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
}
