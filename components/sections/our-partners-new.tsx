// "use client";
// import { motion } from "framer-motion";
// import Image from "next/image";
// import { useState } from "react";

// // const partners = [
// //   {
// //     name: "Admatazz",
// //     logo: "/tools/Admatazz.jpg",
// //     website: "https://www.linkedin.com/company/admatazz/?originalSubdomain=in",
// //     description: "Digital Marketing Excellence"
// //   },
// //   {
// //     name: "Curio Revelio",
// //     logo: "/tools/curio2.png",
// //     website: "https://www.curiorevelio.com/",
// //     description: "Creative Solutions"
// //   },
// //   {
// //     name: "OMLogic",
// //     logo: "/tools/omLogic.png",
// //     website: "https://omlogic.com",
// //     description: "Technology Innovation"
// //   },
// //   {
// //     name: "Forest Films",
// //     logo: "/partners/forestfilms.png",
// //     website: "https://forestfilms.in",
// //     description: "Visual Storytelling"
// //   },
// //   {
// //     name: "Hypercode",
// //     logo: "/partners/hypercode.png",
// //     website: "https://hypercode.tech",
// //     description: "Development Solutions"
// //   },
// //   {
// //     name: "Search Indicators",
// //     logo: "/partners/searchindicators.png",
// //     website: "https://searchindicators.com",
// //     description: "Analytics & Insights"
// //   },
// // ];
// const partners = [
//   {
//     name: "Admatazz",
//     logo: "/tools/Admatazz.jpg",
//     website: "https://www.linkedin.com/company/admatazz/?originalSubdomain=in",
//     description: "Digital Marketing Excellence",
//     gradient: "from-blue-500 to-purple-600"
//   },
//   {
//     name: "Curio Revelio",
//     logo: "/tools/curio2.png",
//     website: "https://www.curiorevelio.com/",
//     description: "Creative Solutions",
//     gradient: "from-green-400 to-teal-500"
//   },
//   {
//     name: "OMLogic",
//     logo: "/tools/omLogic.png",
//     website: "https://omlogic.com",
//     description: "Technology Innovation",
//     gradient: "from-pink-500 to-red-500"
//   },
//   {
//     name: "Forest Films",
//     logo: "/tools/forestfilms.png",
//     website: "https://forestfilms.in",
//     description: "Visual Storytelling",
//     gradient: "from-yellow-400 to-orange-500"
//   },
//   {
//     name: "Hypercode",
//     logo: "/tools/hypercode.png",
//     website: "https://hypercode.tech",
//     description: "Development Solutions",
//     gradient: "from-indigo-500 to-blue-400"
//   },
//   {
//     name: "Search Indicators",
//     logo: "/tools/searchindicators.png",
//     website: "https://searchindicators.com",
//     description: "Analytics & Insights",
//     gradient: "from-purple-500 to-pink-400"
//   },
// ];

// export default function OurPartners() {
//   const [hoveredIndex, setHoveredIndex] = useState(null);

//   const containerVariants = {
//     hidden: { opacity: 0 },
//     visible: {
//       opacity: 1,
//       transition: {
//         staggerChildren: 0.1,
//         delayChildren: 0.2
//       }
//     }
//   };

//   const itemVariants = {
//     hidden: { 
//       opacity: 0, 
//       y: 30,
//       scale: 0.9
//     },
//     visible: { 
//       opacity: 1, 
//       y: 0,
//       scale: 1,
//       transition: {
//         type: "spring",
//         stiffness: 100,
//         damping: 15
//       }
//     }
//   };

//   return (
//     // <section className="relative py-20 lg:py-32 overflow-hidden" id="partners">
//     <section className="relative py-20 lg:py-32 overflow-hidden bg-white" id="partners">
//       {/* Background with subtle pattern */}
//       {/* <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-white to-blue-50/30"></div>
//       <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(59,130,246,0.05),transparent_50%)]"></div> */}
      
//       <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         {/* Header Section */}
//         <div className="text-center mb-16 lg:mb-24">
//       <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-600 px-4 py-2 rounded-full text-sm font-medium mb-6">
//         <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
//           <path d="M12 2L15.09 8.26L22 9L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9L8.91 8.26L12 2Z"/>
//         </svg>
//         Trusted Partners
//       </div>
      
