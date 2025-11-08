"use client"
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";

const caseStudies = [
  {
    id: 1,
    title: "E-commerce Growth Story",
    client: "Fashion Retailer",
    result: "300% increase in online sales",
    description: "Complete digital transformation with performance marketing and social commerce strategy.",
    metrics: ["300% sales growth", "45% lower CAC", "2.3x ROAS improvement"],
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop",
    type: "case-study"
  },
  {
    id: 2,
    title: "B2B Lead Generation",
    client: "SaaS Startup",
    result: "500% increase in qualified leads",
    description: "Content marketing and ABM strategy that transformed their sales pipeline.",
    metrics: ["500% lead growth", "60% higher conversion", "40% shorter sales cycle"],
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop",
    type: "case-study"
  },
  {
    id: 3,
    title: "Brand Awareness Campaign", 
    client: "Healthcare Brand",
    result: "80% increase in brand recall",
    description: "Integrated campaign across digital and traditional channels with measurable impact.",
    metrics: ["80% brand recall lift", "200% social engagement", "150% website traffic"],
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=600&h=400&fit=crop",
    type: "case-study"
  },
  {
    id: 4,
    title: "Cleershot Showreel 2024",
    client: "Our Work in Action",
    result: "See our creative process",
    description: "Behind the scenes of our most impactful campaigns and the results they delivered.",
    metrics: ["2+ years of work", "50+ successful campaigns", "Proven methodologies"],
    image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=600&h=400&fit=crop",
    type: "showreel",
    videoThumbnail: true
  }
];

export default function CaseStudiesCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % caseStudies.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + caseStudies.length) % caseStudies.length);
  };

  const currentCase = caseStudies[currentSlide];

  return (
    <section className="py-20 bg-background-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground-dark">
            Case Studies & Showreel
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Real results from real campaigns. See how we've helped brands achieve measurable growth.
          </p>
        </div>

        <div className="relative">
          {/* Carousel Container */}
          <div className="bg-white rounded-3xl shadow-2xl border border-border-light overflow-hidden">
            <div className="grid lg:grid-cols-2 gap-0">
              {/* Image/Video Section */}
              <div className="relative h-96 lg:h-auto">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentSlide}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5 }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={currentCase.image}
                      alt={currentCase.title}
                      fill
                      className="w-full h-full object-cover"
                    />
                    {currentCase.videoThumbnail && (
                      <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                        <Button
                          size="lg"
                          className="bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white border border-white/30 rounded-full p-6"
                        >
                          <Play className="w-8 h-8" />
                        </Button>
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Content Section */}
              <div className="p-8 lg:p-12">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentSlide}
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -30 }}
                    transition={{ duration: 0.5 }}
                  >
                    <div className="mb-6">
                      <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium mb-4 ${
                        currentCase.type === 'showreel' ? 'bg-accent-purple text-white' : 'bg-primary/10 text-primary'
                      }`}>
                        {currentCase.type === 'showreel' ? 'Showreel' : 'Case Study'}
                      </span>
                      <h3 className="text-3xl font-bold text-foreground-dark mb-2">
                        {currentCase.title}
                      </h3>
                      <p className="text-lg text-muted-foreground mb-2">{currentCase.client}</p>
                      <p className="text-xl font-semibold text-primary">{currentCase.result}</p>
                    </div>

                    <p className="text-muted-foreground mb-8 leading-relaxed">
                      {currentCase.description}
                    </p>

                    <div className="space-y-3">
                      {currentCase.metrics.map((metric, index) => (
                        <div key={index} className="flex items-center gap-3">
                          <div className="w-2 h-2 bg-primary rounded-full"></div>
                          <span className="font-medium text-foreground-dark">{metric}</span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white shadow-lg rounded-full p-3 hover:bg-gray-50 transition-colors"
          >
            <ChevronLeft className="w-6 h-6 text-foreground-dark" />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white shadow-lg rounded-full p-3 hover:bg-gray-50 transition-colors"
          >
            <ChevronRight className="w-6 h-6 text-foreground-dark" />
          </button>

          {/* Dots Indicator */}
          <div className="flex justify-center gap-2 mt-8">
            {caseStudies.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-3 h-3 rounded-full transition-colors ${
                  index === currentSlide ? 'bg-primary' : 'bg-gray-300'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}