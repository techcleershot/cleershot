// "use client"
// import { useState } from "react";
// import { motion } from "framer-motion";
// import { Button } from "@/components/ui/button";
// import { Users, Briefcase, Handshake } from "lucide-react";

// const opportunityTypes = [
//   {
//     icon: Users,
//     title: "Full-Time Roles",
//     description: "Join our core team and grow with us",
//     color: "bg-primary text-white"
//   },
//   {
//     icon: Briefcase,
//     title: "Freelance Panel",
//     description: "Flexible projects for skilled professionals", 
//     color: "bg-accent-purple text-white"
//   },
//   {
//     icon: Handshake,
//     title: "Agency Partners",
//     description: "Collaborate and share opportunities",
//     color: "bg-emerald-500 text-white"
//   }
// ];

// export default function EnhancedCareers() {
//   const [selectedType, setSelectedType] = useState("full-time");

//   return (
//     <section className="py-20 bg-background-card">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="text-center mb-16">
//           <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground-dark">
//             Join Our Community
//           </h2>
//           <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
//             Whether you're looking for full-time opportunities, freelance work, or partnership collaboration.
//           </p>
//         </div>

//         {/* Opportunity Types */}
//         <div className="grid md:grid-cols-3 gap-8 mb-16">
//           {opportunityTypes.map((type, index) => (
//             <motion.div
//               key={type.title}
//               initial={{ opacity: 0, y: 50 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.6, delay: index * 0.1 }}
//               className="text-center"
//             >
//               <div className={`${type.color} rounded-2xl p-8 shadow-xl`}>
//                 <type.icon className="w-16 h-16 mx-auto mb-4" />
//                 <h3 className="text-2xl font-bold mb-4">{type.title}</h3>
//                 <p className="opacity-90">{type.description}</p>
//               </div>
//             </motion.div>
//           ))}
//         </div>

//         {/* Detailed Sections */}
//         <div className="space-y-16">
//           {/* Full-Time Careers */}
//           <motion.div
//             initial={{ opacity: 0, y: 30 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.8 }}
//             className="bg-white rounded-3xl p-8 shadow-xl border border-border-light"
//           >
//             <div className="text-center mb-8">
//               <Users className="w-12 h-12 text-primary mx-auto mb-4" />
//               <h3 className="text-3xl font-bold text-foreground-dark mb-4">Full-Time Opportunities</h3>
//               <p className="text-lg text-muted-foreground">
//                 Be part of our core team shaping the future of marketing for ambitious brands.
//               </p>
//             </div>
//             <div className="text-center">
//               <Button
//                 onClick={() => window.open('https://forms.gle/77Rxw5ghK9JVi4nZ9', '_blank')}
//                 className="bg-primary hover:bg-primary/90"
//               >
//                 Explore Career Opportunities
//               </Button>
//             </div>
//           </motion.div>

//           {/* Freelance Panel */}
//           <motion.div
//             initial={{ opacity: 0, y: 30 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.8, delay: 0.2 }}
//             className="bg-gradient-to-r from-accent-purple/10 to-purple-100 rounded-3xl p-8 shadow-xl border border-accent-purple/20"
//           >
//             <div className="text-center mb-8">
//               <Briefcase className="w-12 h-12 text-accent-purple mx-auto mb-4" />
//               <h3 className="text-3xl font-bold text-foreground-dark mb-4">Freelancer Panel</h3>
//               <p className="text-lg text-muted-foreground mb-6">
//                 We're building a curated panel of top freelancers across marketing disciplines. 
//                 Work on exciting projects with leading brands while maintaining your flexibility.
//               </p>
//               <div className="grid md:grid-cols-2 gap-6 text-left max-w-2xl mx-auto mb-8">
//                 <div>
//                   <h4 className="font-semibold text-foreground-dark mb-2">What we offer:</h4>
//                   <ul className="text-muted-foreground space-y-1 text-sm">
//                     <li>• Premium project opportunities</li>
//                     <li>• Competitive rates</li>
//                     <li>• Flexible scheduling</li>
//                     <li>• Professional development</li>
//                   </ul>
//                 </div>
//                 <div>
//                   <h4 className="font-semibold text-foreground-dark mb-2">We're looking for:</h4>
//                   <ul className="text-muted-foreground space-y-1 text-sm">
//                     <li>• Performance marketers</li>
//                     <li>• Content creators</li>
//                     <li>• Data analysts</li>
//                     <li>• Creative designers</li>
//                   </ul>
//                 </div>
//               </div>
//             </div>
//             <div className="text-center">
//               <Button
//                 onClick={() => window.open('https://forms.gle/77Rxw5ghK9JVi4nZ9', '_blank')}
//                 className="bg-accent-purple hover:bg-accent-purple/90"
//               >
//                 Join Our Freelance Panel
//               </Button>
//             </div>
//           </motion.div>