//       <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 bg-clip-text text-transparent leading-tight">
//         Friends of{" "}
//         <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
//           Cleershot
//         </span>
//       </h2>
      
//       <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
//         Trusted collaborators who help us deliver exceptional results and drive innovation forward
//       </p>
//     </div>

//         {/* Partners Grid */}
//         <motion.div 
//           variants={containerVariants}
//           initial="hidden"
//           animate="visible"
//           className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mb-16"
//         >
//           {partners.map((partner, index) => (
//             <motion.div
//               key={partner.name}
//               variants={itemVariants}
//               onMouseEnter={() => setHoveredIndex(index)}
//               onMouseLeave={() => setHoveredIndex(null)}
//               onClick={() => window.open(partner.website, "_blank")}
//               className="group relative bg-white/80 backdrop-blur-sm rounded-3xl p-6 lg:p-8 shadow-sm border border-gray-200/50 hover:shadow-xl hover:shadow-blue-500/10 transition-all duration-500 cursor-pointer overflow-hidden"
//             >
//               {/* Animated background gradient */}
//               <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-purple-500/5 to-pink-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
//               {/* Hover glow effect */}
//               <div className="absolute -inset-px bg-gradient-to-r from-blue-500/20 via-purple-500/20 to-pink-500/20 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-sm"></div>
              
//               <div className="relative z-10 flex flex-col items-center text-center h-full">
//                 {/* Logo Container */}
//                 <div className="relative w-24 h-24 sm:w-28 sm:h-28 lg:w-32 lg:h-32 mb-6 group-hover:scale-110 transition-transform duration-500 ease-out">
//                   {/* <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl group-hover:from-purple-500 group-hover:to-pink-500 transition-all duration-500"></div> */}
//                   <div className={`absolute inset-0 bg-gradient-to-br ${partner.gradient} rounded-2xl group-hover:from-purple-500 group-hover:to-pink-500 transition-all duration-500`}></div>

//                   <div className="relative w-full h-full p-3 flex items-center justify-center">
//                     <Image
//                       src={partner.logo}
//                       alt={partner.name}
//                       width={120}
//                       height={120}
//                       className="object-contain filter group-hover:brightness-110 transition-all duration-300"
//                     />
//                   </div>
                  
//                   {/* Animated ring */}
//                   <div className="absolute -inset-2 border-2 border-transparent group-hover:border-purple-300 rounded-3xl transition-all duration-500"></div>
//                 </div>

//                 {/* Content */}
//                 <div className="flex-1 flex flex-col justify-center">
//                   <h3 className="text-xl lg:text-2xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors duration-300">
//                     {partner.name}
//                   </h3>
                  
//                   <p className="text-sm lg:text-base text-gray-600 group-hover:text-gray-700 transition-colors duration-300 font-medium">
//                     {partner.description}
//                   </p>
//                 </div>

//                 {/* Visit indicator */}
//                 <div className="mt-4 flex items-center gap-2 text-blue-600 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
//                   <span className="text-sm font-medium">Visit</span>
//                   <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
//                   </svg>
//                 </div>
//               </div>
//             </motion.div>
//           ))}
//         </motion.div>

//         {/* CTA Section */}
//         <motion.div 
//           initial={{ opacity: 0, y: 30 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.8, delay: 0.6 }}
//           className="text-center"
//         >
//           <div className="bg-gradient-to-r from-blue-50 via-white to-purple-50 rounded-3xl p-8 lg:p-12 border border-gray-200/50 shadow-sm">
//             <div className="max-w-2xl mx-auto">
//               <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-4">
//                 Ready to{" "}
//                 <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
//                   collaborate
//                 </span>
//                 ?
//               </h3>
              
//               <p className="text-gray-600 mb-8 text-lg leading-relaxed">
//                 Join our network of trusted partners and let's create something amazing together
//               </p>
              
//               <button
//                  onClick={() => window.open("https://forms.gle/Efj3jiEX5Ah2Xse7A", "_blank")}
//                  className="group relative inline-flex items-center gap-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-4 rounded-2xl font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-300"
//                >
//                  <span>Let's Collaborate</span>
//                  <svg 
//                    className="w-5 h-5 transform group-hover:translate-x-1 transition-transform duration-300" 
//                    fill="none" 
//                    stroke="currentColor" 
//                    viewBox="0 0 24 24"
//                  >
//                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
//                  </svg>

