"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import AcademyLogo from "@/components/ui/academy-logo";

/* ---------- data ---------- */
const trainingPrograms = [
  {
    title: "GenAI Training for Enterprises",
    points: [
      "Transform marketing workflows with AI",
      "Custom GenAI implementation strategies",
      "Measurable ROI from AI adoption",
    ],
    instructor: "Enterprise Program",
    highlight: true,
  },
  {
    title: "Science of Marketing",
    instructor: "Yash Chandiramani",
    points: [
      "Data-driven marketing fundamentals",
      "Statistical analysis for campaigns",
      "Evidence-based decision making",
    ],
  },
  {
    title: "Digital Growth & Marketing Ecosystems",
    subtitle: "SaaS, D2C and Services growth",
    instructor: "Nimit Kathuria",
    points: [
      "Scalable growth frameworks",
      "Multi-channel ecosystem design",
      "Performance optimization strategies",
    ],
  },
  {
    title: "The Art of Copywriting",
    instructor: "Vikramjit Chadda",
    points: [
      "Persuasive writing techniques",
      "Brand voice development",
      "Conversion-focused copy",
    ],
  },
];

/* ---------- small bullet icon ---------- */
function DotIcon() {
  return (
    <span className="inline-block w-2 h-2 mt-1 rounded-full bg-pink-400" />
  );
}

