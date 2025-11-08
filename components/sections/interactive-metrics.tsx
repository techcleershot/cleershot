"use client"
import { useState, useEffect } from "react";
import { motion } from "framer-motion";

const metrics = [
  {
    id: "ctr",
    variable: "click-through rate",
    baseValue: 2.5,
    improvement: 47,
    direction: "higher",
    color: "text-blue-400",
    impact: "₹2.1L increase in monthly revenue"
  },
  {
    id: "conversion",
    variable: "conversion rate", 
    baseValue: 3.2,
    improvement: 62,
    direction: "higher",
    color: "text-green-400",
    impact: "₹4.8L increase in quarterly sales"
  },
  {
    id: "cac",
    variable: "customer acquisition cost",
    baseValue: 450,
    improvement: 34,
    direction: "lower",
    color: "text-red-400",
    impact: "₹1.6L savings per month"
  }
];

export default function InteractiveMetrics() {
  const [selectedMetric, setSelectedMetric] = useState(metrics[0]);
  const [showAlmost, setShowAlmost] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShowAlmost(true), 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="py-20 bg-background-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground-dark">
            <span className={!showAlmost ? "" : "line-through text-muted-foreground"}>
              Everything
            </span>
            {showAlmost && (
              <motion.span
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="text-primary ml-3"
              >
                Almost everything
              </motion.span>
            )}
            {" "}is measurable.
          </h2>
          <p className="text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed mb-12">
            Small improvements in key metrics create massive P&L impact. Select a metric to see how.
          </p>
          
          {/* Metric selector buttons */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {metrics.map((metric) => (
              <button
                key={metric.id}
                onClick={() => setSelectedMetric(metric)}
                className={`px-6 py-3 rounded-full transition-all ${
                  selectedMetric.id === metric.id
                    ? 'bg-primary text-white'
                    : 'bg-white text-foreground-dark border border-border-light hover:border-primary'
                }`}
              >
                {metric.variable}
              </button>
            ))}
          </div>
        </div>
        
        {/* Interactive display */}
        <div className="bg-white rounded-3xl p-12 shadow-2xl border border-border-light max-w-4xl mx-auto">
          <motion.div
            key={selectedMetric.id}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="text-center"
          >
            <div className="text-6xl md:text-8xl font-black mb-6">
              <span className={selectedMetric.color}>{selectedMetric.improvement}</span>
              <span className="text-accent-purple">%</span>
            </div>
            <div className="text-2xl md:text-3xl mb-4 font-bold">
              <span className={selectedMetric.direction === 'higher' ? 'text-green-500' : 'text-red-500'}>
                {selectedMetric.direction}
              </span>
            </div>
            <div className="text-xl md:text-2xl text-foreground-dark font-semibold mb-8">
              <span className={selectedMetric.color}>{selectedMetric.variable}</span>
            </div>
            
            {/* P&L Impact */}
            <div className="bg-gradient-to-r from-primary/10 to-accent-purple/10 rounded-2xl p-8 border border-primary/20">
              <h3 className="text-lg font-semibold text-foreground-dark mb-2">P&L Impact</h3>
              <p className="text-2xl font-bold text-primary">{selectedMetric.impact}</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}