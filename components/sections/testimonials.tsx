// "use client"
// import { motion } from "framer-motion";
// import { Card } from "@/components/ui/card";
// import Image from "next/image";

// const testimonials = [
//   {
//     name: "Deepshikha Kumar Anand",
//     role: "Founder & CEO, SpeakIn",
//     image: "/deepshikha_1755113970825.webp",
//     quote: "Cleershot has helped us bring more clarity and focus to our marketing. They've worked closely with our team to improve how we track results, fine-tune campaigns, and experiment with new ideas. It's been useful to have an external perspective that understands both strategy and execution."
//   },
//   {
//     name: "Yash Chandiramani",
//     role: "Founder, Admatazz",
//     image: "/yash_1755113970824.jpeg",
//     quote: "Nimit brings an unmatched creative spark to every project, backed by deep marketing insight. He doesn't rely on cookie-cutter solutions — instead, he approaches challenges from first principles, ensuring ideas are both fresh and effective."
//   },
//   {
//     name: "Ravneet Dhingra Bawa",
//     role: "Former AVP @ Endurance, PhD candidate at LSE",
//     image: "/ravneet_1755113970826.jpeg",
//     quote: "Nimit has a rare ability to cut through complexity and find workable solutions quickly. His mix of innovative thinking and practical execution has consistently delivered results in situations where others get stuck."
//   }
// ];

// export default function Testimonials() {
//   return (
//     <section className="py-24 bg-gray-50 dark:bg-gray-800" id="testimonials">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <motion.div
//           className="text-center mb-16"
//           initial={{ opacity: 0, y: 30 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.8, ease: "easeOut" }}
//           viewport={{ once: true }}
//         >
//           <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Real results from real partnerships</h3>
//           <p className="text-gray-600 dark:text-gray-400">What leaders say about working with us</p>
//         </motion.div>

//         <div className="grid md:grid-cols-3 gap-8">
//           {testimonials.map((testimonial, index) => (
//             <motion.div
//               key={index}
//               initial={{ opacity: 0, y: 30 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.6, delay: index * 0.2, ease: "easeOut" }}
//               viewport={{ once: true }}
//             >
//               <Card className="bg-white dark:bg-gray-900 p-8 shadow-lg hover:shadow-xl transition-shadow h-full">
//                 <div className="flex items-center mb-6">
//                   <Image
//                     src={testimonial.image}
//                     alt={testimonial.name}
//                     width={100}   // w-16 = 64px
//                     height={100}  // h-16 = 64px
//                     className="rounded-full object-cover mr-4"
//                   />
//                   <div>
//                     <h4 className="font-semibold">{testimonial.name}</h4>
//                     <p className="text-gray-600 dark:text-gray-400 text-sm">{testimonial.role}</p>
//                   </div>
//                 </div>
//                 <p className="text-gray-700 dark:text-gray-300 italic">
//                   "{testimonial.quote}"
//                 </p>
//               </Card>
//             </motion.div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }

"use client"
import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import Image from "next/image";

const testimonials = [
  {
    name: "Deepshikha Kumar Anand",
    role: "Founder & CEO, SpeakIn",
    image: "/deepshikha_1755113970825.webp",
    quote: "Cleershot has helped us bring more clarity and focus to our marketing. They've worked closely with our team to improve how we track results, fine-tune campaigns, and experiment with new ideas. It's been useful to have an external perspective that understands both strategy and execution."
  },
  {
    name: "Yash Chandiramani",
    role: "Founder, Admatazz",
    image: "/yash_1755113970824.jpeg",
    quote: "Nimit brings an unmatched creative spark to every project, backed by deep marketing insight. He doesn't rely on cookie-cutter solutions — instead, he approaches challenges from first principles, ensuring ideas are both fresh and effective."
  },
  {
    name: "Ravneet Dhingra Bawa",
    role: "Former AVP @ Endurance, PhD candidate at LSE",
    image: "/ravneet_1755113970826.jpeg",
    quote: "Nimit has a rare ability to cut through complexity and find workable solutions quickly. His mix of innovative thinking and practical execution has consistently delivered results in situations where others get stuck."
  }
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-gradient-to-br from-gray-50 via-white to-gray-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900" id="testimonials">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          <h3 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-purple-500 to-pink-600 bg-clip-text text-transparent mb-3">
            Real results from real partnerships
          </h3>
          <p className="text-gray-600 dark:text-gray-400 text-lg">
            What leaders say about working with us
          </p>
        </motion.div>

        {/* Mobile Horizontal Scroll */}
        <div className="md:hidden flex gap-6 overflow-x-auto snap-x snap-mandatory scrollbar-hide -mx-4 px-4 items-stretch pb-4 scrollbar-hide">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              className="min-w-[85%] snap-center"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              viewport={{ once: true }}
            >
              <Card className="h-full p-6 flex flex-col rounded-2xl shadow-lg">
                <div className="flex items-center gap-4 mb-6">
                  <Image
                    src={testimonial.image}
                    alt={testimonial.name}
                    width={128}
                    height={128}
                    className="w-16 h-16 rounded-full object-cover border-2 border-purple-400"
                  />
                  <div>
                    <h4 className="font-semibold text-lg text-gray-900 dark:text-white">
                      {testimonial.name}
                    </h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {testimonial.role}
                    </p>
                  </div>
                </div>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed relative pl-4 border-l-2 border-purple-400/50 italic">
                  “{testimonial.quote}”
                </p>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Desktop Grid */}
        <div className="hidden md:grid gap-8 md:grid-cols-2 lg:grid-cols-3 items-stretch">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2, ease: "easeOut" }}
              viewport={{ once: true }}
            >
              <Card className="h-full p-6 flex flex-col rounded-2xl shadow-lg">
                <div className="flex items-center gap-4 mb-6">
                  <Image
                    src={testimonial.image}
                    alt={testimonial.name}
                    width={128}
                    height={128}
                    className="w-16 h-16 rounded-full object-cover border-2 border-purple-400"
                  />
                  <div>
                    <h4 className="font-semibold text-lg text-gray-900 dark:text-white">
                      {testimonial.name}
                    </h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {testimonial.role}
                    </p>
                  </div>
                </div>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed relative pl-4 border-l-2 border-purple-400/50 italic">
                  “{testimonial.quote}”
                </p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
