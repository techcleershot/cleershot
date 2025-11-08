"use client"
import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Bus, ChartScatter, GraduationCap, Handshake, Check } from "lucide-react";

const services = [
  {
    title: "Fractional CMO",
    description: "Strategic marketing leadership as an internal consultant. Fixed hours, hourly rate structure.",
    icon: Bus,
    features: [
      "Strategic planning",
      "Team mentoring",
      "Performance oversight"
    ],
    buttonText: "Learn More",
    buttonVariant: "default" as const,
    accent: "bg-primary-100 dark:bg-primary-900",
    iconColor: "text-primary-600 dark:text-primary-400"
  },
  {
    title: "Project/Retainer",
    description: "Performance marketing, creative strategy, and social media marketing on project basis.",
    icon: ChartScatter,
    features: [
      "Campaign execution",
      "Creative development",
      "Social media strategy"
    ],
    buttonText: "Get Quote",
    buttonVariant: "default" as const,
    accent: "bg-accent-emerald/20",
    iconColor: "text-accent-emerald",
    buttonClass: "bg-accent-emerald hover:bg-green-600"
  },
  {
    title: "Training",
    description: "One-time or recurring training programs to make your team self-sufficient.",
    icon: GraduationCap,
    features: [
      "Custom curricula",
      "Hands-on workshops",
      "Ongoing support"
    ],
    buttonText: "Book Training",
    buttonVariant: "default" as const,
    accent: "bg-accent-amber/20",
    iconColor: "text-accent-amber",
    buttonClass: "bg-accent-amber hover:bg-amber-600"
  },
  {
    title: "Zero Risk Partnership",
    description: "Zero fees upfront. We take a cut of incremental sales. Lifetime partnership.",
    icon: Handshake,
    features: [
      "No upfront costs",
      "Revenue sharing model",
      "Long-term alignment"
    ],
    buttonText: "Discuss Partnership",
    buttonVariant: "default" as const,
    accent: "bg-primary-600",
    iconColor: "text-white",
    cardClass: "bg-gradient-to-br from-primary-50 to-purple-50 dark:from-gray-800 dark:to-primary-900 border-2 border-primary-200 dark:border-primary-700",
    buttonClass: "bg-primary-600 hover:bg-primary-700 animate-pulse"
  }
];

export default function Services() {
  return (
    <section className="py-24 bg-gray-50 dark:bg-gray-800" id="services">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold mb-4">Ways of engaging</h2>
          <p className="text-xl text-gray-600 dark:text-gray-400">Choose the partnership model that fits your needs</p>
        </motion.div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" }}
              viewport={{ once: true }}
            >
              <Card className={`${service.cardClass || 'bg-white dark:bg-gray-900'} p-8 shadow-lg hover:shadow-xl transition-all transform hover:scale-105 h-full flex flex-col`}>
                <div className={`w-16 h-16 ${service.accent} rounded-xl flex items-center justify-center mb-6`}>
                  <service.icon className={`text-2xl ${service.iconColor}`} />
                </div>
                <h3 className="text-xl font-bold mb-4">{service.title}</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-6 text-sm leading-relaxed flex-grow">
                  {service.description}
                </p>
                <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-2 mb-8">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center">
                      <Check className="w-4 h-4 text-accent-emerald mr-2" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button className={`w-full py-3 font-semibold transition-colors ${service.buttonClass || ''}`}>
                  {service.buttonText}
                </Button>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