/* ---------- Main Section ---------- */
export default function AcademyTabs() {
  // Featured program pre-selected
  const featuredIndex = trainingPrograms.findIndex((p) => p.highlight) || 0;
  const [activeIndex, setActiveIndex] = useState(featuredIndex);

  return (
    <section
      id="training"
      className="relative py-24 bg-gradient-to-br from-indigo-950 via-purple-950 to-pink-900"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* HERO */}
        <div className="grid lg:grid-cols-12 gap-12 items-center mb-16">
          <div className="lg:col-span-6">
            {/* <div className="flex items-center gap-4 mb-4">
              <AcademyLogo size="sm" className="w-14 h-14" />
              <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-purple-300 via-pink-400 to-purple-500">
                Cleershot Academy
              </h1>
            </div> */}
            <div className="flex items-center gap-3 mb-8 justify-center lg:justify-start sm:justify-start">
              {/* Logo adjusts based on screen size */}
              <AcademyLogo
                size="sm"
                className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 transition-all duration-300"
              />

              {/* Header text adjusts smoothly for mobile */}
              <h1
                className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight
                           bg-clip-text text-transparent 
                           bg-gradient-to-r from-purple-300 via-pink-400 to-purple-500
                           leading-tight"
              >
                Cleershot Academy
              </h1>
            </div>

            <p className="text-lg text-center sm:text-start lg:text-start sm:text-xl text-white/80 max-w-2xl">
              Transform your marketing skills with{" "}
              <span className="text-white font-semibold">
                cutting-edge training programs
              </span>{" "}
              designed for modern teams and leaders.
            </p>
          </div>
          <div className="lg:col-span-6">
            <div className="rounded-2xl overflow-hidden p-0 flex items-center justify-center aspect-[16/9]">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 800 450"
                className="w-full h-full"
              >
                <defs>
                  <linearGradient id="grad" x1="0" x2="1" y1="0" y2="1">
                    <stop offset="0%" stopColor="#a78bfa" stopOpacity="0.7" />
                    <stop offset="100%" stopColor="#ec4899" stopOpacity="0.7" />
                  </linearGradient>
                  <filter
                    id="glow"
                    x="-50%"
                    y="-50%"
                    width="200%"
                    height="200%"
                  >
                    <feGaussianBlur stdDeviation="6" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>

                {/* Neural network lines */}
                <g stroke="url(#grad)" strokeWidth="2" filter="url(#glow)">
                  <line x1="100" y1="200" x2="300" y2="100" />
                  <line x1="300" y1="100" x2="500" y2="180" />
                  <line x1="500" y1="180" x2="650" y2="90" />
                  <line x1="500" y1="180" x2="600" y2="300" />
                  <line x1="300" y1="100" x2="200" y2="300" />
                </g>

                {/* Nodes */}
                <g fill="url(#grad)">
                  {[
                    { cx: 100, cy: 200, r: 8 },
                    { cx: 300, cy: 100, r: 10 },
                    { cx: 500, cy: 180, r: 12 },
                    { cx: 650, cy: 90, r: 9 },
                    { cx: 600, cy: 300, r: 10 },
                    { cx: 200, cy: 300, r: 9 },
                  ].map((node, i) => (
                    <circle key={i} cx={node.cx} cy={node.cy} r={node.r} />
                  ))}
                </g>

                {/* Floating panels */}
                <rect
                  x="320"
                  y="230"
                  width="180"
                  height="80"
                  rx="12"
                  fill="white"
                  fillOpacity="0.1"
                  stroke="white"
                  strokeOpacity="0.2"
                />
                <rect
                  x="540"
                  y="150"
                  width="120"
                  height="60"
                  rx="12"
                  fill="white"
                  fillOpacity="0.08"
                  stroke="white"
                  strokeOpacity="0.15"
                />
                <rect
                  x="150"
                  y="100"
                  width="120"
                  height="60"
                  rx="12"
                  fill="white"
                  fillOpacity="0.08"
                  stroke="white"
                  strokeOpacity="0.15"
                />

                {/* Light pulses along lines */}
                {[
                  {
                    path: [
                      [100, 200],
                      [300, 100],
                    ],
                    delay: 0,
                  },
                  {
                    path: [
                      [300, 100],
                      [500, 180],
                    ],
                    delay: 0.5,
                  },
                  {
                    path: [
                      [500, 180],
                      [650, 90],
                    ],
                    delay: 1,
                  },
                  {
                    path: [
                      [500, 180],
                      [600, 300],
                    ],
                    delay: 1.5,
                  },
                  {
                    path: [
                      [300, 100],
                      [200, 300],
                    ],
                    delay: 2,
                  },
                ].map((line, idx) => {
                  const [start, end] = line.path;
                  return (
                    <motion.circle
                      key={idx}
                      r={5}
                      fill="white"
                      initial={{ cx: start[0], cy: start[1], opacity: 0 }}
                      animate={{
                        cx: [start[0], end[0]],
                        cy: [start[1], end[1]],
                        opacity: [0, 1, 0],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        repeatDelay: 0.5,
                        delay: line.delay,
                        ease: "easeInOut",
                      }}
                    />
                  );
                })}
              </svg>
            </div>
          </div>
        </div>

        {/* TABBED PROGRAMS */}
        {/* TABBED PROGRAMS */}
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Tabs */}
          <div className="lg:col-span-3 flex flex-col gap-4">
            {trainingPrograms.map((program, idx) => (
              <motion.button
                key={program.title}
                onClick={() => setActiveIndex(idx)}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className={`relative text-left px-5 py-4 rounded-2xl transition-all duration-300 border border-white/10 backdrop-blur-sm
          ${
            activeIndex === idx
              ? "bg-gradient-to-r from-purple-900/70 via-pink-900/70 to-indigo-900/70 shadow-lg border-white/20"
              : "hover:bg-white/5"
          }`}
              >
                {program.highlight && (
                  <span className="absolute top-3 right-3 px-2 py-0.5 text-xs font-bold bg-yellow-400 text-black rounded-full shadow-md">
                    FEATURED
                  </span>
                )}
                <h4 className="text-white font-semibold text-lg">
                  {program.title}
                </h4>
                {program.subtitle && (
                  <p className="text-sm text-white/60 mt-1">
                    {program.subtitle}
                  </p>
                )}
              </motion.button>
            ))}
          </div>

          {/* Active Panel */}
          {/* Active Panel - Redesigned */}
          <div className="lg:col-span-9">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.6, ease: "easeInOut" }}
              className="relative rounded-3xl p-8 overflow-hidden"
            >
              {/* Background floating layers */}
              <div className="absolute -top-20 -left-10 w-72 h-72 bg-gradient-to-tr from-purple-600/30 via-pink-500/20 to-indigo-500/20 rounded-full blur-3xl animate-float-slow pointer-events-none" />
              <div className="absolute -bottom-24 -right-12 w-96 h-96 bg-gradient-to-br from-pink-400/20 via-purple-500/20 to-indigo-700/10 rounded-full blur-3xl animate-float pointer-events-none" />

              <div className="relative grid md:grid-cols-2 gap-6 items-start">
                {/* Text Section */}
                <div className="flex flex-col gap-4 z-10">
                  <h3 className="text-3xl md:text-4xl font-extrabold text-white mb-2">
                    {trainingPrograms[activeIndex].title}
                  </h3>
                  <p className="text-white/70 mb-4">
                    by{" "}
                    <span className="font-semibold text-white">
                      {trainingPrograms[activeIndex].instructor}
                    </span>
                  </p>

                  <ul className="space-y-3 text-white/90 text-sm">
                    {trainingPrograms[activeIndex].points.map((p, i) => (
                      <li key={i} className="flex items-center gap-3">
                        {/* Icon bullet for modern feel */}
                        <span className="flex-shrink-0 w-3 h-3 rounded-full bg-gradient-to-r from-purple-400 to-pink-400" />
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Visual / CTA Card */}
                <div className="flex flex-col gap-4 z-10">
                  <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-6 shadow-xl flex flex-col gap-4 hover:scale-[1.02] transition-transform">
                    <p className="text-sm text-white/60">
                      Elevate your team with actionable strategies and practical
                      exercises.
                    </p>
                    <Button
  className="rounded-full px-5 py-3 text-sm bg-gradient-to-r from-pink-600 via-purple-700 to-pink-700 shadow-lg hover:scale-105 transition-transform"
  onClick={() => {
    const program = trainingPrograms[activeIndex];
    if (program.title === "GenAI Training for Enterprises") {
      // Internal navigation for GenAI Training
      window.location.href = "/genai-trainings";
    } else {
      // External Calendly link for others
      window.open("https://calendly.com/nimit-cleershot/30min", "_blank");
    }
  }}
>
  {trainingPrograms[activeIndex].title === "GenAI Training for Enterprises"
    ? "Explore"
    : "Request Demo"}
</Button>

                    {/* <Button
            variant="outline"
            className="rounded-full px-5 py-3 text-sm border-white/30 text-white hover:bg-white/6"
            onClick={() => window.open("https://calendly.com/nimit-cleershot/strategy", "_blank")}
          >
            Contact Sales
          </Button> */}
                  </div>

                  {/* Optional decorative card */}
                  <div className="hidden md:block bg-gradient-to-tr from-purple-700/30 via-pink-600/20 to-indigo-700/10 rounded-xl p-4 text-white/60 text-sm">
                    <p>
                      💡 Pro tip: Focus on measurable outcomes for maximum ROI!
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
        {/* CTA */}
        <div className="mt-16 text-center">
          <Button
            className="rounded-full px-10 py-5 text-lg font-semibold shadow-lg bg-gradient-to-r from-pink-600 via-purple-700 to-pink-700 text-white hover:scale-105 transition-transform"
            onClick={() =>
              window.open(
                "https://calendly.com/nimit-cleershot/30min",
                "_blank"
              )
            }
          >
            Explore Training Programs
          </Button>
        </div>
      </div>
    </section>
  );
}
