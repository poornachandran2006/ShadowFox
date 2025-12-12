import React, { useEffect, useState } from "react";

// NAVIGATION LINKS
const LINKS = [
  { id: "home", label: "Home" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");

  // Blur on scroll
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Scroll spy
  useEffect(() => {
    const sections = document.querySelectorAll("section[id]");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { threshold: 0.35 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => sections.forEach((sec) => observer.unobserve(sec));
  }, []);

  // Handle click scroll
  const handleClick = (id) => {
    setActive(id);
    setOpen(false);
    document
      .getElementById(id)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  /* ----------------------------------------------------
     FIX: Close mobile menu when switching to desktop
     ---------------------------------------------------- */
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);
  /* ---------------------------------------------------- */

  return (
    <>
      <header className="fixed w-full z-50 backdrop-blur-xl bg-gray-900/80 border-b border-white/10 shadow-2xl transition-all duration-500">
        <nav className="max-w-7xl mx-auto px-6 sm:px-10">
          <div className="h-20 flex items-center justify-between">
            {/* Brand */}
            <div
              className="flex items-center gap-3 cursor-pointer group"
              onClick={() => handleClick("home")}
            >
              <div className="relative w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center shadow-lg group-hover:shadow-cyan-500/50 transition-all duration-300 group-hover:scale-110 group-hover:rotate-6">
                <span className="text-white font-bold text-xl">P</span>

                <div className="absolute inset-0 rounded-xl border-2 border-cyan-400 opacity-0 group-hover:opacity-100 group-hover:scale-110 transition-all duration-300" />
              </div>

              <div className="hidden sm:block">
                <div className="text-white font-bold text-lg leading-tight group-hover:text-cyan-400 transition-colors duration-300">
                  Poornachandran
                </div>
                <div className="text-gray-400 text-xs -mt-0.5 group-hover:text-gray-300 transition-colors duration-300">
                  Full-Stack Developer
                </div>
              </div>
            </div>

            {/* Desktop Links */}
            <div className="hidden md:flex items-center gap-2">
              <div className="flex items-center gap-1 backdrop-blur-xl bg-white/5 border border-white/10 rounded-full px-2 py-2">
                {LINKS.map((l) => (
                  <button
                    key={l.id}
                    onClick={() => handleClick(l.id)}
                    className={`relative px-6 py-2 text-sm font-medium rounded-full transition-all duration-300 ${
                      active === l.id
                        ? "text-white"
                        : "text-gray-400 hover:text-white"
                    }`}
                  >
                    {l.label}

                    {active === l.id && (
                      <div
                        className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full -z-10 transition-all duration-300"
                        style={{ animation: "slideIn 0.3s ease-out" }}
                      />
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Mobile burger */}
            <button
              onClick={() => setOpen(true)}
              className="md:hidden relative w-10 h-10 rounded-lg backdrop-blur-xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 hover:border-white/20 transition-all duration-300 group"
            >
              <div className="w-5 h-4 flex flex-col justify-between">
                <span className="w-full h-0.5 bg-white rounded-full transition-all duration-300 group-hover:bg-cyan-400" />
                <span className="w-full h-0.5 bg-white rounded-full transition-all duration-300 group-hover:bg-cyan-400" />
                <span className="w-full h-0.5 bg-white rounded-full transition-all duration-300 group-hover:bg-cyan-400" />
              </div>
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Menu */}
      {open && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-40 transition-opacity duration-300"
            style={{ animation: "fadeIn 0.3s ease-out" }}
            onClick={() => setOpen(false)}
          />

          {/* Sidebar */}
          <aside
            className="fixed right-0 top-0 z-50 h-full w-80 backdrop-blur-xl bg-gray-900/95 border-l border-white/10 shadow-2xl"
            style={{ animation: "slideInRight 0.3s ease-out" }}
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-white/10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center shadow-lg">
                  <span className="text-white font-bold">P</span>
                </div>
                <span className="text-white font-semibold">Menu</span>
              </div>

              <button
                onClick={() => setOpen(false)}
                className="w-10 h-10 rounded-lg backdrop-blur-xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 hover:border-white/20 transition-all duration-300 group"
              >
                <svg
                  className="w-5 h-5 text-white group-hover:text-cyan-400 transition-colors duration-300"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>

            {/* Navigation */}
            <div className="p-6">
              <ul className="flex flex-col gap-2">
                {LINKS.map((l, index) => (
                  <li
                    key={l.id}
                    style={{
                      animation: `slideInRight 0.3s ease-out ${
                        index * 0.1
                      }s backwards`,
                    }}
                  >
                    <button
                      onClick={() => handleClick(l.id)}
                      className={`group w-full text-left px-5 py-4 rounded-xl transition-all duration-300 relative overflow-hidden ${
                        active === l.id
                          ? "bg-gradient-to-r from-cyan-500/20 to-blue-600/20 border border-cyan-500/50 text-white shadow-lg shadow-cyan-500/20"
                          : "backdrop-blur-xl bg-white/5 border border-white/10 text-gray-400 hover:bg-white/10 hover:border-white/20 hover:text-white"
                      }`}
                    >
                      <span className="relative z-10 flex items-center justify-between">
                        <span className="font-medium">{l.label}</span>
                        <svg
                          className={`w-5 h-5 transition-transform duration-300 ${
                            active === l.id
                              ? "text-cyan-400"
                              : "text-gray-500 group-hover:text-white group-hover:translate-x-1"
                          }`}
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M9 5l7 7-7 7"
                          />
                        </svg>
                      </span>

                      {active === l.id && (
                        <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-blue-600/10 -z-10" />
                      )}
                    </button>
                  </li>
                ))}
              </ul>

              {/* Social */}
              <div className="mt-8 pt-8 border-t border-white/10">
                <p className="text-gray-400 text-sm mb-4">Connect with me</p>
                <div className="flex gap-3">
                  <a
                    href="https://github.com/poornachandran2006"
                    target="_blank"
                    className="group flex-1 backdrop-blur-xl bg-white/5 border border-white/10 rounded-xl p-4 hover:bg-white/10 hover:border-white/20 transition-all duration-300 hover:scale-105"
                  >
                    <svg
                      className="w-6 h-6 text-gray-400 group-hover:text-white mx-auto"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M12 2C6.48 2 2 6.58 2 12.26c0 4.52 2.87 8.35 6.84 9.71.5.1.68-.22.68-.48v-1.7c-2.78.63-3.37-1.37-3.37-1.37-.46-1.2-1.12-1.52-1.12-1.52-.91-.65.07-.64.07-.64 1 .07 1.53 1.06 1.53 1.06.9 1.58 2.36 1.12 2.94.86.09-.67.35-1.12.63-1.38-2.22-.26-4.56-1.15-4.56-5.13 0-1.13.39-2.05 1.03-2.77-.1-.26-.45-1.31.1-2.72 0 0 .84-.28 2.75 1.06A9.38 9.38 0 0 1 12 6.8c.85 0 1.72.12 2.52.35 1.9-1.34 2.74-1.06 2.74-1.06.56 1.41.21 2.46.1 2.72.64.72 1.03 1.64 1.03 2.77 0 4-2.34 4.86-4.57 5.12.36.32.68.95.68 1.93v2.85c0 .27.18.59.69.48A10.04 10.04 0 0 0 22 12.26C22 6.58 17.52 2 12 2Z"
                      />
                    </svg>
                  </a>

                  <a
                    href="https://www.linkedin.com/in/poornachandran2006/"
                    target="_blank"
                    className="group flex-1 backdrop-blur-xl bg-white/5 border border-white/10 rounded-xl p-4 hover:bg-white/10 hover:border-white/20 transition-all duration-300 hover:scale-105"
                  >
                    <svg
                      className="w-6 h-6 text-gray-400 group-hover:text-blue-400 mx-auto"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M4.98 3.5C4.98 4.88 3.86 6 2.48 6S0 4.88 0 3.5 1.12 1 2.48 1s2.5 1.12 2.5 2.5zM.5 8h4v13h-4V8zm7.5 0h3.8v1.78h.05c.53-1 1.83-2.06 3.76-2.06 4.02 0 4.76 2.64 4.76 6.07V21h-4v-6.25c0-1.49-.03-3.4-2.07-3.4-2.07 0-2.39 1.62-2.39 3.29V21h-4V8z" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </aside>
        </>
      )}

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
        @keyframes slideInRight {
          from {
            transform: translateX(100%);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }
        @keyframes slideIn {
          from {
            transform: scale(0.8);
            opacity: 0;
          }
          to {
            transform: scale(1);
            opacity: 1;
          }
        }
      `}</style>
    </>
  );
}
