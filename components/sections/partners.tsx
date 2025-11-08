"use client"
import { motion } from "framer-motion";

const partners = [
  "Admatazz",
  "Curio Revelio",
  "HumanX",
  "OMLogic",
  "Forest Films",
  "Ruglas",
  "Search Indicators"
];

export default function Partners() {
  return (
    <section className="py-16 bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          <h3 className="text-2xl font-semibold mb-8 text-gray-600 dark:text-gray-400">Our trusted partners</h3>
          <div className="flex flex-wrap justify-center items-center gap-8 text-gray-500 dark:text-gray-400">
            {partners.map((partner, index) => (
              <motion.div
                key={index}
                className="flex items-center"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <span className="font-medium hover:text-primary-600 dark:hover:text-primary-400 transition-colors cursor-pointer">
                  {partner}
                </span>
                {index < partners.length - 1 && (
                  <span className="w-2 h-2 bg-gray-300 dark:bg-gray-600 rounded-full ml-8"></span>
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
