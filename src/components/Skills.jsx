import React, { useEffect, useState, useRef } from "react";

/* -----------------------------
   SKILLS DATA
   ----------------------------- */
const skillsData = [
  {
    category: "Frontend",
    icon: "💻",
    gradient: "from-cyan-400 to-blue-500",
    bgGlow: "cyan-500",
    description: "Building responsive and interactive user interfaces",
    skills: ["HTML", "CSS", "JavaScript", "Tailwind CSS", "React.js", "Next.js"]
  },
  {
    category: "Backend",
    icon: "⚙️",
    gradient: "from-green-400 to-emerald-500",
    bgGlow: "green-500",
    description: "Creating robust server-side applications",
    skills: ["Node.js", "Express.js"]
  },
  {
    category: "Database",
    icon: "🗄️",
    gradient: "from-purple-400 to-pink-500",
    bgGlow: "purple-500",
    description: "Managing and optimizing data storage",
    skills: ["MongoDB", "MySQL"]
  },
  {
    category: "Tools",
    icon: "🛠️",
    gradient: "from-orange-400 to-red-500",
    bgGlow: "orange-500",
    description: "Development and deployment platforms",
    skills: ["GitHub", "Vercel", "Render",,"Postman","Vs Code"]
  },
  {
    category: "Languages",
    icon: "📝",
    gradient: "from-yellow-400 to-orange-500",
    bgGlow: "yellow-500",
    description: "Programming languages proficiency",
    skills: ["Python", "C"]
  }
];

/* -----------------------------
   INTERSECTION OBSERVER HOOK
   ----------------------------- */
function useIntersectionObserver(options = {}) {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
      }
    }, { threshold: 0.1, ...options });

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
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
      {/* Gradient orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-br from-cyan-500/10 to-transparent rounded-full blur-3xl animate-pulse-slow" />
      <div className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-gradient-to-br from-purple-500/10 to-transparent rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '2s' }} />
      
      {/* Grid overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.02)_1px,transparent_1px)] bg-[size:50px_50px] pointer-events-none" />
      
      {/* Subtle floating lines */}
      <div className="absolute inset-0 overflow-hidden opacity-10">
        {[...Array(5)].map((_, i) => (
          <div
            key={i}
            className="absolute h-px bg-gradient-to-r from-transparent via-cyan-400 to-transparent animate-slide-right"
            style={{
              top: `${20 + i * 20}%`,
              width: '100%',
              animationDelay: `${i * 2}s`,
              animationDuration: '15s'
            }}
          />
        ))}
      </div>
    </>
  );
}

/* -----------------------------
   SKILL CARD COMPONENT
   ----------------------------- */
function SkillCard({ category, index, isVisible }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className={`transition-all duration-1000 ${
        isVisible 
          ? 'opacity-100 translate-y-0' 
          : 'opacity-0 translate-y-20'
      }`}
      style={{ transitionDelay: `${index * 150}ms` }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="group relative h-full">
        {/* Card container */}
        <div className="relative h-full backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-8 transition-all duration-500 hover:bg-white/10 hover:border-white/20 hover:shadow-2xl hover:-translate-y-2">
          
          {/* Gradient glow on hover */}
          <div className={`absolute inset-0 bg-gradient-to-br ${category.gradient} opacity-0 group-hover:opacity-5 rounded-2xl transition-opacity duration-500`} />
          
          {/* Top icon section */}
          <div className="relative z-10 mb-6">
            <div className="flex items-center justify-between mb-4">
              <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${category.gradient} flex items-center justify-center text-3xl shadow-lg transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6`}>
                {category.icon}
              </div>
              <div className={`text-sm font-bold bg-gradient-to-r ${category.gradient} bg-clip-text text-transparent opacity-60`}>
                {category.skills.length} Skills
              </div>
            </div>

            <h3 className={`text-2xl font-bold bg-gradient-to-r ${category.gradient} bg-clip-text text-transparent mb-2`}>
              {category.category}
            </h3>
            <p className="text-sm text-gray-400 leading-relaxed">
              {category.description}
            </p>
          </div>

          {/* Divider line */}
          <div className={`h-px bg-gradient-to-r ${category.gradient} opacity-20 mb-6`} />

          {/* Skills list */}
          <div className="relative z-10 space-y-3">
            {category.skills.map((skill, skillIndex) => (
              <div
                key={skill}
                className={`flex items-center gap-3 transition-all duration-300 ${
                  isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'
                }`}
                style={{ transitionDelay: `${index * 150 + skillIndex * 100}ms` }}
              >
                <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${category.gradient} transition-all duration-300 group-hover:scale-150`} />
                <span className="text-gray-300 font-medium text-base group-hover:text-white transition-colors duration-300">
                  {skill}
                </span>
              </div>
            ))}
          </div>

          {/* Bottom glow indicator */}
          <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${category.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-b-2xl`} />
        </div>

        {/* External glow effect */}
        <div className={`absolute inset-0 bg-gradient-to-br ${category.gradient} opacity-0 group-hover:opacity-20 blur-xl -z-10 rounded-2xl transition-opacity duration-500`} />
      </div>
    </div>
  );
}

/* -----------------------------
   SKILLS SECTION COMPONENT
   ----------------------------- */
export default function Skills() {
  const [ref, isVisible] = useIntersectionObserver();

  return (
    <section
      id="skills"
      ref={ref}
      className="relative min-h-screen py-24 px-6 md:px-10 lg:px-20 overflow-hidden bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900"
    >
      {/* Background effects */}
      <BackgroundElements />

      <div className="relative max-w-7xl mx-auto z-10">
        {/* Section header */}
        <div
          className={`text-center mb-20 transition-all duration-1000 ${
            isVisible 
              ? 'opacity-100 translate-y-0' 
              : 'opacity-0 -translate-y-8'
          }`}
        >
          {/* Label tag */}
          <div className="inline-block mb-6">
            <div className="flex items-center gap-3 backdrop-blur-xl bg-white/5 border border-white/10 rounded-full px-6 py-3 shadow-xl">
              <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse" />
              <span className="text-sm font-medium text-gray-400 uppercase tracking-wider">
                Technical Expertise
              </span>
            </div>
          </div>
          
          {/* Main title */}
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-white mb-6 leading-tight">
            Skills &{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500">
              Technologies
            </span>
          </h2>
          
          {/* Description */}
          <p className="text-lg md:text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
            Leveraging modern technologies to build scalable, performant, and user-centric applications
          </p>

          {/* Decorative divider */}
          <div className="flex items-center justify-center gap-3 mt-8">
            <div className="h-px w-24 bg-gradient-to-r from-transparent via-cyan-400 to-transparent" />
            <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse" />
            <div className="h-px w-24 bg-gradient-to-r from-transparent via-purple-400 to-transparent" />
          </div>
        </div>

        {/* Skills grid - Professional layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mb-16">
          {skillsData.map((category, index) => (
            <SkillCard
              key={category.category}
              category={category}
              index={index}
              isVisible={isVisible}
            />
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes pulse-slow {
          0%, 100% {
            opacity: 0.1;
            transform: scale(1);
          }
          50% {
            opacity: 0.2;
            transform: scale(1.05);
          }
        }
        @keyframes slide-right {
          from {
            transform: translateX(-100%);
          }
          to {
            transform: translateX(200%);
          }
        }
        .animate-pulse-slow {
          animation: pulse-slow 6s ease-in-out infinite;
        }
        .animate-slide-right {
          animation: slide-right linear infinite;
        }
      `}</style>
    </section>
  );
}