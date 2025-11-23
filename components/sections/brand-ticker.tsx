"use client"
import { motion } from "framer-motion";
import Image from "next/image";

const brands = [
  { name: "BigRock", logo: "/brands/bigrock.png", fallbackColor: "bg-blue-500" },
  { name: "HBO", logo: "/brands/hbo.webp", fallbackColor: "bg-red-500" },
  { name: "Nielsen", logo: "/brands/nielsen.png", fallbackColor: "bg-blue-600" },
  { name: "OncoNova", logo: "/brands/onco.jpg", fallbackColor: "bg-green-500" },
  { name: "Oriflame", logo: "/brands/oriflame.png", fallbackColor: "bg-orange-500" },
  { name: "SpeakIn", logo: "/brands/speakin.png", fallbackColor: "bg-purple-500" },
  { name: "Tata AIA", logo: "/brands/tata-aia.png", fallbackColor: "bg-indigo-500" },
  { name: "Yatra", logo: "/brands/yatra.png", fallbackColor: "bg-teal-500" },
  { name: "Brand A", logo: "/brands/brand2.png", fallbackColor: "bg-pink-500" },
  { name: "Brand B", logo: "/brands/brand1.png", fallbackColor: "bg-cyan-500" }
];

export default function BrandTicker() {
  return (
    <section className="py-16 bg-white dark:bg-gray-900 border-y border-gray-200 dark:border-gray-800 overflow-hidden">
      {/* <div className="mb-12 text-center">
        <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Brands we've worked with</h3>
        <p className="text-gray-600 dark:text-gray-400">Trusted by industry leaders across different sectors</p>
      </div> */}
      <div className="text-center mb-12">
  {/* Small Label */}
  {/* <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-600 px-4 py-2 rounded-full text-xs font-medium mb-4">
    <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 2L15.09 8.26L22 9L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9L8.91 8.26L12 2Z"/>
    </svg>
    Global Brands
  </div> */}

  {/* Big Title but same size as before */}
  <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
    Brands we’ve{" "}
    <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
      worked
    </span>{" "}
    with
  </h3>

  {/* Subtitle same as before */}
  <p className="text-gray-600 dark:text-gray-400">
    Trusted by industry leaders across different sectors
  </p>
</div>

      <div className="relative">
        <motion.div
          className="flex space-x-12"
          animate={{ x: [0, -160 * brands.length] }}
          transition={{
            duration: 45,
            repeat: Infinity,
            ease: "linear"
          }}
        >
          {[...brands, ...brands, ...brands].map((brand, index) => (
            <div
              key={index}
              className="bg-white dark:bg-gray-800 p-6 rounded-xl shrink-0 hover:shadow-lg transition-all duration-300 hover:scale-105 border border-gray-100 dark:border-gray-700"
            >
              <div className="relative w-24 h-24 rounded-lg flex items-center justify-center overflow-hidden bg-gray-50 dark:bg-gray-700">
                <Image
                  src={brand.logo}
                  alt={`${brand.name} logo`}
                  fill
                  className="w-full h-full object-contain filter grayscale hover:grayscale-0 transition-all duration-300 p-3"
                />
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