//           {/* Agency Partnership */}
//           <motion.div
//             initial={{ opacity: 0, y: 30 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.8, delay: 0.4 }}
//             className="bg-gradient-to-r from-emerald-50 to-green-100 rounded-3xl p-8 shadow-xl border border-emerald-200"
//           >
//             <div className="text-center mb-8">
//               <Handshake className="w-12 h-12 text-emerald-600 mx-auto mb-4" />
//               <h3 className="text-3xl font-bold text-foreground-dark mb-4">Agency Partners</h3>
//               <p className="text-lg text-muted-foreground mb-6">
//                 We believe in collaboration over competition. Partner with us to share opportunities, 
//                 resources, and create better outcomes for our clients.
//               </p>
//               <div className="grid md:grid-cols-2 gap-6 text-left max-w-2xl mx-auto mb-8">
//                 <div>
//                   <h4 className="font-semibold text-foreground-dark mb-2">We can refer to you:</h4>
//                   <ul className="text-muted-foreground space-y-1 text-sm">
//                     <li>• Projects outside our scope</li>
//                     <li>• Overflow capacity work</li>
//                     <li>• Specialized requirements</li>
//                     <li>• Geographic preferences</li>
//                   </ul>
//                 </div>
//                 <div>
//                   <h4 className="font-semibold text-foreground-dark mb-2">You can refer to us:</h4>
//                   <ul className="text-muted-foreground space-y-1 text-sm">
//                     <li>• Performance marketing</li>
//                     <li>• Marketing strategy</li>
//                     <li>• GenAI training</li>
//                     <li>• Data & analytics</li>
//                   </ul>
//                 </div>
//               </div>
//             </div>
//             <div className="text-center">
//               <Button
//                 onClick={() => window.open('https://forms.gle/Efj3jiEX5Ah2Xse7A', '_blank')}
//                 className="bg-emerald-600 hover:bg-emerald-700 text-white"
//               >
//                 Partner With Us
//               </Button>
//             </div>
//           </motion.div>
//         </div>
//       </div>
//     </section>
//   );
// }
"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
  Users,
  Briefcase,
  Handshake,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

const opportunityTypes = [
  {
    id: "full-time",
    icon: Users,
    title: "Full-Time Roles",
    subtitle: "Join our core team",
    description:
      "Be part of our core team shaping the future of marketing for ambitious brands.",
    accentColor: "text-purple-600",
    bgColor: "bg-gray-50",
    borderColor: "border-gray-200",
    buttonText: "Explore Career Opportunities",
    buttonLink: "https://forms.gle/77Rxw5ghK9JVi4nZ9",
    features: [
      {
        label: "What we offer",
        items: [
          "Competitive compensation",
          "Growth opportunities",
          "Flexible work culture",
          "Learning & development",
        ],
      },
    ],
  },
  {
    id: "freelance",
    icon: Briefcase,
    title: "Freelance Panel",
    subtitle: "Flexible projects",
    description:
      "We're building a curated panel of top freelancers across marketing disciplines. Work on exciting projects with leading brands while maintaining your flexibility.",
    accentColor: "text-purple-600",
    bgColor: "bg-gray-50",
    borderColor: "border-gray-200",
    buttonText: "Join Our Freelance Panel",
    buttonLink: "https://forms.gle/77Rxw5ghK9JVi4nZ9",
    features: [
      {
        label: "What we offer",
        items: [
          "Premium project opportunities",
          "Competitive rates",
          "Flexible scheduling",
          "Professional development",
        ],
      },
      {
        label: "We're looking for",
        items: [
          "Performance marketers",
          "Content creators",
          "Data analysts",
          "Creative designers",
        ],
      },
    ],
  },
  {
    id: "agency",
    icon: Handshake,
    title: "Agency Partners",
    subtitle: "Collaborate & grow",
    description:
      "We believe in collaboration over competition. Partner with us to share opportunities, resources, and create better outcomes for our clients.",
    accentColor: "text-purple-600",
    bgColor: "bg-gray-50",
    borderColor: "border-gray-200",
    buttonText: "Partner With Us",
    buttonLink: "https://forms.gle/Efj3jiEX5Ah2Xse7A",
    features: [
      {
        label: "We can refer to you",
        items: [
          "Projects outside our scope",
          "Overflow capacity work",
          "Specialized requirements",
          "Geographic preferences",
        ],
      },
      {
        label: "You can refer to us",
        items: [
          "Performance marketing",
          "Marketing strategy",
          "GenAI training",
          "Data & analytics",
        ],
      },
    ],
  },
];

