"use client"
import { useState, useEffect } from "react";
import { motion } from "framer-motion";

const stats = [
  { number: 47, direction: "higher", variable: "click-through rate", color: "text-blue-400" },
  { number: 62, direction: "higher", variable: "view through rate", color: "text-green-400" },
  { number: 34, direction: "lower", variable: "drop-off rate", color: "text-red-400" },
  { number: 89, direction: "higher", variable: "lift in top of mind awareness", color: "text-purple-400" },
  { number: 156, direction: "higher", variable: "spontaneous awareness", color: "text-yellow-400" },
  { number: 73, direction: "higher", variable: "incremental leads", color: "text-emerald-400" },
  { number: 41, direction: "lower", variable: "cost per lead", color: "text-orange-400" },
  { number: 28, direction: "lower", variable: "CAC", color: "text-pink-400" },
  { number: 94, direction: "higher", variable: "conversion rate", color: "text-cyan-400" }
];

export default function AnimatedStats() {
  const [currentStat, setCurrentStat] = useState(0);
  const [showAlmost, setShowAlmost] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentStat((prev) => (prev + 1) % stats.length);
    }, 2500);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    // Animation for "Everything" -> "Almost everything"
    const almostTimer = setTimeout(() => {
      setShowAlmost(true);
    }, 1500);

    return () => clearTimeout(almostTimer);
  }, []);

  const stat = stats[currentStat];

  return (
    <section className="py-20 bg-gray-50 dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className={!showAlmost ? "" : "line-through text-gray-400 dark:text-gray-600"}>
              Everything
            </span>
            {showAlmost && (
              <motion.span
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="text-primary-600 dark:text-primary-400 ml-3"
              >
                Almost everything
              </motion.span>
            )}
            {" "}is measurable.
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-4xl mx-auto leading-relaxed">
            And should be. Don't let anyone tell you otherwise.
          </p>
        </div>

        <div className="bg-white dark:bg-gray-900 rounded-3xl p-12 shadow-2xl border border-gray-200 dark:border-gray-700">
          <motion.div
            key={currentStat}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="text-center"
          >
            <div className="text-7xl md:text-9xl font-black mb-6">
              <span className={stat.color}>{stat.number}</span>
              <span className="text-accent-purple">%</span>
            </div>
            <div className="text-2xl md:text-3xl mb-4 font-bold">
              <span className={stat.direction === 'higher' ? 'text-green-500' : 'text-red-500'}>
                {stat.direction}
              </span>
            </div>
            <div className="text-xl md:text-2xl text-gray-700 dark:text-gray-300 font-semibold">
              <span className={stat.color}>{stat.variable}</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}