"use client";
import { useRef, useState } from "react";
import {
  Check,
  Settings,
  Target,
  GraduationCap,
  Handshake,
  GaugeCircle,
  Megaphone,
  BarChart3,
  Layers,
  Code2,
  Share2,
  Users,
  Workflow,
  ClipboardCheck,
  Presentation,
  LineChart,
  BookOpenText,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  ArrowRight,
} from "lucide-react";

type ModelKey = "core" | "fcm" | "train" | "risk";

function enquire(modelTitle: string) {
  const form = document.getElementById("contact-form");
  if (form) {
    const message = form.querySelector<HTMLTextAreaElement>(
      "textarea[name='message']"
    );
    if (message) {
      message.value = `Hi, I'm interested in the "${modelTitle}" model. Please reach out to help me evaluate fit and next steps.`;
      const event = new Event("input", { bubbles: true });
      message.dispatchEvent(event);
    }
    form.classList.add("lead-debug-flash");
    setTimeout(() => form.classList.remove("lead-debug-flash"), 1000);
    form.scrollIntoView({ behavior: "smooth", block: "start" });
  } else {
    window.location.hash = "#contact-form";
  }
}

type Model = {
  key: ModelKey;
  title: string;
  description: string;
  idealFor: string;
  features: string[];
  icon: React.ComponentType<any>;
  badge?: string;
};

const MODELS: Model[] = [
  {
    key: "core",
    title: "Core Services",
    description: "Focused execution on key marketing initiatives.",
    idealFor: "Brands needing specialist support without full-time hires.",
    features: [
      "Performance Marketing",
      "Content Marketing",
      "Media Planning & Optimization",
      "Brand & Creative Strategy",
      "Web & Landing Page Design",
      "Social Media Management",
    ],
    icon: Settings,
  },
  {
    key: "fcm",
    title: "Fractional CMO",
    description:
      "Embedded consultant driving your marketing strategy and execution.",
    idealFor: "Businesses wanting senior leadership without full-time costs.",
    features: [
      "Strategic planning & execution",
      "Team leadership & development",
      "Agile process design & implementation",
      "Daily performance check-ins",
      "Marketing technology integration",
      "Measurement & optimisation systems",
    ],
    icon: Target,
  },
  {
    key: "train",
    title: "Training & Workshops",
    description:
      "From GenAI to classic copywriting — practical skills for your team.",
    idealFor: "Marketing and non-marketing teams seeking upskilling.",
    features: [
      "Custom curriculum design",
      "Hands-on, interactive workshops",
      "Team capability building",
      "Ongoing guidance & feedback",
      "Cross-functional learning",
      "Post-training resources & toolkits",
    ],
    icon: GraduationCap,
  },
  {
    key: "risk",
    title: "Zero-Risk Partnership",
    description: "Performance-based collaboration with aligned incentives.",
    idealFor: "B2B firms seeking growth without upfront spend.",
    features: [
      "No upfront investment",
      "Fees linked to results",
      "Shared risk & reward",
      "Clear performance benchmarks",
      "Scalable growth frameworks",
      "Transparent reporting & analytics",
    ],
    icon: Handshake,
  },
];

const ACCENT: Record<
  ModelKey,
  {
    gradient: string;
    border: string;
    icon: string;
    bullet: string;
    glow: string;
  }
> = {
  core: {
    gradient: "from-violet-500/10 via-transparent to-transparent",
    border: "border-violet-500/20 hover:border-violet-500/40",
    icon: "text-violet-600",
    bullet: "text-violet-500",
    glow: "shadow-violet-500/20",
  },
  fcm: {
    gradient: "from-fuchsia-500/10 via-transparent to-transparent",
    border: "border-fuchsia-500/20 hover:border-fuchsia-500/40",
    icon: "text-fuchsia-600",
    bullet: "text-fuchsia-500",
    glow: "shadow-fuchsia-500/20",
  },
  train: {
    gradient: "from-amber-500/10 via-transparent to-transparent",
    border: "border-amber-500/20 hover:border-amber-500/40",
    icon: "text-amber-600",
    bullet: "text-amber-500",
    glow: "shadow-amber-500/20",
  },
  risk: {
    gradient: "from-emerald-500/10 via-transparent to-transparent",
    border: "border-emerald-500/20 hover:border-emerald-500/40",
    icon: "text-emerald-600",
    bullet: "text-emerald-500",
    glow: "shadow-emerald-500/20",
  },
};

