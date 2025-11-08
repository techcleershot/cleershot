"use client"
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";

const caseStudies = [
  {
    id: 1,
    title: "SaaS Growth Acceleration",
    company: "TechCorp",
    metric: "300% Revenue Growth",
    timeframe: "18 months",
    image: "bg-gradient-to-br from-blue-500 to-cyan-600",
    brief: "Transformed lead generation and reduced customer acquisition cost by 60% through strategic funnel optimization.",
    tags: ["SaaS", "Lead Generation", "Funnel Optimization"],
    caseImage: "/api/placeholder/400/300"
  },
  {
    id: 2,
    title: "D2C Brand Launch",
    company: "StyleCo",
    metric: "₹2.5Cr Revenue",
    timeframe: "12 months",
    image: "bg-gradient-to-br from-purple-500 to-pink-600",
    brief: "Built brand from zero to market leader with integrated performance marketing and creative strategy.",
    tags: ["D2C", "Brand Building", "Performance Marketing"],
    caseImage: "/api/placeholder/400/300"
  },
  {
    id: 3,
    title: "Enterprise Marketing Transformation",
    company: "IndustryCorp",
    metric: "150% Pipeline Growth",
    timeframe: "24 months",
    image: "bg-gradient-to-br from-emerald-500 to-teal-600",
    brief: "Restructured marketing operations and implemented data-driven attribution for B2B enterprise sales.",
    tags: ["Enterprise", "B2B", "Attribution"],
    caseImage: "/api/placeholder/400/300"
  },
  {
    id: 4,
    title: "Performance Marketing Scale",
    company: "EcommCo",
    metric: "5x ROAS Improvement",
    timeframe: "15 months",
    image: "bg-gradient-to-br from-orange-500 to-red-600",
    brief: "Optimized multi-channel performance campaigns and automated bidding strategies for sustained growth.",
    tags: ["E-commerce", "ROAS", "Automation"],
    caseImage: "/api/placeholder/400/300"
  }
];

export default function SimpleCaseStudies() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % caseStudies.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + caseStudies.length) % caseStudies.length);
  };

  const currentCase = caseStudies[currentIndex];

  return (
    <section className="py-20 bg-white" id="case-studies">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground-dark">
            Case Studies
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Real results from real partnerships across industries
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.5 }}
              className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-border-light"
            >
              <div className="grid lg:grid-cols-2">
                {/* Visual */}
                <div className="relative h-64 lg:h-full">
                  <div className={`${currentCase.image} h-full rounded-l-3xl lg:rounded-l-3xl lg:rounded-r-none flex items-center justify-center relative`}>
                    <div className="absolute inset-0 bg-black/20 rounded-l-3xl lg:rounded-l-3xl lg:rounded-r-none"></div>
                    <div className="text-center text-white p-8 relative z-10">
                      <div className="text-4xl md:text-5xl font-bold mb-2">
                        {currentCase.metric}
                      </div>
                      <div className="text-lg opacity-90">
                        in {currentCase.timeframe}
                      </div>
                    </div>
                  </div>
                  {/* Image placeholder - will be replaced with actual images */}
                  <div className="absolute top-4 right-4 w-16 h-16 bg-white/20 rounded-lg backdrop-blur-sm border border-white/30 flex items-center justify-center">
                    <span className="text-white text-xs">IMG</span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-8 lg:p-12">
                  <div className="flex flex-wrap gap-2 mb-4">
                    {currentCase.tags.map((tag, index) => (
                      <span
                        key={index}
                        className="bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <h3 className="text-2xl md:text-3xl font-bold text-foreground-dark mb-2">
                    {currentCase.title}
                  </h3>

                  <p className="text-lg text-primary font-medium mb-4">
                    {currentCase.company}
                  </p>

                  <p className="text-muted-foreground mb-8 leading-relaxed">
                    {currentCase.brief}
                  </p>

                  <Button
                    onClick={() => window.open(`/case-study/${currentCase.id}`, '_blank')}
                    className="bg-primary hover:bg-primary/90 text-white"
                  >
                    Read Full Case Study
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex items-center justify-between mt-8">
            <Button
              onClick={prevSlide}
              variant="outline"
              size="sm"
              className="flex items-center gap-2"
            >
              <ChevronLeft className="w-4 h-4" />
              Previous
            </Button>

            <div className="flex gap-2">
              {caseStudies.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-3 h-3 rounded-full transition-colors ${
                    index === currentIndex ? 'bg-primary' : 'bg-gray-300'
                  }`}
                />
              ))}
            </div>

            <Button
              onClick={nextSlide}
              variant="outline"
              size="sm"
              className="flex items-center gap-2"
            >
              Next
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}