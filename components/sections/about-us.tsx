// "use client"
// import { motion } from "framer-motion";
// import { Button } from "@/components/ui/button";
// import { Linkedin } from "lucide-react";
// import Image from "next/image";

// export default function AboutUs() {
//   return (
//     <section className="py-20 bg-white" id="about">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <motion.div 
//           className="text-center mb-16"
//           initial={{ opacity: 0, y: 30 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.8 }}
//         >
//           <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground-dark">
//             About Us
//           </h2>
//         </motion.div>

//         <div className="max-w-4xl mx-auto">
//           <motion.div
//             initial={{ opacity: 0, y: 30 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.8, delay: 0.2 }}
//             className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-3xl p-8 lg:p-12"
//           >
//             <div className="flex flex-col lg:flex-row items-center gap-8">
//               <div className="flex-shrink-0">
//                 <div className="relative w-48 h-48 rounded-full bg-gradient-to-r from-primary to-accent-purple p-2">
//                   <Image 
//                     src="/nimit-profile.jpg"
//                     alt="Nimit Kathuria"
//                     fill
//                     className="p-2 w-full h-full rounded-full object-cover"
//                   />
//                 </div>
//               </div>
              
//               <div className="flex-1 text-center lg:text-left">
//                 <h3 className="text-3xl font-bold text-foreground-dark mb-4">
//                   Nimit Kathuria
//                 </h3>
//                 <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
//                   I am Nimit, the founder of Cleershot, with over 14 years of experience in marketing & strategy. 
//                   I am an ISB alum, and I've helped 50+ brands scale their marketing operations through data-driven 
//                   strategies, fractional leadership, and cutting-edge GenAI implementation. My passion lies in 
//                   creative branding, content marketing and building systems that create sustainable, measurable 
//                   growth for ambitious companies.
//                 </p>
//                 <Button
//                   onClick={() => window.open('https://www.linkedin.com/in/nimitkathuria/', '_blank')}
//                   className="bg-[#0077B5] hover:bg-[#005885] text-white"
//                 >
//                   <Linkedin className="w-4 h-4 mr-2" />
//                   Connect on LinkedIn
//                 </Button>
//               </div>
//             </div>
//           </motion.div>
//         </div>
//       </div>
//     </section>
//   );
// }
"use client";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Linkedin } from "lucide-react";
import Image from "next/image";

export default function AboutUs() {
  const profiles = [
    {
      name: "Nimit Kathuria",
      image: "/nimit-profile.jpg",
      bio: "Nimit Kathuria is the founder of Cleershot, with 14+ years of experience in marketing, brand strategy, and growth. An ISB alum, he has worked with 50+ brands to scale their marketing operations through data-driven strategies, fractional leadership, and GenAI-led execution. His expertise spans creative branding, content marketing, and building systems that drive sustainable, measurable growth.",
      linkedin: "https://www.linkedin.com/in/nimitkathuria/",
    },
    {
      name: "Vikramjit Chadda",
      image: "/vikramjit-chadda.jpg",
      bio: "Vikramjit Chadda is an award-winning creative director and co-founder of Cleershot. He's a brand strategist and creative leader with 14+ years of experience across agencies (JWT, Mudra, McCann) and startups (Ola, Target, FoundIt). He has led brand and communication strategy for marquee names such as Naturals, RCB, The Hindu, Ola Electric, Target, Johnnie Walker, Peter England, Bharat Benz, and Licious, blending creative excellence with business impact.",
      linkedin: "https://www.linkedin.com/in/vikramthewriter/",
    },
  ];

  return (
    <section className="py-20 bg-white dark:bg-gray-900" id="about">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900 dark:text-white">
            About{" "}
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Us
            </span>
          </h2>
        </motion.div>

        {/* Profiles Grid */}
        <div className="grid lg:grid-cols-2 gap-10 max-w-6xl mx-auto">
          {profiles.map((profile, index) => (
            <motion.div
              key={profile.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 + index * 0.2 }}
              viewport={{ once: true }}
              className="bg-gradient-to-r from-purple-50 to-blue-50 dark:from-gray-800 dark:to-gray-700 
                         rounded-3xl p-8 lg:p-10 shadow-sm hover:shadow-md transition-all duration-300"
            >
              <div className="flex flex-col items-center text-center gap-6">
                {/* Profile Image */}
                <div className="relative w-40 h-40 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 p-2 shadow-md">
                  <Image
                    src={profile.image}
                    alt={profile.name}
                    fill
                    className="rounded-full object-cover p-1"
                  />
                </div>

                {/* Profile Info */}
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                    {profile.name}
                  </h3>
                  <p className="text-base text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                    {profile.bio}
                  </p>
                  <Button
                    onClick={() => window.open(profile.linkedin, "_blank")}
                    className="bg-[#0077B5] hover:bg-[#005885] text-white shadow-md"
                  >
                    <Linkedin className="w-4 h-4 mr-2" />
                    Connect on LinkedIn
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

