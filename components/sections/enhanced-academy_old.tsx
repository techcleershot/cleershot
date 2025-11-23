// "use client";
// import { motion } from "framer-motion";
// import { Button } from "@/components/ui/button";
// import AcademyLogo from "@/components/ui/academy-logo";
// import { BookOpen, Users, Award, Zap } from "lucide-react";

// const trainingPrograms = [
//   {
//     title: "GenAI Training for Enterprises",
//     points: [
//       "Transform marketing workflows with AI",
//       "Custom GenAI implementation strategies",
//       "Measurable ROI from AI adoption",
//     ],
//     instructor: "Enterprise Program",
//     color:
//       "border-purple-800 bg-gradient-to-br from-purple-800 to-indigo-900",
//     highlight: true,
//   },
//   {
//     title: "Science of Marketing",
//     instructor: "Yash Chandiramani",
//     points: [
//       "Data-driven marketing fundamentals",
//       "Statistical analysis for campaigns",
//       "Evidence-based decision making",
//     ],
//     color: "border-blue-800 bg-gradient-to-br from-blue-800 to-cyan-900",
//   },
//   {
//     title: "Digital Growth and Marketing Ecosystems",
//     subtitle: "SaaS, D2C and Services growth",
//     instructor: "Nimit Kathuria",
//     points: [
//       "Scalable growth frameworks",
//       "Multi-channel ecosystem design",
//       "Performance optimization strategies",
//     ],
//     color: "border-emerald-800 bg-gradient-to-br from-emerald-800 to-teal-900",
//   },
//   {
//     title: "The Art of Copywriting",
//     instructor: "Vikramjit Chadda",
//     points: [
//       "Persuasive writing techniques",
//       "Brand voice development",
//       "Conversion-focused copy",
//     ],
//     color: "border-orange-800 bg-gradient-to-br from-orange-800 to-red-900",
//   },
// ];

// const features = [
//   {
//     icon: BookOpen,
//     title: "Hands-on Learning",
//     description: "Real projects, real results",
//   },
//   {
//     icon: Users,
//     title: "Expert Mentorship",
//     description: "Learn from industry veterans",
//   },
//   {
//     icon: Award,
//     title: "Certification",
//     description: "Industry-recognized credentials",
//   },
//   {
//     icon: Zap,
//     title: "Job-Ready Skills",
//     description: "Immediately applicable knowledge",
//   },
// ];

// export default function EnhancedAcademy() {
//   return (
//     <section
//       className="py-20 bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900"
//       id="training"
//     >
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         {/* Academy Header */}
//         <motion.div
//           className="text-center mb-16"
//           initial={{ opacity: 0, y: 30 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.8 }}
//         >
//           <div className="flex sm:flex-row items-center justify-center gap-4 mb-6">
//             <AcademyLogo size="sm" className="w-20 h-20 sm:w-30 h-30" />
//             <h1 className="text-2xl sm:text-4xl font-bold tracking-tight bg-gradient-to-r from-purple-400 to-pink-600 bg-clip-text text-transparent">
//               Clearshot Academy
//             </h1>
//           </div>
//           <p className="text-body-medium text-white/80 max-w-3xl mx-auto">
//             Transform your marketing skills with cutting-edge training programs
//             designed for the modern marketer.
//           </p>
//         </motion.div>

//         {/* Features Grid */}
//         <div className="grid md:grid-cols-4 gap-8 mb-16 items-stretch">
//           {features.map((feature, index) => (
//             <motion.div
//               key={feature.title}
//               initial={{ opacity: 0, y: 30 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.6, delay: index * 0.1 }}
//               className="text-center"
//             >
//               <div className="h-full bg-white/10 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/20">
//                 <feature.icon className="w-12 h-12 text-white mx-auto mb-4" />
//                 <h3 className="text-h3-base font-semibold text-white mb-2">
//                   {feature.title}
//                 </h3>
//                 <p className="text-body-base text-white/70 w-full">
//                   {feature.description}
//                 </p>
//               </div>
//             </motion.div>
//           ))}
//         </div>

//         {/* Training Programs */}
//         <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
//           {trainingPrograms.map((program, index) => (
//             <motion.div
//               key={program.title}
//               initial={{ opacity: 0, y: 50 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.6, delay: index * 0.1 }}
//               className={`text-white rounded-2xl p-6 shadow-xl border-2 border-white/20 ${program.color}`}
//             >
//               {program.highlight && (
//                 <div className="bg-yellow-400 text-black text-xs font-bold px-3 py-1 rounded-full mb-4 inline-block">
//                   FEATURED
//                 </div>
//               )}
//               <h3 className="text-h3-base font-bold mb-2 text-white">
//                 {program.title}
//               </h3>
//               {program.subtitle && (
//                 <p className="text-sm text-white/80 mb-3 italic">
//                   {program.subtitle}
//                 </p>
//               )}
//               <p className="text-body-base text-white/70 mb-4">
//                 by {program.instructor}
//               </p>
//               <ul className="space-y-2 text-sm text-white/90">
//                 {program.points.map((point, pointIndex) => (
//                   <li key={pointIndex} className="flex items-start">
//                     <span className="text-white mr-2">•</span>
//                     {point}
//                   </li>
//                 ))}
//               </ul>
//             </motion.div>
//           ))}
//         </div>

//         {/* CTA Section */}
//         <motion.div
//           className="text-center"
//           initial={{ opacity: 0, y: 30 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.8, delay: 0.4 }}
//         >
//           <Button
//             onClick={() =>
//               window.open(
//                 "https://calendly.com/nimit-Clearshot/30min",
//                 "_blank"
//               )
//             }
//             size="lg"
//             className="bg-white text-purple-900 hover:bg-white/90 px-12 py-4 text-lg rounded-full shadow-xl font-semibold"
//           >
//             Explore Training Programs
//           </Button>
//         </motion.div>
//       </div>
//     </section>
//   );
// }