//                  {/* Glow effect */}
//                  <div className="absolute -inset-px bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl blur opacity-30 group-hover:opacity-50 transition-opacity duration-300 -z-10"></div>
//                </button>
//             </div>
//           </div>
//         </motion.div>
//       </div>
//     </section>
//   );
// }
"use client";
import { motion } from "framer-motion";
import Image from "next/image";

const partners = [
  {
    name: "Admatazz",
    logo: "/tools/Admatazz.jpg",
    website:
      "https://www.linkedin.com/company/admatazz/?originalSubdomain=in",
  },
  {
    name: "Curio Revelio",
    logo: "/tools/curio2.png",
    website: "https://www.curiorevelio.com/",
  },
  {
    name: "OMLogic",
    logo: "/tools/omLogic.png",
    website: "https://omlogic.com",
  },
  {
    name: "Forest Films",
    logo: "/tools/forestfilms.png",
    website: "https://forestfilms.in",
  },
  {
    name: "Hypercode",
    logo: "/tools/hypercode.png",
    website: "https://hypercode.tech",
  },
  {
    name: "Search Indicators",
    logo: "/tools/searchindicators.png",
    website: "https://searchindicators.com",
  },
];

export default function OurPartners() {
  return (
    <section
      id="partners"
      className="relative py-16 sm:py-20 lg:py-28 bg-white border-t border-gray-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        {/* Left column */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {/* Label */}
            <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-600 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs font-medium mb-4">
              <svg
                className="w-3.5 h-3.5"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M12 2L15.09 8.26L22 9L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9L8.91 8.26L12 2Z" />
              </svg>
              Our Partners
            </div>

            {/* Heading */}
            <h2 className="text-3xl sm:text-4xl lg:text-6xl font-bold tracking-tight leading-tight mb-6">
              Partners who{" "}
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                elevate our vision
              </span>
            </h2>

            {/* Subtext */}
            <p className="text-base sm:text-lg text-gray-600 max-w-lg leading-relaxed">
              We collaborate with some of the most forward-thinking companies,
              sharing creativity, innovation, and impact at every step.
            </p>
          </motion.div>
        </div>

        {/* Right column (mosaic grid) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 sm:gap-8">
          {partners.map((partner, i) => (
            <motion.div
              key={partner.name}
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ scale: 1.05 }}
              onClick={() => window.open(partner.website, "_blank")}
              className="group relative cursor-pointer"
            >
              <div className="relative aspect-square flex items-center justify-center rounded-xl sm:rounded-2xl shadow-sm border border-gray-200 overflow-hidden transition-all duration-300 hover:shadow-xl">
                {/* Gradient bg */}
                <div className="absolute inset-0 bg-gradient-to-br from-purple-100 via-gray-100 to-gray-200 group-hover:from-blue-100 group-hover:via-purple-100 group-hover:to-gray-50 transition-all duration-500" />

                {/* Logo with float animation */}
                <motion.div
                  animate={{ y: [0, -6, 0] }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="relative w-full h-full flex items-center justify-center p-4 sm:p-6"
                >
                  <Image
                    src={partner.logo}
                    alt={partner.name}
                    width={100}
                    height={100}
                    className="object-contain transition-transform duration-500 group-hover:scale-110 drop-shadow-[0_1px_4px_rgba(0,0,0,0.8)]"
                  />
                </motion.div>
              </div>

              {/* Partner name */}
              <motion.p
                className="absolute bottom-2 left-2 text-[10px] sm:text-xs font-medium text-gray-500 group-hover:text-gray-800"
                initial={{ opacity: 0, y: 6 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
              >
                {partner.name}
              </motion.p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="mt-16 sm:mt-20 lg:mt-24 text-center">
        <button
          onClick={() =>
            window.open("https://forms.gle/Efj3jiEX5Ah2Xse7A", "_blank")
          }
          className="group relative inline-flex items-center gap-2 sm:gap-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-xl sm:rounded-2xl font-semibold text-base sm:text-lg shadow-lg hover:shadow-xl transition-all duration-300"
        >
          <span>Let’s Collaborate</span>
          <svg
            className="w-4 h-4 sm:w-5 sm:h-5 transform group-hover:translate-x-1 transition-transform duration-300"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M17 8l4 4m0 0l-4 4m4-4H3"
            />
          </svg>
        </button>
      </div>
    </section>
  );
}