function featureIcon(label: string) {
  const l = label.toLowerCase();
  if (l.includes("performance")) return GaugeCircle;
  if (l.includes("content")) return Megaphone;
  if (l.includes("media")) return BarChart3;
  if (l.includes("brand")) return Layers;
  if (l.includes("web") || l.includes("landing")) return Code2;
  if (l.includes("social")) return Share2;
  if (l.includes("leadership") || l.includes("team")) return Users;
  if (l.includes("agile") || l.includes("process")) return Workflow;
  if (l.includes("check")) return ClipboardCheck;
  if (l.includes("technology") || l.includes("integration")) return Code2;
  if (
    l.includes("measurement") ||
    l.includes("optimisation") ||
    l.includes("benchmarks")
  )
    return LineChart;
  if (
    l.includes("curriculum") ||
    l.includes("resources") ||
    l.includes("toolkits")
  )
    return BookOpenText;
  if (l.includes("workshop")) return Presentation;
  if (l.includes("transparent")) return BarChart3;
  if (l.includes("shared") || l.includes("risk")) return Handshake;
  return Check;
}

function Card({ model }: { model: Model }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const Icon = model.icon;
  const accent = ACCENT[model.key];
  const showLimit = 4;
  const hasMore = model.features.length > showLimit;

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="h-full group relative"
    >
      <div
        className={`h-full rounded-2xl p-6 flex flex-col border-2 bg-white/80 backdrop-blur-sm transition-all duration-500 ${
          accent.border
        } ${isHovered ? `shadow-xl ${accent.glow}` : "shadow-sm"}`}
        style={{
          transform: isHovered ? "translateY(-4px)" : "translateY(0)",
        }}
      >
        {/* Badge */}
        {model.badge && (
          <div
            className={`absolute -top-3 left-1/2 px-4 py-1 rounded-full text-xs font-semibold ${accent.icon} bg-gradient-to-r ${accent.gradient} backdrop-blur-sm border ${accent.border} shadow-lg flex items-center gap-1.5`}
            style={{ transform: "translateX(-50%)" }}
          >
            <Sparkles className="w-3 h-3" />
            {model.badge}
          </div>
        )}

        {/* Icon with gradient background */}
        <div
          className={`mb-4 w-14 h-14 rounded-xl bg-gradient-to-br ${accent.gradient} flex items-center justify-center border ${accent.border} transition-transform duration-300`}
          style={{
            transform: isHovered ? "scale(1.05)" : "scale(1)",
          }}
        >
          <Icon className={`w-7 h-7 ${accent.icon}`} />
        </div>

        {/* Title */}
        <h3 className="text-2xl font-bold text-gray-900 mb-2">{model.title}</h3>

        {/* Description */}
        <p className="text-gray-600 text-sm mb-3 leading-relaxed">
          {model.description}
        </p>

        {/* Ideal For */}
        <div
          className={`px-4 py-2.5 rounded-xl bg-gradient-to-r ${accent.gradient} border ${accent.border} mb-4`}
        >
          <p className="text-xs text-gray-500 font-medium mb-0.5">IDEAL FOR</p>
          <p className="text-sm text-gray-900 font-medium leading-snug">
            {model.idealFor}
          </p>
        </div>

        {/* Divider */}
        <div className={`h-px bg-gradient-to-r ${accent.gradient} mb-4`} />

        {/* Features */}
        <div className="mb-6 flex-grow">
          <div className="space-y-2.5">
            {model.features.slice(0, showLimit).map((f, i) => {
              const FI = featureIcon(f);
              return (
                <div key={i} className="flex items-start group/item">
                  <div
                    className={`w-5 h-5 mt-0.5 mr-3 rounded-md bg-gradient-to-br ${accent.gradient} flex items-center justify-center flex-shrink-0`}
                  >
                    <FI className={`w-3.5 h-3.5 ${accent.bullet}`} />
                  </div>
                  <span className="text-gray-700 text-sm leading-snug group-hover/item:text-gray-900 transition-colors">
                    {f}
                  </span>
                </div>
              );
            })}

            {hasMore && isExpanded && (
              <div className="space-y-2.5 pt-2.5">
                {model.features.slice(showLimit).map((f, i) => {
                  const FI = featureIcon(f);
                  return (
                    <div key={`m-${i}`} className="flex items-start group/item">
                      <div
                        className={`w-5 h-5 mt-0.5 mr-3 rounded-md bg-gradient-to-br ${accent.gradient} flex items-center justify-center flex-shrink-0`}
                      >
                        <FI className={`w-3.5 h-3.5 ${accent.bullet}`} />
                      </div>
                      <span className="text-gray-700 text-sm leading-snug group-hover/item:text-gray-900 transition-colors">
                        {f}
                      </span>
                    </div>
                  );
                })}
              </div>
            )}

            {hasMore && (
              <button
                onClick={() => setIsExpanded(!isExpanded)}
                className={`text-xs font-medium ${accent.icon} hover:underline flex items-center gap-1 mt-2 transition-colors`}
              >
                {isExpanded
                  ? "Show less"
                  : `+${model.features.length - showLimit} more features`}
              </button>
            )}
          </div>
        </div>

        {/* CTAs */}
        <div className="space-y-2.5">
          <button
            onClick={() => enquire(model.title)}
            className={`w-full ${accent.icon} bg-gradient-to-r ${accent.gradient} hover:opacity-90 border-2 ${accent.border} font-semibold rounded-xl py-3 px-4 transition-all duration-300 flex items-center justify-center gap-2 group/btn`}
          >
            <span>Enquire Now</span>
            <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
          </button>
          <button
            onClick={() =>
              window.open(
                "https://calendly.com/nimit-Clearshot/30min",
                "_blank"
              )
            }
            className="w-full text-gray-700 hover:text-gray-900 border-2 border-gray-200 hover:border-gray-300 font-medium rounded-xl py-3 px-4 transition-all duration-300 bg-white/50 hover:bg-white"
          >
            Book a Meeting
          </button>
        </div>
      </div>
    </div>
  );
}

