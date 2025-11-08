import GenAITrainingsClient from "@/components/genai-trainings/GenAiTrainingsClient";
import GenAITrainingsHero from "@/components/genai-trainings/GenAiTrainingsHero";
import Navigation from "@/components/ui/navigation";
import Footer from "@/components/sections/footer";
import {
  ArrowRight,
  CheckCircle,
  TrendingUp,
  Users,
  Zap,
  Brain,
  BarChart3,
  Code,
  Lightbulb,
  Star,
  Mail,
  Phone,
  Calendar,
  Sparkles,
  PieChart,
  Blocks,
  LineChart,
  Workflow,
  ThumbsUp,
  Award,
  Pill,
  Factory,
  Headphones,
  Home,
  ShoppingCart,
  GraduationCap,
  Globe,
  Target,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "GenAI Training for Enterprises - Transform Your Teams | Cleershot",
  description:
    "Transform your workforce with enterprise GenAI training. 3-day hands-on program covering AI fundamentals, no-code tools, and real-world applications. 90% role relevance, 94% satisfaction rate.",
  openGraph: {
    title: "GenAI Training for Enterprises - Cleershot",
    description:
      "Transform your workforce with enterprise GenAI training. 3-day hands-on program covering AI fundamentals, no-code tools, and real-world applications.",
    images: ["/training-session-1.jpg"],
    url: "/genai-trainings",
  },
  twitter: {
    card: "summary_large_image",
    title: "GenAI Training for Enterprises - Cleershot",
    description:
      "Transform your workforce with enterprise GenAI training. 3-day hands-on program covering AI fundamentals, no-code tools, and real-world applications.",
    images: ["/training-session-1.jpg"],
  },
};

