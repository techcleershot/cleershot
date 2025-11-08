"use client"
import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Users, Brain, Rocket, Check, Bot } from "lucide-react";

const features = [
  {
    title: "Who it's for",
    icon: Users,
    items: [
      "Finance teams",
      "CXOs & executives", 
      "Operations",
      "Sales teams",
      "Marketers"
    ],
    gradient: "from-blue-500 to-purple-500",
    checkColor: "text-blue-400"
  },
  {
    title: "What we train on",
    icon: Brain,
    items: [
      "Prompting mastery",
      "AI tool ecosystem",
      "Workflow automation",
      "Creative AI applications",
      "Vibe-coding techniques"
    ],
    gradient: "from-purple-500 to-pink-500",
    checkColor: "text-purple-400"
  },
  {
    title: "Ready to transform?",
    icon: Rocket,
    items: [],
    gradient: "from-green-500 to-blue-500",
    isAction: true
  }
];

export default function GenAITraining() {
  return (
    <section className="py-24 bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 relative overflow-hidden" id="training">
      <div className="absolute inset-0">
        <div className="w-full h-full" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%236366f1' fill-opacity='0.05'%3E%3Ccircle cx='10' cy='10' r='2'/%3E%3Ccircle cx='30' cy='10' r='2'/%3E%3Ccircle cx='50' cy='10' r='2'/%3E%3Ccircle cx='10' cy='30' r='2'/%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3Ccircle cx='50' cy='30' r='2'/%3E%3Ccircle cx='10' cy='50' r='2'/%3E%3Ccircle cx='30' cy='50' r='2'/%3E%3Ccircle cx='50' cy='50' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }}></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          <div className="inline-flex items-center bg-gradient-to-r from-blue-500/20 to-purple-500/20 backdrop-blur rounded-full px-6 py-2 mb-6">
            <Bot className="w-5 h-5 text-blue-400 mr-2" />
            <span className="text-blue-300 font-semibold">AI TRAINING</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            GenAI Training for Enterprises
          </h2>
          <p className="text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed mb-4">
            We train enterprise teams in GenAI — across marketing, research, ops, and comms. 
          </p>
          <p className="text-lg text-gray-400 max-w-4xl mx-auto">
            This space changes daily. We track it, so you don't have to. 14+ years of teaching experience — from college classrooms to large corporate teams.
          </p>
        </motion.div>
        
        <div className="grid lg:grid-cols-3 gap-8 mb-12">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2, ease: "easeOut" }}
              viewport={{ once: true }}
            >
              {feature.isAction ? (
                <Card className="bg-gradient-to-br from-blue-600/30 to-purple-600/30 backdrop-blur-md border-2 border-blue-400/30 rounded-2xl p-8 text-center h-full flex flex-col justify-center">
                  <div className={`w-16 h-16 bg-gradient-to-r ${feature.gradient} rounded-xl flex items-center justify-center mb-6 mx-auto`}>
                    <feature.icon className="text-2xl text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-4">{feature.title}</h3>
                  <p className="text-gray-300 mb-8">Book a custom training session tailored to your team's specific needs and industry challenges.</p>
                  <Button className="w-full bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white py-4 rounded-xl font-semibold text-lg transition-all transform hover:scale-105">
                    Book Custom Training
                  </Button>
                </Card>
              ) : (
                <Card className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-8 hover:bg-white/15 transition-all h-full">
                  <div className={`w-16 h-16 bg-gradient-to-r ${feature.gradient} rounded-xl flex items-center justify-center mb-6`}>
                    <feature.icon className="text-2xl text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-4">{feature.title}</h3>
                  <ul className="text-gray-300 space-y-3">
                    {feature.items.map((item, itemIndex) => (
                      <li key={itemIndex} className="flex items-center">
                        <Check className={`w-5 h-5 ${feature.checkColor} mr-3`} />
                        {item}
                      </li>
                    ))}
                  </ul>
                </Card>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