export default function WaysOfEngaging({
  enableCarousel = false,
}: {
  enableCarousel?: boolean;
}) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const scrollBy = (dir: "left" | "right") => {
    const el = scrollerRef.current;
    if (!el) return;
    const delta = dir === "left" ? -el.clientWidth * 0.9 : el.clientWidth * 0.9;
    el.scrollBy({ left: delta, behavior: "smooth" });
  };

  const handleScroll = () => {
    const el = scrollerRef.current;
    if (!el) return;
    const cardWidth = el.scrollWidth / MODELS.length;
    const currentIndex = Math.round(el.scrollLeft / cardWidth);
    setActiveIndex(currentIndex);
  };

  return (
    <section
      className="py-24 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden"
      id="services"
    >
      {/* Background decoration */}
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: "radial-gradient(circle, #000 1px, transparent 1px)",
          backgroundSize: "20px 20px",
        }}
      />
      <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-gradient-to-br from-violet-200/20 to-transparent blur-3xl" />
      <div className="absolute bottom-0 left-0 w-1/3 h-1/3 bg-gradient-to-tr from-fuchsia-200/20 to-transparent blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Header */}
        <div className="text-center mb-16">
          {/* Header */}
          <div className="text-center mb-16 space-y-4">
            {/* Accent Tag */}
            {/* <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-violet-500/10 to-fuchsia-500/10 border border-violet-500/20">
              <Sparkles className="w-4 h-4 text-violet-600" />
              <span className="text-sm font-semibold text-violet-900">
                Flexible Engagement Models
              </span>
            </div> */}

            {/* Main Heading */}
            <h2
              className="
                font-bold 
                bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 bg-clip-text text-transparent
                text-4xl sm:text-5xl md:text-6xl 
                leading-tight
              "
>
              How We Can Work Together
            </h2>

            {/* Description */}
            <p
              className="
                text-base sm:text-lg md:text-xl 
                text-gray-600 
                max-w-2xl sm:max-w-3xl mx-auto 
                leading-relaxed
              "
