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
      bio: "Nimit Kathuria is the founder of Clearshot, with 14+ years of experience in marketing, brand strategy, and growth. An ISB alum, he has worked with 50+ brands to scale their marketing operations through data-driven strategies, fractional leadership, and GenAI-led execution. His expertise spans creative branding, content marketing, and building systems that drive sustainable, measurable growth.",
      linkedin: "https://www.linkedin.com/in/nimitkathuria/",
    },
    {
      name: "Vikramjit Chadda",
      image: "/vikramjit-chadda.jpg",
      bio: "Vikramjit Chadda is an award-winning creative director and co-founder of Clearshot. He's a brand strategist and creative leader with 14+ years of experience across agencies (JWT, Mudra, McCann) and startups (Ola, Target, FoundIt). He has led brand and communication strategy for marquee names such as Naturals, RCB, The Hindu, Ola Electric, Target, Johnnie Walker, Peter England, Bharat Benz, and Licious, blending creative excellence with business impact.",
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

