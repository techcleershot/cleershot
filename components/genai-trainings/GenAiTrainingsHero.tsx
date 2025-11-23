"use client";

import { motion } from "framer-motion";
import { Brain, ArrowRight } from "lucide-react";

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export default function GenAITrainingsHero() {
  // Function to handle smooth scrolling
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <motion.div
      variants={fadeInUp}
      initial="hidden"
      animate="visible"
      className="w-full"
    >
      <motion.span 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="inline-flex items-center px-4 py-2 rounded-full bg-purple-500/10 border border-purple-400/30 text-purple-300 text-sm font-medium mb-6 backdrop-blur-md shadow-lg"
      >
        <Brain className="w-4 h-4 mr-2" aria-hidden="true" />
        GenAI Trainings by Clearshot
      </motion.span>

      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight"
        style={{ fontFamily: "var(--font-display)" }}
      >
        <span className="inline-block relative">
          <span className="relative z-10 bg-clip-text text-transparent bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 animate-gradient">
            Bridging the AI Skills Gap
          </span>
          <span className="absolute inset-0 blur-2xl bg-gradient-to-r from-purple-600 via-pink-600 to-cyan-600 opacity-30" aria-hidden="true" />
        </span>
      </motion.h1>

      <motion.p 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="text-base sm:text-lg md:text-xl lg:text-2xl text-gray-300 max-w-3xl mx-auto mb-10 leading-relaxed"
      >
        Transform your workforce into AI-enabled teams with
        structured, hands-on training that delivers real results
      </motion.p>

      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.6 }}
        className="flex flex-row sm:flex-row gap-4 justify-center"
      >
        {/* Scroll to ourSolution section */}
        <button
          onClick={() => scrollToSection("ourSolution")}
          className="group relative px-8 py-4 bg-gradient-to-r from-purple-600 via-pink-600 to-purple-600 bg-size-200 text-white font-semibold rounded-xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105"
        >
          <span className="relative z-10 flex items-center justify-center">
            Get Started
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </span>
          <div className="absolute inset-0 bg-gradient-to-r from-pink-600 via-purple-600 to-pink-600 bg-size-200 opacity-0 group-hover:opacity-100 transition-opacity duration-300 animate-gradient" />
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
        </button>

        {/* Scroll to curriculum section */}
        <button
          onClick={() => scrollToSection("curriculum")}
          className="group relative px-8 py-4 border-2 border-purple-400/50 text-white font-semibold rounded-xl hover:border-purple-400 backdrop-blur-md transition-all duration-300 overflow-hidden hover:scale-105"
        >
          <span className="relative z-10">View Curriculum</span>
          <div className="absolute inset-0 bg-gradient-to-r from-purple-600/20 to-pink-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </button>
      </motion.div>
    </motion.div>
  );
}
