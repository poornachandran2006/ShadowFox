import React, { useEffect, useState, useRef } from "react";

/* -----------------------------
   CONTACT DATA
   ----------------------------- */
const contactData = {
  email: "poorna2006poorna@gmail.com",
  linkedin: "https://www.linkedin.com/in/poornachandran2006/",
  github: "https://github.com/poornachandran2006/",
  location: "Coimbatore,Tamil Nadu,India"
};

const socialLinks = [
  {
    name: "LinkedIn",
    icon: (
      <svg className="w-full h-full" fill="currentColor" viewBox="0 0 24 24">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
      </svg>
    ),
    gradient: "from-blue-500 to-blue-700",
    hoverColor: "hover:text-blue-400",
    url: contactData.linkedin
  },
  {
    name: "GitHub",
    icon: (
      <svg className="w-full h-full" fill="currentColor" viewBox="0 0 24 24">
        <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd"/>
      </svg>
    ),
    gradient: "from-gray-700 to-gray-900",
    hoverColor: "hover:text-gray-300",
    url: contactData.github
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
      
      {/* Floating dots */}
      <div className="absolute inset-0 overflow-hidden opacity-20">
        {[...Array(10)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-cyan-400 rounded-full animate-float-particle"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${10 + Math.random() * 10}s`
            }}
          />
        ))}
      </div>
    </>
  );
}

/* -----------------------------
   SOCIAL CARD COMPONENT
   ----------------------------- */
