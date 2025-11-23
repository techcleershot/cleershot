import GenAITrainingsClient from "@/components/genai-trainings/GenAiTrainingsClient";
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
  title: "GenAI Training for Enterprises - Transform Your Teams | Clearshot",
  description:
    "Transform your workforce with enterprise GenAI training. 3-day hands-on program covering AI fundamentals, no-code tools, and real-world applications. 90% role relevance, 94% satisfaction rate.",
  openGraph: {
    title: "GenAI Training for Enterprises - Clearshot",
    description:
      "Transform your workforce with enterprise GenAI training. 3-day hands-on program covering AI fundamentals, no-code tools, and real-world applications.",
    images: ["/training-session-1.jpg"],
    url: "/genai-trainings",
  },
  twitter: {
    card: "summary_large_image",
    title: "GenAI Training for Enterprises - Clearshot",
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
        {/* <section className="relative min-h-[85vh] flex items-center overflow-hidden pt-24 pb-16 md:pt-32 md:pb-20">
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(135deg, hsl(271, 91%, 15%) 0%, hsl(230, 20%, 8%) 50%, hsl(240, 15%, 12%) 100%)",
            }}
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 opacity-5"
            style={{
              backgroundImage:
                'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%239C92AC\' fill-opacity=\'1\'%3E%3Cpath d=\'m36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")',
              backgroundSize: "60px 60px",
            }}
            aria-hidden="true"
          />
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <GenAITrainingsClient
              headerContent={
                <>
                  <span className="inline-flex items-center px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium">
                    <Brain className="w-4 h-4 mr-2" aria-hidden="true" />
                    GenAI Trainings by Clearshot
                  </span>
                  <h1
                    className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    Bridging the AI Skills Gap
                  </h1>
                  <p className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto mb-12 leading-relaxed">
                    Transform your workforce into AI-enabled teams with structured, hands-on training that delivers real results
                  </p>
                </>
              }
              buttons={[
                {
                  variant: "primary",
                  text: "Get Started",
                  icon: <ArrowRight className="ml-2 w-5 h-5" aria-hidden="true" />,
                  "data-testid": "button-get-started",
                  "aria-label": "Get started with GenAI training",
                },
                {
                  variant: "outline",
                  text: "View Curriculum",
                  "data-testid": "button-view-curriculum",
                  "aria-label": "View training curriculum",
                },
              ]}
              scrollTargets={["contact", "curriculum"]}
            />
          </div>
        </section> */}
        <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden pt-24 pb-16 md:pt-32 md:pb-20" id="hero">
          {/* Background gradient */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(135deg, hsl(271, 91%, 15%) 0%, hsl(230, 20%, 8%) 50%, hsl(240, 15%, 12%) 100%)",
            }}
            aria-hidden="true"
          />

          {/* Background pattern */}
          <div
            className="absolute inset-0 opacity-5"
            style={{
              backgroundImage:
                "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%239C92AC' fill-opacity='1'%3E%3Cpath d='m36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")",
              backgroundSize: "60px 60px",
            }}
            aria-hidden="true"
          />

          {/* Content */}
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex flex-col items-center text-center">
            <GenAITrainingsClient
              headerContent={
                <>
                  <span className="inline-flex items-center px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-4">
                    <Brain className="w-4 h-4 mr-2" aria-hidden="true" />
                    GenAI Trainings by Clearshot
                  </span>

                  <h1
                    className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    Bridging the AI Skills Gap
                  </h1>

                  <p className="text-lg md:text-xl lg:text-2xl text-gray-300 max-w-3xl mx-auto mb-6 leading-relaxed">
                    Transform your workforce into AI-enabled teams with
                    structured, hands-on training that delivers real results
                  </p>

                  {/* Buttons aligned properly */}
                  <div className="flex flex-col sm:flex-row gap-4 justify-center mt-6">
                    <button
                      className="flex items-center justify-center px-6 py-3 bg-primary text-white font-semibold rounded-md hover:bg-primary-dark transition"
                      data-testid="button-get-started"
                      aria-label="Get started with GenAI training"
                    >
                      Get Started
                      <ArrowRight className="ml-2 w-5 h-5" aria-hidden="true" />
                    </button>

                    <button
                      className="px-6 py-3 border border-white text-white font-semibold rounded-md hover:bg-white hover:text-primary transition"
                      data-testid="button-view-curriculum"
                      aria-label="View training curriculum"
                    >
                      View Curriculum
                    </button>
                  </div>
                </>
              }
              scrollTargets={["contact", "curriculum"]}
            />
          </div>
        </section>

        {/* Stats Section - Why GenAI */}
        {/* <section className="py-20 bg-background-light">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <GenAITrainingsClient
              headerContent={
                <>
                  <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-foreground-dark">
                    Why GenAI?
                  </h2>
                  <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                    The numbers speak for themselves
                  </p>
                </>
              }
              stats={[
                { stat: "$4.4T", label: "Economic Gain", desc: "Projected annual gains to the global economy", icon: TrendingUp },
                { stat: "+25%", label: "Productivity Boost", desc: "Increased employee productivity with GenAI copilots", icon: Zap },
                { stat: "90%", label: "Time Reduction", desc: "Reduced document drafting and research time", icon: BarChart3 },
                { stat: "20-30%", label: "Higher Conversion", desc: "Sales teams using GenAI-generated pitches", icon: Users },
              ]}
            />
          </div>
        </section> */}
{/* 
        <section className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <GenAITrainingsClient
              headerContent={
                <>
                  <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-gray-900">
                    Why GenAI?
                  </h2>
                  <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                    The numbers speak for themselves
                  </p>
                </>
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
                  desc: "Increased employee productivity with GenAI      copilots",
                  icon: "Zap",
                },
                {
                  stat: "90%",
                  label: "Time Reduction",
                  desc: "Reduced document drafting and research time",
                  icon: "BarChart3",
                },
                {
                  stat: "20-30%",
                  label: "Higher Conversion",
                  desc: "Sales teams using GenAI-generated pitches",
                  icon: "Users",
                },
              ]}
            />
          </div>
        </section> */}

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


        {/* Why Now Section */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <GenAITrainingsClient
                headerContent={
                  <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 text-foreground-dark">
                    Why Now?
                  </h2>
                }
                listItems={[
                  {
                    icon: (
                      <CheckCircle
                        className="w-5 h-5 text-primary"
                        aria-hidden="true"
                      />
                    ),
                    text: (
                      <>
                        {" "}
                        <strong>
                          Employees are already experimenting with AI
                        </strong>{" "}
                        — often in unstructured, inefficient, or even risky
                        ways,
                      </>
                    ),
                  },
                  {
                    icon: (
                      <CheckCircle
                        className="w-5 h-5 text-primary"
                        aria-hidden="true"
                      />
                    ),
                    text: (
                      <>
                        {" "}
                        <strong>Without guidance,</strong> teams waste hours on
                        trial-and-error and risk compliance breaches,
                      </>
                    ),
                  },
                ]}
              />
              <div className="bg-gradient-to-br from-primary/5 to-primary/10 rounded-3xl p-8 md:p-12 border border-primary/20">
                <h3 className="text-2xl font-bold text-foreground-dark mb-6">
                  Structured training helps teams:
                </h3>
                <ul className="space-y-4">
                  {[
                    "Save time on routine tasks (reports, dashboards, presentations)",
                    "Work smarter with data-driven insights and storytelling",
                    "Adopt AI safely with guardrails for compliance and accuracy",
                  ].map((item, index) => (
                    <li key={index} className="flex items-center gap-3">
                      <ArrowRight
                        className="w-5 h-5 text-primary flex-shrink-0 mt-1"
                        aria-hidden="true"
                      />
                      <span className="text-foreground-dark">{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-8 pt-8 border-t border-primary/20 text-center">
                  <p className="text-lg font-semibold text-primary">
                    Companies that act early will build a workforce that's
                    confident, productive, and future-ready
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Skill + Adoption Gap */}
        <section className="py-20 bg-background-light">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <GenAITrainingsClient
              headerContent={
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-12 text-center text-foreground-dark">
                  The Skill + Adoption Gap
                </h2>
              }
            />
            <div className="grid md:grid-cols-2 gap-8">
              <div
                className="bg-white rounded-2xl p-8 shadow-lg border border-border-light"
                data-testid="card-knowledge-gap"
              >
                <div className="w-16 h-16 rounded-2xl bg-red-100 flex items-center justify-center mb-6">
                  <Brain className="w-8 h-8 text-red-600" aria-hidden="true" />
                </div>
                <h3 className="text-2xl font-bold text-foreground-dark mb-4">
                  Knowledge Gap
                </h3>
                <p className="text-lg text-muted-foreground">
                  Teams lack understanding of the full extent of AI
                  capabilities, risks, and best practices.
                </p>
              </div>

              <div
                className="bg-white rounded-2xl p-8 shadow-lg border border-border-light"
                data-testid="card-adoption-gap"
              >
                <div className="w-16 h-16 rounded-2xl bg-orange-100 flex items-center justify-center mb-6">
                  <Users
                    className="w-8 h-8 text-orange-600"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="text-2xl font-bold text-foreground-dark mb-4">
                  Adoption Gap
                </h3>
                <p className="text-lg text-muted-foreground">
                  Despite tool access, employees struggle to integrate AI into
                  workflows effectively.
                </p>
              </div>
            </div>
            <GenAITrainingsClient
              statement={
                <p className="text-xl font-semibold text-foreground-dark bg-white rounded-2xl p-8 shadow-lg inline-block">
                  Organizations need structured training that's{" "}
                  <span className="text-primary">contextual</span>,{" "}
                  <span className="text-primary">hands-on</span>, and{" "}
                  <span className="text-primary">continuous</span>.
                </p>
              }
            />
          </div>
        </section>

        {/* Our Solution */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <GenAITrainingsClient
              headerContent={
                <>
                  <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-foreground-dark">
                    Our Solution: GenAI Trainings
                  </h2>
                  <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                    From foundations to real-world prototypes — customized for
                    your team
                  </p>
                </>
              }
              solutions={[
                {
                  icon: "Lightbulb",
                  title: "Role-Relevant Use Cases",
                  desc: "Practical, integrated into real workflows.",
                },
                {
                  icon: "Code",
                  title: "Hands-On Learning",
                  desc: "Labs, playbooks, and build-while-learning.",
                },
                {
                  icon: "Users",
                  title: "Customization",
                  desc: "Tailored to each industry and maturity level.",
                },
              ]}
            />
          </div>
        </section>

        {/* Curriculum Overview */}
        <section id="curriculum" className="py-20 bg-background-light">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <GenAITrainingsClient
              headerContent={
                <>
                  <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-foreground-dark">
                    What They Will Learn
                  </h2>
                  <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                    From foundational concepts to advanced application
                    development
                  </p>
                </>
              }
              curriculum={[
                {
                  num: "1",
                  title: "GenAI Foundations & Prompting Skills",
                  color: "from-purple-500 to-pink-500",
                  icon: "Sparkles",
                },
                {
                  num: "2",
                  title: "Data-Driven Insights: Basics of Data Presentation",
                  color: "from-blue-500 to-purple-500",
                  icon: "PieChart",
                },
                {
                  num: "3",
                  title: "Building Apps – Basics (without AI)",
                  color: "from-green-500 to-teal-500",
                  icon: "Blocks",
                },
                {
                  num: "4",
                  title: "GenAI for Dashboards & Reporting",
                  color: "from-orange-500 to-red-500",
                  icon: "LineChart",
                },
                {
                  num: "5",
                  title: "Vibe-Coding: Build Custom GenAI Apps",
                  color: "from-indigo-500 to-purple-500",
                  icon: "Code",
                },
                {
                  num: "6",
                  title: "Workflow Analysis & Automation",
                  color: "from-pink-500 to-rose-500",
                  icon: "Workflow",
                },
              ]}
            />
          </div>
        </section>

        {/* 3-Day Journey */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <GenAITrainingsClient
              headerContent={
                <>
                  <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-foreground-dark">
                    Your AI Journey in 3 Days
                  </h2>
                  <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                    From foundations to real-world prototypes — can be
                    customized for your team
                  </p>
                </>
              }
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
        <section className="py-20 bg-background-light">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <GenAITrainingsClient
              headerContent={
                <>
                  <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-foreground-dark">
                    What They Will Be Able To Do
                  </h2>
                  <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                    Concrete skills your team will master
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
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <GenAITrainingsClient
              headerContent={
                <>
                  <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-foreground-dark">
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
        <section className="py-20 bg-background-light">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-white rounded-3xl p-8 md:p-12 shadow-xl border border-border-light">
              <div className="grid md:grid-cols-2 gap-12 items-center">
                <div>
                  <h2 className="text-3xl md:text-4xl font-bold mb-6 text-foreground-dark">
                    About the Trainer: Nimit Kathuria
                  </h2>
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-xl font-bold text-primary mb-3">
                        Educator & Practitioner
                      </h3>
                      <ul className="space-y-2 text-muted-foreground">
                        <li className="flex items-center gap-2">
                          <CheckCircle
                            className="w-5 h-5 text-primary flex-shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>ISB Graduate</span>
                        </li>
                        <li className="flex items-center gap-2">
                          <CheckCircle
                            className="w-5 h-5 text-primary flex-shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>
                            Visiting Faculty at Jai Hind College (Brand
                            Management, Marketing)
                          </span>
                        </li>
                        <li className="flex items-center gap-2">
                          <CheckCircle
                            className="w-5 h-5 text-primary flex-shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>
                            Guest Lecturer at XLRI, SDA Bocconi, and other
                            B-schools
                          </span>
                        </li>
                        <li className="flex items-center gap-2">
                          <CheckCircle
                            className="w-5 h-5 text-primary flex-shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>
                            Corporate trainer for AI adoption, marketing
                            effectiveness, and digital transformation
                          </span>
                        </li>
                      </ul>
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-primary mb-3">
                        Proven Track Record
                      </h3>
                      <ul className="space-y-2 text-muted-foreground">
                        <li className="flex items-center gap-2">
                          <CheckCircle
                            className="w-5 h-5 text-primary flex-shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>
                            14+ years of Digital and Marketing experience across
                            BFSI, Health, Consumer, Research, Advertising, and
                            SaaS
                          </span>
                        </li>
                        <li className="flex items-center gap-2">
                          <CheckCircle
                            className="w-5 h-5 text-primary flex-shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>
                            Delivered GenAI training & bootcamps for corporates,
                            startups, and industry bodies
                          </span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
                <div className="space-y-6">
                  <div className="bg-gradient-to-br from-primary/10 to-primary/5 rounded-2xl p-6 border border-primary/20">
                    <Image
                      src="/trainer-nimit.jpg"
                      alt="Nimit Kathuria - GenAI Trainer"
                      width={640}
                      height={256}
                      className="object-cover rounded-xl mb-4"
                    />
                    <h3 className="text-xl font-bold text-foreground-dark text-center mb-2">
                      Passion for Teaching
                    </h3>
                    <p className="text-center text-muted-foreground italic">
                      "Teaching is both a skillset and a personal passion"
                    </p>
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
                  <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-foreground-dark">
                    See Our Training in Action
                  </h2>
                  <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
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
        <section className="py-20 bg-gradient-to-br from-primary/5 via-white to-primary/5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <GenAITrainingsClient
              headerContent={
                <>
                  <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 text-center text-foreground-dark">
                    Proven Results from Past Trainings
                  </h2>
                  <p className="text-xl text-center text-muted-foreground mb-16 max-w-3xl mx-auto">
                    Real feedback from participants who experienced our training
                    programs
                  </p>
                </>
              }
              stats={[
                {
                  stat: "90%",
                  label: "Role Relevance",
                  desc: "Found training directly applicable to professional responsibilities",
                  icon: "CheckCircle",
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
                  stars: 5,
                  text: '"We recently had a 3-day Advanced AI training with Nimit Kathuria, and we were very impressed with the depth of knowledge and expertise he brought into the sessions. His content and subject command were truly valuable for the participants. It was a very positive learning experience, and we would be glad to explore more sessions with him in the future."',
                  cols: 2,
                },
                {
                  stars: 5,
                  text: '"This training made me realize I can create dashboards and reports in minutes instead of hours. It will transform how I approach my work."',
                  cols: 1,
                },
                {
                  stars: 5,
                  text: '"Very good and great trainer - energetic, patient, and always willing to help. Everyone, from newbies to experienced participants, walked away with real value."',
                  cols: 3,
                },
              ]}
            />
          </div>
        </section>

        {/* Next Steps */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <GenAITrainingsClient
              headerContent={
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-foreground-dark">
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
          className="relative py-20 bg-gradient-to-br from-primary/10 to-primary/5 overflow-hidden"
        >
          <div
            className="absolute inset-0 bg-cover bg-center opacity-70"
            style={{
              backgroundImage: "url(/training-vibes.jpg)",
              filter: "blur(4px)",
              transform: "scale(1.1)",
            }}
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 bg-gradient-to-br from-white/70 via-white/60 to-white/50"
            aria-hidden="true"
          />

          <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <GenAITrainingsClient
              headerContent={
                <>
                  <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 text-foreground-dark">
                    Ready for an Initial Consultation?
                  </h2>
                  <p className="text-xl text-muted-foreground mb-12">
                    Let's make your teams AI-confident!
                  </p>
                </>
              }
              buttons={[
                {
                  href: "https://calendar.app.google/Epxw9uWhx2b6YdT47",
                  target: "_blank",
                  rel: "noopener noreferrer",
                  className:
                    "bg-primary hover:bg-primary/90 text-white px-8 py-6 rounded-2xl font-semibold text-lg flex items-center justify-center gap-3 transition-all hover:shadow-xl group",
                  text: "Set Up a Meeting",
                  icon: (
                    <Calendar
                      className="w-6 h-6 group-hover:scale-110 transition-transform"
                      aria-hidden="true"
                    />
                  ),
                  "data-testid": "button-schedule-meeting",
                  "aria-label": "Schedule a meeting with Nimit Kathuria",
                },
                {
                  href: "mailto:nimit@Clearshot.com",
                  className:
                    "bg-white hover:bg-gray-50 text-foreground-dark border-2 border-primary/20 px-8 py-6 rounded-2xl font-semibold text-lg flex items-center justify-center gap-3 transition-all hover:shadow-xl group",
                  text: "Write to Us",
                  icon: (
                    <Mail
                      className="w-6 h-6 group-hover:scale-110 transition-transform"
                      aria-hidden="true"
                    />
                  ),
                  "data-testid": "button-write-us",
                  "aria-label": "Send email to nimit@Clearshot.com",
                },
              ]}
              contactInfo={[
                {
                  icon: <Mail className="w-5 h-5" aria-hidden="true" />,
                  href: "mailto:nimit@Clearshot.com",
                  text: "nimit@Clearshot.com",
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

      <div className="bg-gradient-to-r from-primary/5 via-purple-500/5 to-primary/5 py-6 border-t border-primary/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-sm md:text-base text-muted-foreground">
            ✨ This page was built using{" "}
            <a
              href="https://replit.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-primary hover:underline transition-colors"
            >
              Replit AI
            </a>{" "}
            in less than 2 hours — if you sign up for this course, your teams
            will be able to build applications like these too!
          </p>
        </div>
      </div>

      <Footer />
    </div>
  );
}
