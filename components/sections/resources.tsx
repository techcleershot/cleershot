"use client";
import { motion } from "framer-motion";
import { BookOpen, FileText, Video, Download } from "lucide-react";

export default function Resources() {
  const resources = [
    { icon: BookOpen, title: "Guides", description: "Coming soon" },
    { icon: FileText, title: "Templates", description: "Coming soon" },
    { icon: Video, title: "Webinars", description: "Coming soon" },
    { icon: Download, title: "Tools", description: "Coming soon" },
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-white to-gray-50" id="resources">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          {/* <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-violet-500/10 to-fuchsia-500/10 border border-violet-500/20 mb-6">
            <span className="text-sm font-semibold text-violet-700">Knowledge Hub</span>
          </div> */}
          <h2 className="text-4xl sm:text-5xl font-bold mb-4 bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 bg-clip-text text-transparent">
            Resources
          </h2>
          <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Tools, guides, and insights to accelerate your marketing success.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {resources.map((resource, index) => (
            <motion.div
              key={resource.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.03 }}
              className="group bg-white/90 backdrop-blur-sm border border-gray-200 hover:border-violet-300 
                         rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 text-center"
            >
              {/* Icon */}
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-violet-500/10 to-fuchsia-500/10 
                              flex items-center justify-center mx-auto mb-4 group-hover:from-violet-500/20 
                              group-hover:to-fuchsia-500/20 transition-all duration-300">
                <resource.icon className="w-7 h-7 text-violet-600" />
              </div>

              {/* Title */}
              <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2 group-hover:text-violet-700 transition-colors">
                {resource.title}
              </h3>

              {/* Description */}
              <p className="text-gray-500 text-sm sm:text-base">
                {resource.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