export default function GenAITrainings() {
  return (
    <div
      className="min-h-screen text-foreground"
      style={{ background: "var(--background-solid)" }}
    >
      <Link
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-primary focus:text-primary-foreground focus:rounded-lg"
      >
        Skip to content
      </Link>

      <Navigation />

      <main id="main-content">
        {/* Hero Section */}

        <section
          className="relative min-h-[85vh] flex items-center justify-center overflow-hidden pt-24 pb-16 md:pt-32 md:pb-20 bg-gray-950"
          id="hero"
        >
          {/* Background SVG + Gradients (server-safe) */}
          <div className="absolute inset-0" aria-hidden="true">
            <svg
              className="w-full h-full"
              xmlns="http://www.w3.org/2000/svg"
              preserveAspectRatio="xMidYMid slice"
            >
              <defs>
                {/* Advanced Gradients */}
                <radialGradient id="radialGlow1" cx="50%" cy="50%" r="50%">
                  <stop
                    offset="0%"
                    style={{ stopColor: "#8b5cf6", stopOpacity: 0.8 }}
                  >
                    <animate
                      attributeName="stop-opacity"
                      values="0.8; 0.4; 0.8"
                      dur="4s"
                      repeatCount="indefinite"
                    />
                  </stop>
                  <stop
                    offset="100%"
                    style={{ stopColor: "#8b5cf6", stopOpacity: 0 }}
                  />
                </radialGradient>

                <radialGradient id="radialGlow2" cx="50%" cy="50%" r="50%">
                  <stop
                    offset="0%"
                    style={{ stopColor: "#ec4899", stopOpacity: 0.7 }}
                  >
                    <animate
                      attributeName="stop-opacity"
                      values="0.7; 0.3; 0.7"
                      dur="5s"
                      repeatCount="indefinite"
                    />
                  </stop>
                  <stop
                    offset="100%"
                    style={{ stopColor: "#ec4899", stopOpacity: 0 }}
                  />
                </radialGradient>

                <radialGradient id="radialGlow3" cx="50%" cy="50%" r="50%">
                  <stop
                    offset="0%"
                    style={{ stopColor: "#06b6d4", stopOpacity: 0.6 }}
                  >
                    <animate
                      attributeName="stop-opacity"
                      values="0.6; 0.3; 0.6"
                      dur="6s"
                      repeatCount="indefinite"
                    />
                  </stop>
                  <stop
                    offset="100%"
                    style={{ stopColor: "#06b6d4", stopOpacity: 0 }}
                  />
                </radialGradient>

                <linearGradient
                  id="lineGrad1"
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="0%"
                >
                  <stop
                    offset="0%"
                    style={{ stopColor: "#8b5cf6", stopOpacity: 0 }}
                  />
                  <stop
                    offset="50%"
                    style={{ stopColor: "#8b5cf6", stopOpacity: 0.8 }}
                  >
                    <animate
                      attributeName="offset"
                      values="0%; 100%; 0%"
                      dur="3s"
                      repeatCount="indefinite"
                    />
                  </stop>
                  <stop
                    offset="100%"
                    style={{ stopColor: "#8b5cf6", stopOpacity: 0 }}
                  />
                </linearGradient>

                <linearGradient
                  id="lineGrad2"
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="0%"
                >
                  <stop
                    offset="0%"
                    style={{ stopColor: "#ec4899", stopOpacity: 0 }}
                  />
                  <stop
                    offset="50%"
                    style={{ stopColor: "#ec4899", stopOpacity: 0.8 }}
                  >
                    <animate
                      attributeName="offset"
                      values="100%; 0%; 100%"
                      dur="4s"
                      repeatCount="indefinite"
                    />
                  </stop>
                  <stop
                    offset="100%"
                    style={{ stopColor: "#ec4899", stopOpacity: 0 }}
                  />
                </linearGradient>

                <linearGradient
                  id="lineGrad3"
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="0%"
                >
                  <stop
                    offset="0%"
                    style={{ stopColor: "#06b6d4", stopOpacity: 0 }}
                  />
                  <stop
                    offset="50%"
                    style={{ stopColor: "#06b6d4", stopOpacity: 0.8 }}
                  >
                    <animate
                      attributeName="offset"
                      values="0%; 100%; 0%"
                      dur="3.5s"
                      repeatCount="indefinite"
                    />
                  </stop>
                  <stop
                    offset="100%"
                    style={{ stopColor: "#06b6d4", stopOpacity: 0 }}
                  />
                </linearGradient>

                {/* Enhanced Glow filter */}
                <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
                  <feGaussianBlur stdDeviation="4" result="coloredBlur" />
                  <feMerge>
                    <feMergeNode in="coloredBlur" />
                    <feMergeNode in="coloredBlur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>

                {/* Blur filter for depth */}
                <filter id="softBlur">
                  <feGaussianBlur stdDeviation="2" />
                </filter>
              </defs>

              {/* Large glowing orbs - background layer */}
              <circle
                cx="20%"
                cy="30%"
                r="200"
                fill="url(#radialGlow1)"
                opacity="0.3"
              >
                <animate
                  attributeName="cx"
                  values="20%; 25%; 20%"
                  dur="20s"
                  repeatCount="indefinite"
                />
                <animate
                  attributeName="cy"
                  values="30%; 35%; 30%"
                  dur="15s"
                  repeatCount="indefinite"
                />
                <animate
                  attributeName="r"
                  values="200; 250; 200"
                  dur="10s"
                  repeatCount="indefinite"
                />
              </circle>

              <circle
                cx="80%"
                cy="70%"
                r="250"
                fill="url(#radialGlow2)"
                opacity="0.25"
              >
                <animate
                  attributeName="cx"
                  values="80%; 75%; 80%"
                  dur="18s"
                  repeatCount="indefinite"
                />
                <animate
                  attributeName="cy"
                  values="70%; 65%; 70%"
                  dur="22s"
                  repeatCount="indefinite"
                />
                <animate
                  attributeName="r"
                  values="250; 300; 250"
                  dur="12s"
                  repeatCount="indefinite"
                />
              </circle>

              <circle
                cx="50%"
                cy="50%"
                r="180"
                fill="url(#radialGlow3)"
                opacity="0.2"
              >
                <animate
                  attributeName="r"
                  values="180; 220; 180"
                  dur="14s"
                  repeatCount="indefinite"
                />
                <animate
                  attributeName="opacity"
                  values="0.2; 0.3; 0.2"
                  dur="8s"
                  repeatCount="indefinite"
                />
              </circle>

              {/* Neural network - complex web */}
              <g className="opacity-40" strokeLinecap="round">
                {/* Animated flowing connections */}
                <path
                  d="M0,200 Q200,150 400,200 T800,200 L1200,200"
                  stroke="url(#lineGrad1)"
                  strokeWidth="2"
                  fill="none"
                />
                <path
                  d="M0,400 Q250,350 500,400 T1000,400 L1400,400"
                  stroke="url(#lineGrad2)"
                  strokeWidth="2"
                  fill="none"
                />
                <path
                  d="M0,600 Q300,550 600,600 T1200,600 L1600,600"
                  stroke="url(#lineGrad3)"
                  strokeWidth="2"
                  fill="none"
                />

                {/* Diagonal connections */}
                <path
                  d="M100,100 L300,300 L500,200 L700,400 L900,300"
                  stroke="#8b5cf6"
                  strokeWidth="1.5"
                  fill="none"
                  opacity="0.3"
                  strokeDasharray="5,10"
                >
                  <animate
                    attributeName="stroke-dashoffset"
                    from="0"
                    to="300"
                    dur="15s"
                    repeatCount="indefinite"
                  />
                </path>

                <path
                  d="M200,150 L400,350 L600,250 L800,450"
                  stroke="#ec4899"
                  strokeWidth="1.5"
                  fill="none"
                  opacity="0.3"
                  strokeDasharray="8,12"
                >
                  <animate
                    attributeName="stroke-dashoffset"
                    from="300"
                    to="0"
                    dur="12s"
                    repeatCount="indefinite"
                  />
                </path>

                <path
                  d="M150,500 L350,300 L550,450 L750,250 L950,400"
                  stroke="#06b6d4"
                  strokeWidth="1.5"
                  fill="none"
                  opacity="0.3"
                  strokeDasharray="6,8"
                >
                  <animate
                    attributeName="stroke-dashoffset"
                    from="0"
                    to="280"
                    dur="18s"
                    repeatCount="indefinite"
                  />
                </path>
              </g>

              {/* Neural nodes with enhanced glow */}
              <g filter="url(#glow)">
                {/* Large primary nodes */}
                <circle cx="12%" cy="25%" r="6" fill="#8b5cf6" opacity="0.9">
                  <animate
                    attributeName="cy"
                    values="25%; 30%; 25%"
                    dur="5s"
                    repeatCount="indefinite"
                  />
                  <animate
                    attributeName="r"
                    values="6; 8; 6"
                    dur="3s"
                    repeatCount="indefinite"
                  />
                  <animate
                    attributeName="opacity"
                    values="0.7; 1; 0.7"
                    dur="2s"
                    repeatCount="indefinite"
                  />
                </circle>

                <circle cx="88%" cy="35%" r="7" fill="#ec4899" opacity="0.9">
                  <animate
                    attributeName="cy"
                    values="35%; 40%; 35%"
                    dur="6s"
                    repeatCount="indefinite"
                  />
                  <animate
                    attributeName="r"
                    values="7; 9; 7"
                    dur="3.5s"
                    repeatCount="indefinite"
                  />
                  <animate
                    attributeName="opacity"
                    values="0.6; 1; 0.6"
                    dur="2.5s"
                    repeatCount="indefinite"
                  />
                </circle>

                <circle cx="30%" cy="75%" r="5" fill="#06b6d4" opacity="0.85">
                  <animate
                    attributeName="cy"
                    values="75%; 70%; 75%"
                    dur="7s"
                    repeatCount="indefinite"
                  />
                  <animate
                    attributeName="r"
                    values="5; 7; 5"
                    dur="4s"
                    repeatCount="indefinite"
                  />
                  <animate
                    attributeName="opacity"
                    values="0.6; 1; 0.6"
                    dur="3s"
                    repeatCount="indefinite"
                  />
                </circle>

                <circle cx="70%" cy="80%" r="6" fill="#f59e0b" opacity="0.8">
                  <animate
                    attributeName="cy"
                    values="80%; 75%; 80%"
                    dur="8s"
                    repeatCount="indefinite"
                  />
                  <animate
                    attributeName="r"
                    values="6; 8; 6"
                    dur="3s"
                    repeatCount="indefinite"
                  />
                  <animate
                    attributeName="opacity"
                    values="0.5; 1; 0.5"
                    dur="2.5s"
                    repeatCount="indefinite"
                  />
                </circle>

                {/* Medium nodes */}
                <circle cx="45%" cy="20%" r="4" fill="#a855f7" opacity="0.8">
                  <animate
                    attributeName="cy"
                    values="20%; 25%; 20%"
                    dur="6s"
                    repeatCount="indefinite"
                  />
                  <animate
                    attributeName="opacity"
                    values="0.5; 1; 0.5"
                    dur="3s"
                    repeatCount="indefinite"
                  />
                </circle>

                <circle cx="60%" cy="55%" r="5" fill="#3b82f6" opacity="0.75">
                  <animate
                    attributeName="cy"
                    values="55%; 50%; 55%"
                    dur="7s"
                    repeatCount="indefinite"
                  />
                  <animate
                    attributeName="opacity"
                    values="0.5; 1; 0.5"
                    dur="3.5s"
                    repeatCount="indefinite"
                  />
                </circle>

                <circle cx="25%" cy="45%" r="4" fill="#10b981" opacity="0.8">
                  <animate
                    attributeName="cy"
                    values="45%; 50%; 45%"
                    dur="5.5s"
                    repeatCount="indefinite"
                  />
                  <animate
                    attributeName="opacity"
                    values="0.6; 1; 0.6"
                    dur="3s"
                    repeatCount="indefinite"
                  />
                </circle>

                <circle cx="82%" cy="60%" r="4" fill="#f472b6" opacity="0.75">
                  <animate
                    attributeName="cy"
                    values="60%; 65%; 60%"
                    dur="6.5s"
                    repeatCount="indefinite"
                  />
                  <animate
                    attributeName="opacity"
                    values="0.5; 1; 0.5"
                    dur="3s"
                    repeatCount="indefinite"
                  />
                </circle>

                {/* Small accent nodes */}
                <circle cx="18%" cy="60%" r="3" fill="#8b5cf6" opacity="0.7">
                  <animate
                    attributeName="cy"
                    values="60%; 58%; 60%"
                    dur="4s"
                    repeatCount="indefinite"
                  />
                  <animate
                    attributeName="opacity"
                    values="0.4; 0.9; 0.4"
                    dur="2s"
                    repeatCount="indefinite"
                  />
                </circle>

                <circle cx="55%" cy="85%" r="3" fill="#ec4899" opacity="0.7">
                  <animate
                    attributeName="cy"
                    values="85%; 83%; 85%"
                    dur="5s"
                    repeatCount="indefinite"
                  />
                  <animate
                    attributeName="opacity"
                    values="0.4; 0.9; 0.4"
                    dur="2.5s"
                    repeatCount="indefinite"
                  />
                </circle>
              </g>

              {/* Data particles - multiple layers for depth */}
              <g className="opacity-30">
                {/* Fast particles */}
                <circle cx="5%" cy="30%" r="2" fill="#8b5cf6">
                  <animate
                    attributeName="cx"
                    from="5%"
                    to="95%"
                    dur="12s"
                    repeatCount="indefinite"
                  />
                  <animate
                    attributeName="opacity"
                    values="0; 1; 1; 0"
                    keyTimes="0; 0.1; 0.9; 1"
                    dur="12s"
                    repeatCount="indefinite"
                  />
                </circle>
                <circle cx="10%" cy="50%" r="2.5" fill="#ec4899">
                  <animate
                    attributeName="cx"
                    from="10%"
                    to="100%"
                    dur="10s"
                    repeatCount="indefinite"
                  />
                  <animate
                    attributeName="opacity"
                    values="0; 1; 1; 0"
                    keyTimes="0; 0.1; 0.9; 1"
                    dur="10s"
                    repeatCount="indefinite"
                  />
                </circle>
                <circle cx="0%" cy="70%" r="2" fill="#06b6d4">
                  <animate
                    attributeName="cx"
                    from="0%"
                    to="90%"
                    dur="14s"
                    repeatCount="indefinite"
                  />
                  <animate
                    attributeName="opacity"
                    values="0; 1; 1; 0"
                    keyTimes="0; 0.1; 0.9; 1"
                    dur="14s"
                    repeatCount="indefinite"
                  />
                </circle>

                {/* Medium speed particles */}
                <circle cx="15%" cy="40%" r="1.5" fill="#a855f7">
                  <animate
                    attributeName="cx"
                    from="15%"
                    to="105%"
                    dur="16s"
                    repeatCount="indefinite"
                  />
                  <animate
                    attributeName="opacity"
                    values="0; 1; 1; 0"
                    keyTimes="0; 0.15; 0.85; 1"
                    dur="16s"
                    repeatCount="indefinite"
                  />
                </circle>
                <circle cx="8%" cy="65%" r="1.8" fill="#f59e0b">
                  <animate
                    attributeName="cx"
                    from="8%"
                    to="98%"
                    dur="15s"
                    repeatCount="indefinite"
                  />
                  <animate
                    attributeName="opacity"
                    values="0; 1; 1; 0"
                    keyTimes="0; 0.15; 0.85; 1"
                    dur="15s"
                    repeatCount="indefinite"
                  />
                </circle>

                {/* Slow particles */}
                <circle cx="20%" cy="35%" r="1" fill="#3b82f6">
                  <animate
                    attributeName="cx"
                    from="20%"
                    to="110%"
                    dur="20s"
                    repeatCount="indefinite"
                  />
                  <animate
                    attributeName="opacity"
                    values="0; 1; 1; 0"
                    keyTimes="0; 0.2; 0.8; 1"
                    dur="20s"
                    repeatCount="indefinite"
                  />
                </circle>
              </g>

              {/* Geometric shapes - subtle background elements */}
              <g className="opacity-10" filter="url(#softBlur)">
                <polygon points="100,100 150,50 200,100 150,150" fill="#8b5cf6">
                  <animateTransform
                    attributeName="transform"
                    type="rotate"
                    from="0 150 100"
                    to="360 150 100"
                    dur="40s"
                    repeatCount="indefinite"
                  />
                </polygon>
                <polygon
                  points="800,600 860,550 920,600 860,650"
                  fill="#ec4899"
                >
                  <animateTransform
                    attributeName="transform"
                    type="rotate"
                    from="0 860 600"
                    to="-360 860 600"
                    dur="35s"
                    repeatCount="indefinite"
                  />
                </polygon>
                <rect
                  x="400"
                  y="200"
                  width="80"
                  height="80"
                  fill="#06b6d4"
                  rx="10"
                >
                  <animateTransform
                    attributeName="transform"
                    type="rotate"
                    from="0 440 240"
                    to="360 440 240"
                    dur="30s"
                    repeatCount="indefinite"
                  />
                </rect>
              </g>

              {/* Subtle grid */}
              <pattern
                id="grid"
                width="50"
                height="50"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M 50 0 L 0 0 0 50"
                  fill="none"
                  stroke="#8b5cf6"
                  strokeWidth="0.5"
                  opacity="0.08"
                />
              </pattern>
              <rect width="100%" height="100%" fill="url(#grid)" />
            </svg>
          </div>
          {/* Gradient overlays */}
          <div
            className="absolute inset-0 bg-gradient-to-b from-gray-950/60 via-gray-950/40 to-gray-950/90"
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-gray-950/50 via-transparent to-gray-950/50"
            aria-hidden="true"
          />

          {/* Content goes to client component for motion */}
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex flex-col items-center text-center z-10">
            <GenAITrainingsHero />
          </div>
        </section>
        {/* Stats Section - Why GenAI */}
        <section className="py-24 bg-gray-50 dark:bg-gray-950">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <GenAITrainingsClient
              headerContent={
                <div className="text-center max-w-3xl mx-auto mb-16">
                  <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900 dark:text-white">
                    Why{" "}
                    <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                      GenAI?
                    </span>
                  </h2>
                  <p className="mt-4 text-lg md:text-xl text-gray-600 dark:text-gray-400">
                    The numbers speak for themselves
                  </p>
                </div>
              }
              stats={[
                {
                  stat: "$4.4T",
                  label: "Economic Gain",
                  desc: "Projected annual gains to the global economy",
                  icon: "TrendingUp",
                },
                {
                  stat: "+25%",
                  label: "Productivity Boost",
                  desc: "Increased employee productivity with GenAI copilots",
                  icon: "Zap",
                },
                {
                  stat: "90%",
                  label: "Time Reduction",
                  desc: "Reduced document drafting and research time",
                  icon: "BarChart3",
                },
                {
                  stat: "20–30%",
                  label: "Higher Conversion",
                  desc: "Sales teams using GenAI-generated pitches",
                  icon: "Users",
                },
              ]}
            />
          </div>
        </section>
        {/* Why Now — premium & visible backgrounds */}

        <section className="relative w-full py-28 lg:py-36 overflow-hidden bg-[#F8F6FB]">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 relative">
            <div className="grid lg:grid-cols-12 gap-12 items-center">
              {/* Left text */}
              <div className="lg:col-span-6">
                <h2 className="text-4xl text-center sm:text-start lg:text-start md:text-5xl font-bold mb-4 text-gray-900 dark:text-white">
                  Why{" "}
                  <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                    now?
                  </span>
                </h2>

                <p className="max-w-xl text-lg md:text-xl text-[#5B5676] mb-8 text-center sm:text-start lg:text-start ">
                  AI adoption is accelerating. Teams are experimenting now, but
                  without structure and guidance, it’s inefficient and risky.
                </p>

                <ul className="space-y-5">
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-6 h-6 text-[#6C4BBF] flex-shrink-0 mt-1" />
                    <span className="text-[#423B61] text-base md:text-lg">
                      <strong>
                        Employees are already experimenting with AI
                      </strong>{" "}
                      — often in unstructured, inefficient, or risky ways.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-6 h-6 text-[#6C4BBF] flex-shrink-0 mt-1" />
                    <span className="text-[#423B61] text-base md:text-lg">
                      <strong>Without guidance,</strong> teams waste hours on
                      trial-and-error and risk compliance or quality issues.
                    </span>
                  </li>
                </ul>
              </div>

              {/* Right side card */}
              <div className="lg:col-span-6 relative">
                <div className="relative backdrop-blur-xl bg-white rounded-3xl p-10 border border-[#E5E0F4] shadow-lg overflow-hidden">
                  {/* Soft accent circles */}
                  <div className="absolute -top-14 -right-14 w-40 h-40 bg-[#B8A6E4]/30 rounded-full blur-3xl opacity-70" />
                  <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[340px] h-[180px] rounded-t-full bg-[#E4DDF9] blur-2xl opacity-60" />

                  <h3 className="text-2xl md:text-3xl font-bold text-[#3B2A6F] mb-6">
                    Structured training helps teams:
                  </h3>
                  <ul className="space-y-4 text-[#4B4475]">
                    {[
                      "Save time on routine tasks (reports, dashboards, presentations)",
                      "Work smarter with data-driven insights and storytelling",
                      "Adopt AI safely with guardrails for compliance and accuracy",
                    ].map((item, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <ArrowRight className="w-5 h-5 text-[#6C4BBF] mt-1 flex-shrink-0" />
                        <span className="text-sm md:text-base">{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8 pt-6 border-t border-[#D9D3ED]">
                    <p className="text-base md:text-lg font-semibold text-[#3B2A6F] text-center">
                      Companies that act early build a workforce that’s
                      confident, productive, and future-ready.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Skill + Adoption Gap */}
        <section className="relative py-32 overflow-hidden bg-gradient-to-br from-gray-50 via-white to-gray-100 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950">
          {/* Ambient glow lights */}
          <div className="absolute inset-0 -z-10">
            <div className="absolute top-[-10%] left-[5%] w-[600px] h-[600px] bg-[radial-gradient(circle_at_center,rgba(255,182,193,0.25)_0%,transparent_70%)] blur-3xl" />
            <div className="absolute bottom-[-10%] right-[5%] w-[700px] h-[700px] bg-[radial-gradient(circle_at_center,rgba(255,215,0,0.25)_0%,transparent_70%)] blur-3xl" />
          </div>

          <div className="max-w-6xl mx-auto px-6 text-center">
            <h2 className="text-5xl sm:text-6xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-gray-700 to-gray-400 dark:from-gray-100 dark:via-gray-300 dark:to-gray-500">
              The Skill + Adoption Gap
            </h2>
            <div className="mt-20 grid md:grid-cols-2 gap-10">
              {/* Knowledge Gap Card */}
              <div className="relative group p-[1px] rounded-3xl bg-gradient-to-br from-pink-500/70 via-transparent to-transparent transition-all duration-700">
                <div className="relative h-full rounded-3xl bg-white/80 dark:bg-gray-900/50 backdrop-blur-xl p-10 shadow-[0_0_40px_rgba(0,0,0,0.05)] border border-white/20 transform transition-all duration-500 group-hover:scale-[1.02] group-hover:shadow-[0_0_60px_rgba(255,105,180,0.3)]">
                  <div className="absolute -top-8 left-10">
                    <div className="w-16 h-16 rounded-2xl bg-pink-100 dark:bg-pink-900/30 flex items-center justify-center shadow-lg">
                      <Brain className="w-8 h-8 text-pink-600 dark:text-pink-400" />
                    </div>
                  </div>
                  <div className="pt-10 text-left">
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                      Knowledge Gap
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 text-lg leading-relaxed">
                      Teams understand{" "}
                      <span className="font-medium text-gray-900 dark:text-white">
                        AI’s potential
                      </span>{" "}
                      but lack structured frameworks for responsible, effective,
                      and scalable use.
                    </p>
                  </div>
                </div>
              </div>

              {/* Adoption Gap Card */}
              <div className="relative group p-[1px] rounded-3xl bg-gradient-to-br from-orange-400/70 via-transparent to-transparent transition-all duration-700">
                <div className="relative h-full rounded-3xl bg-white/80 dark:bg-gray-900/50 backdrop-blur-xl p-10 shadow-[0_0_40px_rgba(0,0,0,0.05)] border border-white/20 transform transition-all duration-500 group-hover:scale-[1.02] group-hover:shadow-[0_0_60px_rgba(255,165,0,0.3)]">
                  <div className="absolute -top-8 left-10">
                    <div className="w-16 h-16 rounded-2xl bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center shadow-lg">
                      <Users className="w-8 h-8 text-orange-600 dark:text-orange-400" />
                    </div>
                  </div>
                  <div className="pt-10 text-left">
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                      Adoption Gap
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 text-lg leading-relaxed">
                      Even with access to AI tools, teams struggle to{" "}
                      <span className="font-medium text-gray-900 dark:text-white">
                        integrate
                      </span>{" "}
                      them meaningfully into workflows and decision-making.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Callout below cards */}
            <div className="mt-20">
              <p className="inline-block text-xl sm:text-2xl font-semibold text-gray-900 dark:text-white px-10 py-6 rounded-3xl bg-white/60 dark:bg-gray-800/40 backdrop-blur-xl shadow-xl border border-white/20">
                Training must be{" "}
                <span className="text-pink-600 dark:text-pink-400 font-bold">
                  contextual
                </span>
                ,{" "}
                <span className="text-orange-600 dark:text-orange-400 font-bold">
                  hands-on
                </span>
                , and{" "}
                <span className="text-gray-900 dark:text-white font-bold">
                  continuous
                </span>
                .
              </p>
            </div>
          </div>
        </section>

        {/* Our Solution */}
        <section
  className="relative py-28 bg-gradient-to-b from-white via-gray-50 to-white overflow-hidden"
  id="ourSolution"
>
  {/* Decorative background accents */}
  <div className="absolute inset-0 -z-10">
    <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl" />
    <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-accent/5 rounded-full blur-3xl" />
  </div>

  <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
    <GenAITrainingsClient
      headerContent={
        <>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-foreground-dark mb-6">
            Our Solution:{" "}
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              GenAI Trainings
            </span>
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            From foundations to real-world prototypes — customized for your team.
          </p>
        </>
      }
      solutions={[
        {
          icon: "Lightbulb",
          title: "Role-Relevant Use Cases",
          desc: "Practical applications that seamlessly integrate into your team’s daily workflows.",
        },
        {
          icon: "Code",
          title: "Hands-On Learning",
          desc: "Engaging labs, guided playbooks, and a build-while-you-learn approach.",
        },
        {
          icon: "Users",
          title: "Customization",
          desc: "Tailored programs for your industry, experience, and AI maturity level.",
          // 👇 spans 2 columns on mobile, back to 1 on larger screens
          className: "col-span-2 sm:col-span-1 mx-auto",
        },
      ]}
    />
  </div>
</section>

        {/* Curriculum Overview */}
        <section
          id="curriculum"
          className="py-20 bg-background-light relative overflow-hidden"
        >
          {/* Background decorative elements */}
          <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 via-blue-500/5 to-pink-500/5" />
          <div className="absolute top-0 left-0 w-full h-full opacity-30">
            <div className="absolute top-20 left-10 w-72 h-72 bg-purple-500/20 rounded-full blur-3xl animate-pulse" />
            <div
              className="absolute bottom-20 right-10 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse"
              style={{ animationDelay: "1s" }}
            />
            <div
              className="absolute top-1/2 left-1/2 w-80 h-80 bg-pink-500/20 rounded-full blur-3xl animate-pulse"
              style={{ animationDelay: "2s" }}
            />
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <GenAITrainingsClient
              headerContent={
                <>
                  <h2 className="text-3xl md:text-4xl lg:text-5xl text-center lg:text-center font-bold mb-4 text-foreground-dark">
                    What They Will Learn
                  </h2>
                  <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-center">
                    From foundational concepts to advanced application
                    development
                  </p>
                </>
              }
              curriculum={[
                {
                  num: "1",
                  title: "GenAI Foundations & Prompting Skills",
                  color: "from-teal-600 to-cyan-500",
                  icon: "Sparkles",
                },
                {
                  num: "2",
                  title: "Data-Driven Insights: Basics of Data Presentation",
                  color: "from-teal-600 to-cyan-500",
                  icon: "PieChart",
                },
                {
                  num: "3",
                  title: "Building Apps – Basics (without AI)",
                  color: "from-teal-600 to-cyan-500",
                  icon: "Blocks",
                },
                {
                  num: "4",
                  title: "GenAI for Dashboards & Reporting",
                  color: "from-teal-600 to-cyan-500",
                  icon: "LineChart",
                },
                {
                  num: "5",
                  title: "Vibe-Coding: Build Custom GenAI Apps",
                  color: "from-teal-600 to-cyan-500",
                  icon: "Code",
                },
                {
                  num: "6",
                  title: "Workflow Analysis & Automation",
                  color: "from-teal-600 to-cyan-500",
                  icon: "Workflow",
                },
              ]}
            />
          </div>
        </section>

        {/* 3-Day Journey */}
        <section className="relative py-24 md:py-32 overflow-hidden bg-gradient-to-br from-gray-50 via-white to-gray-100">
          {/* Animated background gradient blobs */}
          <div className="absolute inset-0 -z-10">
            <div
              className="absolute top-[-5%] left-[-5%] w-[400px] md:w-[600px] h-[400px] md:h-[600px] rounded-full 
                    bg-gradient-to-tr from-purple-400/80 to-pink-400/80 blur-[60px] animate-[pulse_6s_ease-in-out_infinite]"
            />
            <div
              className="absolute top-[30%] left-[50%] -translate-x-1/2 w-[500px] md:w-[700px] h-[500px] md:h-[700px] 
                    rounded-full bg-gradient-to-tr from-indigo-400/70 to-blue-400/60 blur-[80px] animate-[pulse_8s_ease-in-out_infinite]"
            />
            <div
              className="absolute bottom-[-5%] right-[-5%] w-[400px] md:w-[600px] h-[400px] md:h-[600px] 
                    rounded-full bg-gradient-to-tr from-cyan-400/80 to-teal-400/80 blur-[60px] animate-[pulse_10s_ease-in-out_infinite]"
            />
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
            <h2
              className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-extrabold mb-4 
             text-gray-900 dark:text-white leading-snug sm:leading-tight"
            >
              Your AI Journey in{" "}
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                3 Days
              </span>
            </h2>

            <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
              From foundations to real-world prototypes — can be customized for
              your team
            </p>
          </div>

          <div className="mt-16 md:mt-20 relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <GenAITrainingsClient
              journey={[
                {
                  day: "Day 1",
                  theme: "Foundations & Problem Solving Fundamentals",
                  focus:
                    "Basics of LLMs & AI · Prompting essentials · Business problem framing · Product thinking · Defining userflows",
                  outcomes:
                    "Understand GenAI fundamentals · Write effective prompts · Frame problems like a business head + product manager combined",
                  color: "from-purple-500 to-pink-500",
                },
                {
                  day: "Day 2",
                  theme: "Storytelling & Data Insights",
                  focus:
                    "Storytelling & visualization · Segmentation & gap analysis · Dashboards & alerts",
                  outcomes:
                    "Turn data into insights · Build clear narratives · Spot gaps & automate reporting",
                  color: "from-blue-500 to-purple-500",
                },
                {
                  day: "Day 3",
                  theme: "Vibe-coding & Prototyping",
                  focus:
                    "Vibe-coding & automation · Teams build apps & give demos",
                  outcomes:
                    "Prototype simple AI apps · Experience no/low-code automation · Commit to applying skills (30-60-90 plan)",
                  color: "from-green-500 to-teal-500",
                },
              ]}
            />
          </div>
        </section>

        {/* Learning Outcomes */}
        <section className="py-20 bg-background-light relative overflow-hidden">
          {/* Background decorative elements */}
          <div className="absolute inset-0 opacity-30">
            <div className="absolute top-10 right-20 w-64 h-64 bg-blue-400/10 rounded-full blur-3xl" />
            <div className="absolute bottom-20 left-10 w-80 h-80 bg-purple-400/10 rounded-full blur-3xl" />
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <GenAITrainingsClient
              headerContent={
                <>
                  <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-center text-foreground-dark">
                    What They Will Be Able To Do
                  </h2>
                  <p className="text-xl text-center text-muted-foreground max-w-3xl mx-auto">
                    From foundational concepts to advanced application
                    development
                  </p>
                </>
              }
              outcomes={[
                {
                  title: "Master Prompting Techniques",
                  desc: "Gain expertise in leveraging GenAI fundamentals to craft effective prompts, ensuring optimal outputs from AI models for various business needs.",
                  icon: "Brain",
                },
                {
                  title: "Generate Actionable Insights",
                  desc: "Learn to apply AI to enterprise tools like CRMs, emails, and reports, transforming raw data into practical and strategic insights.",
                  icon: "BarChart3",
                },
                {
                  title: "Extract Key Insights from Data",
                  desc: "Utilize AI-powered tools to quickly analyze complex datasets, identifying critical information and trends in minutes, not hours.",
                  icon: "TrendingUp",
                },
                {
                  title: "Vibe-Code Basic Apps",
                  desc: "Develop the skill of 'vibe-coding' to rapidly prototype and build custom GenAI-powered applications tailored for specific organizational use cases.",
                  icon: "Code",
                },
              ]}
            />
          </div>
        </section>
        {/* Industries Section */}
        <section className="py-20 bg-gradient-to-b from-white to-gray-50 relative overflow-hidden">
          {/* Background decorative elements */}
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-20 left-10 w-96 h-96 bg-purple-300/30 rounded-full blur-3xl" />
            <div className="absolute bottom-10 right-20 w-80 h-80 bg-blue-300/30 rounded-full blur-3xl" />
          </div>

          {/* Subtle grid pattern */}
          <div
            className="absolute inset-0 opacity-5"
            style={{
              backgroundImage:
                "linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)",
              backgroundSize: "50px 50px",
            }}
          />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <GenAITrainingsClient
              headerContent={
                <>
                  <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-center mb-4 text-foreground-dark">
                    For Teams Across Industries & Functions
                  </h2>
                  <p className="text-lg text-muted-foreground mt-4 max-w-2xl mx-auto">
                    The use-cases and flow are indicative and can be customized
                    for your teams
                  </p>
                </>
              }
              industries={[
                {
                  industry: "Pharma",
                  use: "MLR-safe content, HCP coaching dashboards",
                  icon: "Pill",
                  color: "from-blue-500 to-cyan-500",
                },
                {
                  industry: "Energy",
                  use: "Smart quoting, performance dashboards",
                  icon: "Zap",
                  color: "from-yellow-500 to-orange-500",
                },
                {
                  industry: "Customer Support",
                  use: "AI chatbots, sentiment analysis, knowledge-base automation",
                  icon: "Headphones",
                  color: "from-green-500 to-emerald-500",
                },
                {
                  industry: "Manufacturing",
                  use: "Quality review, production log analysis",
                  icon: "Factory",
                  color: "from-gray-600 to-slate-700",
                },
                {
                  industry: "Real Estate",
                  use: "Market intelligence bots, proposal automation",
                  icon: "Home",
                  color: "from-indigo-500 to-blue-500",
                },
                {
                  industry: "CPG",
                  use: "AI dashboards for distributor performance, outlet segmentation, beat optimization",
                  icon: "ShoppingCart",
                  color: "from-purple-500 to-pink-500",
                },
                {
                  industry: "Education",
                  use: "AI learning paths, student engagement",
                  icon: "GraduationCap",
                  color: "from-teal-500 to-cyan-500",
                },
                {
                  industry: "Industry Agnostic",
                  use: "CRM insights, KPI dashboards, compliance-safe reporting",
                  icon: "Globe",
                  color: "from-violet-500 to-purple-500",
                },
                {
                  industry: "Sales Teams",
                  use: "Lead prioritization, AI-crafted pitches, real-time CRM insights, performance dashboards",
                  icon: "Target",
                  color: "from-red-500 to-rose-500",
                },
              ]}
            />
          </div>
        </section>
        {/* Trainer Section */}
        <section className="py-32 bg-[#F8FAFC] relative overflow-hidden">
          {/* Subtle grid background */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:64px_64px]"></div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
            {/* Minimalist Header */}
            <div className="max-w-3xl mb-14">
              <p className="text-sm font-semibold text-[#3B82F6] tracking-wide uppercase mb-4">
                Meet Your Instructor
              </p>
              <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold text-[#1E293B]  tracking-tight">
                Nimit Kathuria
              </h2>
              {/* <p className="text-xl text-[#64748B] leading-relaxed">
            Nimit Kathuria brings real-world experience and academic rigor to help you master GenAI for business impact.
          </p> */}
            </div>

            {/* Main Content Grid */}
            <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              {/* Left Column - Image */}
              <div className="lg:col-span-5">
                <div className="sticky top-8">
                  <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-gradient-to-br from-[#3B82F6]/10 to-[#3B82F6]/5 mb-6">
                    <Image
                      src="/trainer-nimit.jpg"
                      alt="Nimit Kathuria - GenAI Trainer"
                      fill
                      className="object-cover rounded-2xl"
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 40vw"
                      priority
                    />

                    {/* Overlay badge */}
                    <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-sm rounded-xl p-5 shadow-xl border               border-[#E2E8F0]">
                      <p className="text-[#1E293B] font-bold mb-1">
                        ISB Graduate
                      </p>
                      <p className="text-sm text-[#64748B]">
                        14+ years in Digital & Marketing
                      </p>
                    </div>
                  </div>

                  {/* Quote */}
                  <div className="bg-white rounded-xl p-6 border-l-4 border-[#3B82F6] shadow-lg">
                    <p className="text-[#64748B] italic leading-relaxed">
                      "Teaching is both a skillset and a personal passion. I
                      believe in making complex concepts accessible and
                      immediately actionable."
                    </p>
                    <p className="text-sm font-semibold text-[#1E293B] mt-3">
                      — Nimit Kathuria
                    </p>
                  </div>
                </div>
              </div>

              {/* Right Column - Content */}
              <div className="lg:col-span-7 space-y-12">
                {/* Academic Background */}
                <div>
                  <h3 className="text-3xl font-bold text-[#1E293B] mb-6">
                    Educator & Practitioner
                  </h3>
                  <div className="space-y-4">
                    <div className="flex items-center gap-4 group">
                      <div className="flex-shrink-0 w-12 h-12 bg-[#3B82F6]/10 rounded-lg flex items-center justify-center mt-1">
                        <CheckCircle className="w-6 h-6 text-[#3B82F6]" />
                      </div>
                      <div>
                        <h4 className="text-lg font-semibold text-[#1E293B] mb-1">
                          ISB Graduate
                        </h4>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 group">
                      <div className="flex-shrink-0 w-12 h-12 bg-[#3B82F6]/10 rounded-lg flex items-center justify-center mt-1">
                        <CheckCircle className="w-6 h-6 text-[#3B82F6]" />
                      </div>
                      <div>
                        <h4 className="text-lg font-semibold text-[#1E293B] mb-1">
                          Visiting Faculty at Jai Hind College (Brand
                          Management, Marketing)
                        </h4>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 group">
                      <div className="flex-shrink-0 w-12 h-12 bg-[#3B82F6]/10 rounded-lg flex items-center justify-center mt-1">
                        <CheckCircle className="w-6 h-6 text-[#3B82F6]" />
                      </div>
                      <div>
                        <h4 className="text-lg font-semibold text-[#1E293B] mb-1">
                          Guest Lecturer at XLRI, SDA Bocconi, and other
                          B-schools
                        </h4>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 group">
                      <div className="flex-shrink-0 w-12 h-12 bg-[#3B82F6]/10 rounded-lg flex items-center justify-center mt-1">
                        <CheckCircle className="w-6 h-6 text-[#3B82F6]" />
                      </div>
                      <div>
                        <h4 className="text-lg font-semibold text-[#1E293B] mb-1">
                          Corporate trainer for AI adoption, marketing
                          effectiveness, and digital transformation
                        </h4>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Divider */}
                <div className="border-t border-[#E2E8F0]"></div>

                {/* Industry Experience */}
                <div>
                  <h3 className="text-3xl font-bold text-[#1E293B] mb-6">
                    Industry Experience
                  </h3>

                  {/* Stats Bar */}
                  <div className="grid grid-cols-3 gap-4 mb-8 p-6 bg-white rounded-xl shadow-lg border border-[#E2E8F0]">
                    <div className="text-center">
                      <div className="text-4xl font-bold text-[#3B82F6] mb-1">
                        14+
                      </div>
                      <div className="text-sm text-[#64748B]">Years</div>
                    </div>
                    <div className="text-center border-x border-[#E2E8F0]">
                      <div className="text-4xl font-bold text-[#3B82F6] mb-1">
                        6
                      </div>
                      <div className="text-sm text-[#64748B]">Industries</div>
                    </div>
                    <div className="text-center">
                      <div className="text-4xl font-bold text-[#3B82F6] mb-1">
                        100+
                      </div>
                      <div className="text-sm text-[#64748B]">Companies</div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center gap-4">
                      <div className="flex-shrink-0 w-12 h-12 bg-[#3B82F6]/10 rounded-lg flex items-center justify-center mt-1">
                        <CheckCircle className="w-6 h-6 text-[#3B82F6]" />
                      </div>
                      <div>
                        <h4 className="text-lg font-semibold text-[#1E293B] mb-1">
                          14+ years of Digital and Marketing experience across
                          BFSI, Health, Consumer, Research, Advertising, and
                          SaaS
                        </h4>
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      <div className="flex-shrink-0 w-12 h-12 bg-[#3B82F6]/10 rounded-lg flex items-center justify-center mt-1">
                        <CheckCircle className="w-6 h-6 text-[#3B82F6]" />
                      </div>
                      <div>
                        <h4 className="text-lg font-semibold text-[#1E293B] mb-1">
                          Delivered GenAI training & bootcamps for corporates,
                          startups, and industry bodies
                        </h4>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* Past Training Photos */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <GenAITrainingsClient
              headerContent={
                <>
                  <h2 className="text-3xl text-center md:text-4xl lg:text-5xl font-bold mb-4 text-foreground-dark">
                    See Our Training in Action
                  </h2>
                  <p className="text-xl text-center text-muted-foreground mb-10 max-w-3xl mx-auto">
                    Real workshops, real teams, real transformation
                  </p>
                </>
              }
              photos={[
                {
                  src: "/training-session-1.jpg",
                  alt: "GenAI Training Workshop Session 1",
                },
                {
                  src: "/training-session-2.jpg",
                  alt: "GenAI Training Workshop Session 2",
                },
                {
                  src: "/training-session-3.jpg",
                  alt: "Hands-on AI Training Session",
                },
                {
                  src: "/training-session-4.jpg",
                  alt: "Team Collaboration in GenAI Workshop",
                },
              ]}
            />
          </div>
        </section>
        {/* Social Proof Stats */}
        <section className="py-24 md:py-32 bg-white dark:bg-gray-50 overflow-hidden relative">
  {/* Subtle, abstract shape for modern interest */}
  <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-white via-white to-primary/5 opacity-80"></div>

  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
    <GenAITrainingsClient
      headerContent={
        <>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-5 text-center text-gray-900 tracking-tight">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-blue-600">
              Proven Results
            </span>{" "}
            from Past Trainings
          </h2>
          <p className="text-lg md:text-xl text-center text-gray-500 mb-20 max-w-4xl mx-auto">
            Real feedback and measurable success from participants who've
            experienced our cutting-edge training programs.
          </p>
        </>
      }
      stats={[
        {
          stat: "90%",
          label: "Role Relevance",
          desc: "Found training directly applicable to professional responsibilities",
          icon: "CheckCircle",
          // The color property is no longer used for the card's visual design,
          // but kept here for data structure consistency.
          color: "from-green-500 to-emerald-600",
        },
        {
          stat: "94%",
          label: "Satisfaction Score",
          desc: "High marks for clarity and hands-on approach",
          icon: "ThumbsUp",
          color: "from-blue-500 to-indigo-600",
        },
        {
          stat: "88%",
          label: "Recommendation Rate",
          desc: "Eager to recommend our programs to peers",
          icon: "Award",
          color: "from-purple-500 to-pink-600",
        },
        {
          stat: "4.8/5",
          label: "Instructor Quality",
          desc: "Overall rating for expertise and presentation skills",
          icon: "Star",
          color: "from-amber-500 to-orange-600",
        },
      ]}
    />
  </div>
</section>
        {/* Testimonials */}
        <section className="py-20 bg-background-light">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <GenAITrainingsClient
              headerContent={
                <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center text-foreground-dark">
                  Voice of Participants
                </h2>
              }
              testimonials={[
                {
                  stars: 4,
                  text: '"We recently had a 3-day Advanced AI training with Nimit Kathuria, and we were very impressed with the depth of knowledge and expertise he brought into the sessions. His content and subject command were truly valuable for the participants. It was a very positive learning experience, and we would be glad to explore more sessions with him in the future."',
                  cols: 2,
                },
                {
                  stars: 5,
                  text: '"This training made me realize I can create dashboards and reports in minutes instead of hours. It will transform how I approach my work."',
                  cols: 1,
                },
                {
                  stars: 4.5,
                  text: '"Very good and great trainer - energetic, patient, and always willing to help. Everyone, from newbies to experienced participants, walked away with real value."',
                  cols: 3,
                },
              ]}
            />
          </div>
        </section>
        {/* Next Steps */}
        <section className="py-16 bg-white">
  <div className="max-w-5xl mx-auto px-4 sm:px-8 lg:px-16">
    <GenAITrainingsClient
      headerContent={
        <h2 className="text-4xl md:text-5xl font-extrabold mb-12 text-center text-foreground-dark">
          Next Steps – Start Your AI Transformation
        </h2>
      }
      steps={[
        {
          step: "1",
          title: "Initial Consultation",
          desc: "Align goals and priorities",
        },
        {
          step: "2",
          title: "Pilot Cohort",
          desc: "Run a 2 or 3 day program with 15-20 employees",
        },
        {
          step: "3",
          title: "Measure ROI",
          desc: "Productivity, adoption, and quality improvement",
        },
        {
          step: "4",
          title: "Scale Organization-Wide",
          desc: "Build an AI-ready workforce",
        },
      ]}
    />
  </div>
</section>

        {/* CTA Section */}
        <section
  id="contact"
  className="relative py-32 overflow-hidden"
>
  {/* Grayscale Background Image */}
  <div className="absolute inset-0">
    <div
      className="absolute inset-0 bg-cover bg-center grayscale brightness-[0.3]"
      style={{
        backgroundImage: "url(/training-vibes.jpg)",
      }}
      aria-hidden="true"
    />
    
    {/* Noise texture overlay */}
    <div 
      className="absolute inset-0 opacity-[0.03] mix-blend-overlay"
      style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`
      }}
    />
    
    {/* Subtle vignette */}
    <div className="absolute inset-0 bg-gradient-to-tr from-black/40 via-transparent to-black/40" />
  </div>

  {/* Floating geometric shapes */}
  <div className="absolute inset-0 overflow-hidden pointer-events-none">
    <div className="absolute top-20 left-10 w-32 h-32 border-2 border-white/10 rounded-full animate-float" />
    <div className="absolute bottom-32 right-16 w-24 h-24 border-2 border-white/10 rotate-45" style={{animationDelay: '1s'}} />
    <div className="absolute top-1/3 right-1/4 w-16 h-16 border-2 border-white/10 rounded-full animate-float" style={{animationDelay: '2s'}} />
  </div>

  {/* Content */}
  <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
    <GenAITrainingsClient
      headerContent={
        <div className="text-center space-y-8 mb-16">
          {/* Decorative line */}
          <div className="flex items-center justify-center gap-4">
            <div className="h-px w-12 bg-white/40" />
            <div className="h-1 w-1 rounded-full bg-white/60" />
            <div className="h-px w-12 bg-white/40" />
          </div>
          
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight tracking-tight">
            Ready for an Initial
            <br />
            <span className="relative inline-block mt-2">
              Consultation?
              <svg className="absolute -bottom-2 left-0 w-full" height="8" viewBox="0 0 300 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M1 5.5C50 2.5 100 1 150 1C200 1 250 2.5 299 5.5" stroke="white" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </span>
          </h2>
          
          <p className="text-xl md:text-2xl text-white/80 max-w-2xl mx-auto font-light">
            Let's make your teams AI-confident!
          </p>
        </div>
      }
      buttons={[
        {
          href: "https://calendar.app.google/Epxw9uWhx2b6YdT47",
          target: "_blank",
          rel: "noopener noreferrer",
          variant: "primary",
          text: "Set Up a Meeting",
          icon: <Calendar className="w-6 h-6" aria-hidden="true" />,
          "data-testid": "button-schedule-meeting",
          "aria-label": "Schedule a meeting with Nimit Kathuria",
        },
        {
          href: "mailto:nimit@cleershot.com",
          variant: "secondary",
          text: "Write to Us",
          icon: <Mail className="w-6 h-6" aria-hidden="true" />,
          "data-testid": "button-write-us",
          "aria-label": "Send email to nimit@cleershot.com",
        },
      ]}
      contactInfo={[
        {
          icon: <Mail className="w-5 h-5" aria-hidden="true" />,
          href: "mailto:nimit@cleershot.com",
          text: "nimit@cleershot.com",
        },
        {
          icon: <Phone className="w-5 h-5" aria-hidden="true" />,
          href: "tel:+919250107515",
          text: "+91-9250107515",
        },
      ]}
    />
  </div>
</section>
      </main>

      <Footer />
    </div>
  );
}
