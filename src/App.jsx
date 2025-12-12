// src/App.jsx
import React from "react";
import AnimatedBg from "./components/AnimatedBg";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";


export default function App() {
  return (
    <div className="min-h-screen relative text-text-primary overflow-x-hidden">
      <AnimatedBg />
      <Navbar />
      <main className="pt-20">
        <Hero />

        <Skills />

        <Projects />

        <Contact />

      </main>
    </div>
  );
}