function SocialCard({ social, index, isVisible }) {
  const handleClick = () => {
    window.open(social.url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div
      className={`transition-all duration-1000 ${
        isVisible 
          ? 'opacity-100 translate-y-0' 
          : 'opacity-0 translate-y-20'
      }`}
      style={{ transitionDelay: `${600 + index * 150}ms` }}
    >
      <div
        onClick={handleClick}
        className="group relative cursor-pointer"
      >
        <div className="relative backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-8 transition-all duration-500 hover:bg-white/10 hover:border-white/20 hover:shadow-2xl hover:-translate-y-3">
          
          {/* Icon container */}
          <div className={`w-20 h-20 mx-auto mb-4 rounded-2xl bg-gradient-to-br ${social.gradient} flex items-center justify-center text-white p-4 transition-all duration-500 group-hover:scale-110 group-hover:rotate-6 shadow-lg`}>
            {social.icon}
          </div>

          {/* Name */}
          <h3 className={`text-xl font-bold text-center text-white mb-2 group-hover:scale-105 transition-transform duration-300`}>
            {social.name}
          </h3>

          {/* Connect text */}
          <p className="text-sm text-gray-400 text-center mb-4">
            Connect with me
          </p>

          {/* Arrow indicator */}
          <div className="flex justify-center">
            <div className={`w-10 h-10 rounded-full bg-gradient-to-r ${social.gradient} flex items-center justify-center transition-all duration-300 group-hover:scale-110`}>
              <svg className="w-5 h-5 text-white transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </div>
          </div>

          {/* Bottom glow line */}
          <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${social.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-b-2xl`} />
        </div>

        {/* External glow effect */}
        <div className={`absolute inset-0 bg-gradient-to-br ${social.gradient} opacity-0 group-hover:opacity-20 blur-xl -z-10 rounded-2xl transition-opacity duration-500`} />
      </div>
    </div>
  );
}

/* -----------------------------
   CONTACT INFO ITEM
   ----------------------------- */
function ContactInfoItem({ icon, label, value, isLink, index, isVisible }) {
  const content = (
    <div className="flex items-start gap-4 group">
      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center flex-shrink-0 transition-all duration-300 group-hover:scale-110 group-hover:rotate-6">
        {icon}
      </div>
      <div className="flex-1">
        <p className="text-sm text-gray-500 mb-1">{label}</p>
        <p className={`text-base font-medium ${isLink ? 'text-cyan-400 group-hover:text-cyan-300' : 'text-white'} transition-colors duration-300`}>
          {value}
        </p>
      </div>
    </div>
  );

  return (
    <div
      className={`transition-all duration-1000 ${
        isVisible 
          ? 'opacity-100 translate-x-0' 
          : 'opacity-0 -translate-x-8'
      }`}
      style={{ transitionDelay: `${400 + index * 100}ms` }}
    >
      {isLink ? (
        <a href={isLink} className="block p-4 rounded-xl hover:bg-white/5 transition-all duration-300">
          {content}
        </a>
      ) : (
        <div className="p-4">
          {content}
        </div>
      )}
    </div>
  );
}

/* -----------------------------
   CONTACT SECTION COMPONENT
   ----------------------------- */
export default function Contact() {
  const [ref, isVisible] = useIntersectionObserver();

  return (
    <section
      id="contact"
      ref={ref}
      className="relative min-h-screen py-24 px-6 md:px-10 lg:px-20 overflow-hidden bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900"
    >
      {/* Background effects */}
      <BackgroundElements />

      <div className="relative max-w-7xl mx-auto z-10">
        {/* Section header */}
        <div
          className={`text-center mb-16 transition-all duration-1000 ${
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
                Get In Touch
              </span>
            </div>
          </div>
          
          {/* Main title */}
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-white mb-6 leading-tight">
            Let's{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500">
              Connect
            </span>
          </h2>
          
          {/* Description */}
          <p className="text-lg md:text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
            Have a project in mind or want to collaborate? Feel free to reach out through any of these channels
          </p>

          {/* Decorative divider */}
          <div className="flex items-center justify-center gap-3 mt-8">
            <div className="h-px w-24 bg-gradient-to-r from-transparent via-cyan-400 to-transparent" />
            <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse" />
            <div className="h-px w-24 bg-gradient-to-r from-transparent via-purple-400 to-transparent" />
          </div>
        </div>

        {/* Main content grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          
          {/* Left side - Contact info */}
          <div
            className={`transition-all duration-1000 ${
              isVisible 
                ? 'opacity-100 translate-x-0' 
                : 'opacity-0 -translate-x-20'
            }`}
            style={{ transitionDelay: '200ms' }}
          >
            <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-8 lg:p-10 h-full">
              <h3 className="text-3xl font-bold text-white mb-3">
                Contact Information
              </h3>
              <p className="text-gray-400 mb-8">
                Feel free to reach out through any of these methods
              </p>

              <div className="space-y-2">
                <ContactInfoItem
                  icon={
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  }
                  label="Email"
                  value={contactData.email}
                  isLink={`mailto:${contactData.email}`}
                  index={0}
                  isVisible={isVisible}
                />

                <ContactInfoItem
                  icon={
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  }
                  label="Location"
                  value={contactData.location}
                  index={2}
                  isVisible={isVisible}
                />
              </div>

              {/* Decorative element */}
              <div className="mt-10 pt-8 border-t border-white/10">
                <p className="text-gray-400 text-sm flex items-center gap-2">
                  <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                  Available for freelance opportunities
                </p>
              </div>
            </div>
          </div>

          {/* Right side - Social links */}
          <div
            className={`transition-all duration-1000 ${
              isVisible 
                ? 'opacity-100 translate-x-0' 
                : 'opacity-0 translate-x-20'
            }`}
            style={{ transitionDelay: '400ms' }}
          >
            <div className="h-full flex flex-col justify-center">
              <h3 className="text-3xl font-bold text-white mb-3 text-center">
                Connect on Social Media
              </h3>
              <p className="text-gray-400 mb-8 text-center">
                Follow me and let's build something amazing together
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {socialLinks.map((social, index) => (
                  <SocialCard
                    key={social.name}
                    social={social}
                    index={index}
                    isVisible={isVisible}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div
          className={`text-center transition-all duration-1000 delay-1000 ${
            isVisible 
              ? 'opacity-100 translate-y-0' 
              : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-10 lg:p-12">
            <div className="max-w-3xl mx-auto">
              <div className="text-5xl mb-6">🚀</div>
              <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Ready to start a project?
              </h3>
              <p className="text-lg text-gray-400 mb-8">
                Let's discuss how we can work together to bring your ideas to life
              </p>
            </div>
          </div>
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
        @keyframes float-particle {
          0%, 100% {
            transform: translate(0, 0);
            opacity: 0.3;
          }
          50% {
            transform: translate(30px, -30px);
            opacity: 0.8;
          }
        }
        .animate-pulse-slow {
          animation: pulse-slow 6s ease-in-out infinite;
        }
        .animate-float-particle {
          animation: float-particle ease-in-out infinite;
        }
      `}</style>
    </section>
  );
}
