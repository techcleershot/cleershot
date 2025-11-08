"use client"
import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Play } from "lucide-react";
import Image from "next/image";

const caseStudies = [
  {
    title: "SaaS Lead Generation Overhaul",
    description: "Complete digital channel restructuring for a B2B SaaS company, resulting in 300% increase in qualified leads and 60% reduction in CAC.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400&q=80",
    category: "Performance Marketing",
    result: "+247% ROI",
    gradient: "from-blue-50 to-purple-50 dark:from-gray-800 dark:to-gray-700"
  },
  {
    title: "Complete Brand Repositioning",
    description: "Strategic brand overhaul for a traditional manufacturer entering digital markets, increasing brand recognition and customer engagement.",
    image: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400&q=80",
    category: "Brand Strategy",
    result: "+89% Awareness",
    gradient: "from-green-50 to-blue-50 dark:from-gray-800 dark:to-gray-700"
  }
];

export default function CaseStudies() {
  return (
    <section className="py-24 bg-white dark:bg-gray-900" id="work">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold mb-4">Featured work</h2>
          <p className="text-xl text-gray-600 dark:text-gray-400">Case studies that showcase our strategic thinking and creative execution</p>
        </motion.div>
        
        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          {caseStudies.map((study, index) => (
            <motion.div
              key={index}
              className="group cursor-pointer"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2, ease: "easeOut" }}
              viewport={{ once: true }}
            >
              <div className={`relative bg-gradient-to-br ${study.gradient} rounded-2xl p-8 mb-6 group-hover:shadow-xl transition-shadow`}>
                <Image 
                  src={study.image}
                  alt={study.title}
                  fill
                  className="w-full h-64 object-cover rounded-xl mb-6"
                />
                <div className="flex items-center justify-between mb-4">
                  <Badge variant="secondary" className="bg-primary-100 dark:bg-primary-900 text-primary-700 dark:text-primary-300">
                    {study.category}
                  </Badge>
                  <span className="text-accent-emerald font-bold">{study.result}</span>
                </div>
              </div>
              <h3 className="text-2xl font-bold mb-3 group-hover:text-primary-600 transition-colors">{study.title}</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-4 leading-relaxed">{study.description}</p>
              <a href="#" className="text-primary-600 dark:text-primary-400 font-semibold hover:underline">
                Read full case study →
              </a>
            </motion.div>
          ))}
        </div>
        
        {/* Creative Showreel Section */}
        <motion.div 
          className="bg-gray-50 dark:bg-gray-800 rounded-2xl p-8 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          <h3 className="text-2xl font-bold mb-4">Creative Showreel</h3>
          <p className="text-gray-600 dark:text-gray-400 mb-8">A curated collection of our best creative work across campaigns and brands</p>
          
          <div className="aspect-video bg-gray-200 dark:bg-gray-700 rounded-xl flex items-center justify-center mb-6 hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors cursor-pointer group">
            <div className="text-center">
              <Play className="w-16 h-16 text-red-500 mb-4 mx-auto group-hover:scale-110 transition-transform" />
              <p className="text-lg font-semibold">Creative Showreel 2025</p>
              <p className="text-sm text-gray-500">Click to play YouTube playlist</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
