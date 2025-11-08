"use client"
import { motion } from "framer-motion";

const tools = [
  { name: "ClickUp", color: "bg-purple-500" },
  { name: "Trello", color: "bg-blue-500" },
  { name: "Jira", color: "bg-indigo-600" },
  { name: "Lovable", color: "bg-pink-500" }
];

export default function AgileProcess() {
  return (
    <section className="py-20 bg-background-card" id="work">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground-dark">
            T-Shaped Agile Pods
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Cross-functional teams with deep expertise and broad collaboration skills.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* T-Shaped Pod Illustration */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="bg-white rounded-3xl p-8 shadow-2xl border border-border-light">
              <svg viewBox="0 0 400 300" className="w-full h-auto">
                {/* T-Shape structure */}
                <defs>
                  <linearGradient id="tShapeGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="hsl(271, 91%, 65%)" />
                    <stop offset="100%" stopColor="hsl(260, 85%, 75%)" />
                  </linearGradient>
                </defs>
                
                {/* Horizontal bar (broad skills) */}
                <rect x="50" y="80" width="300" height="40" rx="20" fill="url(#tShapeGradient)" opacity="0.8" />
                <text x="200" y="105" textAnchor="middle" className="text-sm fill-white font-semibold">Broad Collaboration Skills</text>
                
                {/* Vertical bar (deep expertise) */}
                <rect x="180" y="80" width="40" height="160" rx="20" fill="url(#tShapeGradient)" />
                <text x="200" y="170" textAnchor="middle" className="text-sm fill-white font-semibold" transform="rotate(-90 200 170)">Deep Expertise</text>
                
                {/* Team members around the T */}
                <circle cx="100" cy="60" r="20" fill="hsl(200, 70%, 60%)" />
                <text x="100" y="40" textAnchor="middle" className="text-xs fill-current">Strategy</text>
                
                <circle cx="200" cy="60" r="20" fill="hsl(340, 70%, 60%)" />
                <text x="200" y="40" textAnchor="middle" className="text-xs fill-current">Creative</text>
                
                <circle cx="300" cy="60" r="20" fill="hsl(120, 70%, 50%)" />
                <text x="300" y="40" textAnchor="middle" className="text-xs fill-current">Analytics</text>
                
                <circle cx="200" cy="260" r="20" fill="hsl(280, 70%, 60%)" />
                <text x="200" y="280" textAnchor="middle" className="text-xs fill-current">Tech Lead</text>
              </svg>
            </div>
          </motion.div>

          {/* Process Description */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h3 className="text-2xl font-bold mb-6 text-foreground-dark">
              Cross-functional Excellence
            </h3>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Our pods combine specialists with broad skillsets, ensuring seamless collaboration 
              and comprehensive solutions.
            </p>

            {/* Tools Section */}
            <div className="mb-8">
              <h4 className="text-lg font-semibold mb-4 text-foreground-dark">Tools We Use</h4>
              <div className="flex flex-wrap gap-3">
                {tools.map((tool, index) => (
                  <motion.div
                    key={tool.name}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                    className={`${tool.color} text-white px-4 py-2 rounded-full font-medium shadow-lg`}
                  >
                    {tool.name}
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}