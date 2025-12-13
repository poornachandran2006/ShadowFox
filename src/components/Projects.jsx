import React, { useEffect, useState, useRef } from "react";

/* -----------------------------
   PROJECTS DATA
----------------------------- */
const projectsData = [
{
    id: 1,
    title: "Modern Landing Page",
    description:
      "A clean and modern landing page built with Tailwind CSS, featuring responsive layout design, smooth interactions, and optimized UI components. This project showcases elegant visual styling, intuitive navigation, and a polished frontend experience suitable for modern web applications.",
    tags: ["HTML", "Tailwind CSS", "React.js"],
    url: "https://modern-landing-page-orcin.vercel.app/",
    previewUrl: "https://modern-landing-page-orcin.vercel.app/",
    screenshot: "/images/modern-landing-page-preview.png",
    gradient: "from-green-400 to-emerald-500",
    featured: false,
},

{
  id: 2,
  title: "Shopsy E-commerce Website",
  description:
    "A fully responsive frontend e-commerce platform with modern UI built with React.js and Tailwind CSS.",
  tags: ["HTML", "Taiwind CSS", "React.js"],
  url: "https://web-dev-project-7.vercel.app/",
  previewUrl: "https://web-dev-project-7.vercel.app/",
  screenshot: "/images/ecommerce-website-preview.png",
  gradient: "from-purple-400 to-pink-500",
  featured: true,
},

  {
    id: 3,
    title: "Electronics Store",
    description:
      "A responsive electronics shopping platform built with Vanilla JS and Tailwind.",
    tags: ["HTML", "Tailwind CSS", "JavaScript"],
    url: "https://electronics-store-bice.vercel.app/",
    previewUrl: "https://electronics-store-bice.vercel.app/",
    screenshot: "/images/electronics-store-preview.png", // Final screenshot
    gradient: "from-cyan-400 to-blue-500",
    featured: true,
  },
];

/* -----------------------------
   INTERSECTION OBSERVER HOOK
----------------------------- */
function useIntersectionObserver(options = {}) {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1, ...options }
    );

    if (ref.current) observer.observe(ref.current);

    return () => {
      if (ref.current) observer.unobserve(ref.current);
    };
  }, []);

  return [ref, isVisible];
}

/* -----------------------------
   BACKGROUND ELEMENTS
----------------------------- */
function BackgroundElements() {
  return (
    <>
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-gradient-to-br from-cyan-500/10 to-transparent rounded-full blur-3xl animate-pulse-slow" />
      <div
        className="absolute bottom-1/3 left-1/4 w-96 h-96 bg-gradient-to-br from-purple-500/10 to-transparent rounded-full blur-3xl animate-pulse-slow"
        style={{ animationDelay: "2s" }}
      />

      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.02)_1px,transparent_1px)] bg-[size:50px_50px] pointer-events-none" />

      <div className="absolute inset-0 overflow-hidden opacity-20">
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-cyan-400 rounded-full animate-float-particle"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${10 + Math.random() * 10}s`,
            }}
          />
        ))}
      </div>
    </>
  );
}

/* -----------------------------
   PROJECT CARD COMPONENT
----------------------------- */
function ProjectCard({ project, index, isVisible }) {
  const [isHovered, setIsHovered] = useState(false);

  const handleClick = () => {
    window.open(project.url, "_blank", "noopener,noreferrer");
  };

  return (
    <div
      className={`transition-all duration-1000 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-20"
      }`}
      style={{ transitionDelay: `${index * 150}ms` }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="group relative h-full cursor-pointer" onClick={handleClick}>
        <div className="relative h-full backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl overflow-hidden transition-all duration-500 hover:bg-white/10 hover:border-white/20 hover:shadow-2xl hover:-translate-y-3">

          {/* Screenshot PREVIEW */}
          <div className="relative w-full h-64 bg-gray-900/50 overflow-hidden">

            {/* Browser mock header */}
            <div className="absolute top-0 left-0 right-0 z-20 flex items-center gap-2 px-4 py-3 bg-gray-800/90 backdrop-blur-sm border-b border-white/10">
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <div className="w-3 h-3 rounded-full bg-green-500" />
              </div>
              <div className="flex-1 mx-4 h-6 bg-gray-700/50 rounded-md flex items-center px-3 text-gray-300 text-xs truncate">
                {project.url}
              </div>
            </div>

            {/* ACTUAL WEBSITE SCREENSHOT */}
            <img
              src={project.screenshot}
              alt={project.title}
              className="absolute inset-0 w-full h-full object-cover"
            />

            {/* Hover dark overlay */}
            <div className="absolute inset-0 bg-gray-900/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
              <p className="text-white text-lg font-semibold">Click to view live</p>
            </div>
          </div>

          {/* Content section */}
          <div className="relative p-6 z-10">
            <h3
              className={`text-2xl font-bold bg-gradient-to-r ${project.gradient} bg-clip-text text-transparent mb-3`}
            >
              {project.title}
            </h3>

            <p className="text-gray-400 text-sm line-clamp-2 mb-4">
              {project.description}
            </p>

            <div className="flex flex-wrap gap-2 mb-4">
              {project.tags.map((tag, i) => (
                <span
                  key={i}
                  className="px-3 py-1 text-xs bg-white/5 border border-white/10 rounded-full text-gray-300"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-white/10">
              <span className="text-gray-400 text-sm">Live Demo →</span>
              <div
                className={`w-8 h-8 rounded-full bg-gradient-to-r ${project.gradient} flex items-center justify-center text-white`}
              >
                ➜
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* -----------------------------
   PROJECTS SECTION
----------------------------- */
export default function Projects() {
  const [ref, isVisible] = useIntersectionObserver();
  const [filter, setFilter] = useState("all");

  const filteredProjects =
    filter === "all" ? projectsData : projectsData.filter((p) => p.featured);

  return (
    <section
      id="projects"
      ref={ref}
      className="relative min-h-screen py-24 px-6 md:px-10 lg:px-20 bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 overflow-hidden"
    >
      <BackgroundElements />

      <div className="relative max-w-7xl mx-auto z-10">

        <div
          className={`text-center mb-16 transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-8"
          }`}
        >
          <h2 className="text-6xl font-extrabold text-white mb-6">
            Featured{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500">
              Projects
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mb-16">
          {filteredProjects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              isVisible={isVisible}
            />
          ))}
        </div>
      </div>
       <div className="flex justify-center">
  <div className="backdrop-blur-xl bg-gradient-to-r from-cyan-500/10 via-purple-500/10 to-pink-500/10 border border-white/10 rounded-2xl p-10 text-center max-w-4xl w-full">

            <h3 className="text-3xl font-bold text-white mb-4">
              Want to see more?
            </h3>
            <p className="text-gray-400 mb-6 max-w-2xl mx-auto">
              Check out my GitHub profile for more projects and open-source contributions
            </p>
            <a
              href="https://github.com/poornachandran2006/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold rounded-xl shadow-lg shadow-cyan-500/50 hover:shadow-xl hover:shadow-cyan-500/70 transition-all duration-300 hover:-translate-y-1 hover:scale-105"
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
              </svg>
              View GitHub Profile
            </a>
          </div>
          </div>
    </section>
  );
}