export default function EnhancedCareers() {
  const [selectedType, setSelectedType] = useState("full-time");
  const selectedOpportunity = opportunityTypes.find(
    (type) => type.id === selectedType
  );

  return (
    <section className="py-20 bg-white" id="careers">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900">
            Join Our{" "}
            <span className="text-purple-600">Community</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Whether you're looking for full-time opportunities, freelance work,
            or partnership collaboration.
          </p>
        </motion.div>

        {/* Tabs */}
        <div className="flex flex-row flex-wrap justify-center gap-3 mb-12">
  {opportunityTypes.map((type) => (
    <motion.button
      key={type.id}
      onClick={() => setSelectedType(type.id)}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      className={`flex items-center gap-2 sm:gap-3 px-3 sm:px-6 py-2 sm:py-4 rounded-2xl font-semibold border text-sm sm:text-base transition-all duration-300 ${
        selectedType === type.id
          ? "bg-purple-600 text-white shadow-md"
          : "bg-white text-gray-700 border-gray-200 hover:bg-gray-50"
      }`}
    >
      <type.icon
        className={`w-4 h-4 sm:w-5 sm:h-5 ${
          selectedType === type.id ? "text-white" : type.accentColor
        }`}
      />
      <div className="text-left">
        <div className="font-bold">{type.title}</div>
        <div
          className={`text-[10px] sm:text-xs ${
            selectedType === type.id ? "text-white/80" : "text-gray-500"
          }`}
        >
          {type.subtitle}
        </div>
      </div>
    </motion.button>
  ))}
</div>


        {/* Content */}
        <AnimatePresence mode="wait">
          {selectedOpportunity && (
            <motion.div
              key={selectedType}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.5 }}
              className="max-w-5xl mx-auto"
            >
              <div
                className={`rounded-3xl shadow-md border ${selectedOpportunity.borderColor} overflow-hidden`}
              >
                {/* Header */}
                <div className="bg-purple-600 p-8 lg:p-12 text-white">
                  <div className="flex items-start gap-4 mb-6">
                    <div className="bg-white/20 backdrop-blur-sm p-4 rounded-2xl">
                      <selectedOpportunity.icon className="w-10 h-10" />
                    </div>
                    <div>
                      <h3 className="text-3xl font-bold mb-2">
                        {selectedOpportunity.title}
                      </h3>
                      <p className="text-white/90 leading-relaxed">
                        {selectedOpportunity.description}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Features */}
                <div className="p-8 lg:p-12 bg-gray-50">
                  <div
                    className={`grid ${
                      selectedOpportunity.features.length > 1
                        ? "md:grid-cols-2"
                        : "md:grid-cols-1"
                    } gap-6 mb-8`}
                  >
                    {selectedOpportunity.features.map((feature, idx) => (
                      <div
                        key={idx}
                        className={`bg-white border ${selectedOpportunity.borderColor} rounded-2xl p-6`}
                      >
                        <h4 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                          <span className="w-2 h-2 rounded-full bg-purple-600"></span>
                          {feature.label}
                        </h4>
                        <ul className="space-y-2">
                          {feature.items.map((item, i) => (
                            <li
                              key={i}
                              className="flex items-start gap-2 text-gray-700"
                            >
                              <CheckCircle2 className="w-4 h-4 mt-0.5 text-purple-600" />
                              <span className="text-sm">{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>

                  {/* CTA */}
                  <div className="text-center">
                    <Button
                      onClick={() =>
                        window.open(selectedOpportunity.buttonLink, "_blank")
                      }
                      className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-6 text-base rounded-xl shadow-md hover:shadow-lg transition-transform hover:-translate-y-1"
                      size="lg"
                    >
                      {selectedOpportunity.buttonText}
                      <ArrowRight className="ml-2 w-5 h-5" />
                    </Button>
                    <p className="text-sm text-gray-500 mt-4">
                      Takes less than 3 minutes to complete
                    </p>
                  </div>
                </div>
              </div>

              {/* Info cards */}
              <div className="flex flex-row flex-wrap justify-center gap-4 mt-8">
  {[
    {
      icon: CheckCircle2,
      title: "Quick Response",
      desc: "We review within 48 hours",
    },
    {
      icon: Users,
      title: "Join Our Network",
      desc: "Connect with top talent",
    },
    {
      icon: Handshake,
      title: "Transparent Process",
      desc: "Clear communication always",
    },
  ].map((card, i) => (
    <div
      key={i}
      className="flex flex-col items-center text-center bg-gray-50 border border-gray-200 
                 rounded-xl p-4 sm:p-5 w-[90px] sm:w-[160px] md:w-[200px] 
                 shadow-sm hover:shadow-md transition-all"
    >
      {/* Header + Icon combined on mobile */}
      <div className="flex items-center justify-center sm:flex-col sm:space-y-2 space-x-2 sm:space-x-0 mb-1">
        <div className="w-6 h-6 sm:w-10 sm:h-10 rounded-full bg-gray-100 flex items-center justify-center">
          <card.icon className="w-4 h-4 sm:w-5 sm:h-5 text-purple-600" />
        </div>
        <p className="hidden sm:block lg:block font-semibold text-gray-900 text-[11px] sm:text-sm md:text-base whitespace-nowrap">
          {card.title}
        </p>
      </div>

      <p className="text-[9px] sm:text-xs md:text-sm text-gray-500 mt-1 sm:mt-0">
        {card.desc}
      </p>
    </div>
  ))}
</div>

            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
