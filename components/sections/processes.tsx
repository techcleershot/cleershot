"use client"
import { motion } from "framer-motion";

export default function Processes() {
  return (
    <section className="py-24 bg-gray-50 dark:bg-gray-800" id="about">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="max-w-4xl mx-auto text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-8">Processes are everything.</h2>
          <blockquote className="text-2xl md:text-3xl font-light text-gray-600 dark:text-gray-400 mb-6 italic">
            "You do not rise to the level of your goals. You fall to the level of your systems."
            <br />
            — James <span className="line-through text-gray-400">Cleer</span> Clear
          </blockquote>
          
          <div className="prose prose-lg md:prose-xl prose-gray dark:prose-invert mx-auto leading-relaxed space-y-6">
            <p className="text-gray-700 dark:text-gray-300">
              In the chaos of client demands, channel complexity, and timeline pressure - it's not talent alone that wins. It's process. Repeatable, consistent process.
            </p>
            <p className="text-gray-700 dark:text-gray-300">
              At Clearshot, we combine technology, structure, and agile collaboration to drive performance. Every client pod is T-shaped: a cross-functional unit of strategy, content, media, and analytics — with clear ownership and shared accountability.
            </p>
            <p className="font-semibold text-primary-600 dark:text-primary-400 text-xl">
              We're obsessed with systems — because good systems create consistent outcomes.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