>
              Choose the model that perfectly aligns with your goals and growth
              stage.
            </p>
          </div>
        </div>

        {/* Grid or Carousel */}
        {!enableCarousel ? (
          <>
            {/* Desktop Grid - hidden on mobile */}
            <div className="hidden md:grid lg:grid-cols-4 md:grid-cols-2 gap-6 relative">
              {MODELS.map((m) => (
                <div key={m.key} className="relative">
                  <Card model={m} />
                </div>
              ))}
            </div>

            {/* Mobile Carousel - shown only on mobile */}
            <div className="md:hidden relative">
              <div className="flex items-center justify-end gap-3 mb-4">
                <button
                  aria-label="Scroll left"
                  className="p-2.5 rounded-full border-2 border-gray-200 hover:border-gray-300 bg-white shadow-sm hover:shadow-md transition-all active:scale-95"
                  onClick={() => scrollBy("left")}
                >
                  <ChevronLeft className="w-4 h-4 text-gray-700" />
                </button>
                <button
                  aria-label="Scroll right"
                  className="p-2.5 rounded-full border-2 border-gray-200 hover:border-gray-300 bg-white shadow-sm hover:shadow-md transition-all active:scale-95"
                  onClick={() => scrollBy("right")}
                >
                  <ChevronRight className="w-4 h-4 text-gray-700" />
                </button>
              </div>
              <div
                ref={scrollerRef}
                onScroll={handleScroll}
                className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 -mx-4 px-4"
                style={{
                  scrollbarWidth: "none",
                  msOverflowStyle: "none",
                  WebkitOverflowScrolling: "touch",
                }}
              >
                {MODELS.map((m) => (
                  <div key={m.key} className="snap-center min-w-[85%]">
                    <Card model={m} />
                  </div>
                ))}
              </div>

              {/* Scroll Indicator Dots */}
              <div className="flex justify-center gap-2 mt-6">
                {MODELS.map((m, idx) => (
                  <button
                    key={m.key}
                    aria-label={`Go to ${m.title}`}
                    onClick={() => {
                      const el = scrollerRef.current;
                      if (!el) return;
                      const cardWidth = el.scrollWidth / MODELS.length;
                      el.scrollTo({
                        left: cardWidth * idx,
                        behavior: "smooth",
                      });
                    }}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      idx === activeIndex
                        ? "w-8 bg-violet-600"
                        : "w-2 bg-gray-300 hover:bg-gray-400"
                    }`}
                  />
                ))}
              </div>
            </div>
          </>
        ) : (
          <div className="relative">
            <div className="flex items-center justify-end gap-3 mb-6">
              <button
                aria-label="Scroll left"
                className="p-3 rounded-full border-2 border-gray-200 hover:border-gray-300 bg-white shadow-sm hover:shadow-md transition-all hover:scale-110 active:scale-95"
                onClick={() => scrollBy("left")}
              >
                <ChevronLeft className="w-5 h-5 text-gray-700" />
              </button>
              <button
                aria-label="Scroll right"
                className="p-3 rounded-full border-2 border-gray-200 hover:border-gray-300 bg-white shadow-sm hover:shadow-md transition-all hover:scale-110 active:scale-95"
                onClick={() => scrollBy("right")}
              >
                <ChevronRight className="w-5 h-5 text-gray-700" />
              </button>
            </div>
            <div
              ref={scrollerRef}
              className="flex gap-6 overflow-x-auto snap-x snap-mandatory pb-4"
              style={{
                scrollbarWidth: "none",
                msOverflowStyle: "none",
                WebkitOverflowScrolling: "touch",
              }}
            >
              {MODELS.map((m) => (
                <div
                  key={m.key}
                  className="snap-start min-w-[88%] sm:min-w-[60%] md:min-w-[48%] lg:min-w-[32%]"
                >
                  <Card model={m} />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Footer CTA */}
        <div className="text-center mt-5">
          <div className="inline-block p-8 rounded-2xl bg-gradient-to-br from-gray-50 to-white">
            <p className="text-gray-600 mb-4 text-lg">
              Not sure which model fits best?
            </p>
            <button
              onClick={() =>
                window.open(
                  "https://calendly.com/nimit-Clearshot/30min",
                  "_blank"
                )
              }
              className="bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-700 hover:to-fuchsia-700 text-white font-semibold px-8 py-4 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 flex items-center gap-2 mx-auto hover:scale-105 active:scale-95"
            >
              <span>Get Personalized Recommendations</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
