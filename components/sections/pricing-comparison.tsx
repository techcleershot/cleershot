"use client"
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

const pricingPlans = [
  {
    title: "Fractional CMO",
    price: "₹7,500",
    unit: "/ hour",
    description: "Strategic marketing leadership on demand",
    features: [
      "Strategic planning & execution",
      "Team leadership & mentoring",
      "Performance optimization",
      "Board-level reporting"
    ],
    color: "border-primary",
    buttonColor: "bg-primary hover:bg-primary/90"
  },
  {
    title: "Project / Retainer",
    price: "Custom",
    unit: "pricing",
    description: "Social media & performance marketing",
    features: [
      "Social media management",
      "Performance marketing campaigns",
      "Content creation & strategy",
      "Monthly performance reports"
    ],
    color: "border-accent-purple",
    buttonColor: "bg-accent-purple hover:bg-accent-purple/90"
  },
  {
    title: "Training",
    price: "₹2,00,000",
    unit: "starting",
    description: "Comprehensive team upskilling programs",
    features: [
      "Custom curriculum design",
      "Hands-on workshops",
      "Certification programs",
      "Ongoing support & mentoring"
    ],
    color: "border-emerald-500",
    buttonColor: "bg-emerald-500 hover:bg-emerald-600"
  },
  {
    title: "Zero-Risk",
    price: "20%",
    unit: "of incremental business",
    description: "Performance-based partnership for lifetime",
    features: [
      "No upfront costs",
      "Results-driven approach",
      "Lifetime partnership",
      "Shared success model"
    ],
    color: "border-amber-500",
    buttonColor: "bg-amber-500 hover:bg-amber-600",
    popular: true
  }
];

export default function PricingComparison() {
  return (
    <section className="py-20 bg-background-light" id="services">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground-dark">
            Ways of Engaging
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Choose the engagement model that fits your business needs and growth stage.
          </p>
        </div>

        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-8">
          {pricingPlans.map((plan, index) => (
            <motion.div
              key={plan.title}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`relative bg-white rounded-3xl p-6 shadow-xl border-2 ${plan.color} ${
                plan.popular ? 'scale-105 ring-4 ring-primary/20' : ''
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-primary text-white px-6 py-2 rounded-full text-sm font-semibold">
                    Most Popular
                  </span>
                </div>
              )}

              <div className="text-center mb-6">
                <h3 className="text-xl font-bold mb-2 text-foreground-dark">{plan.title}</h3>
                <div className="mb-3">
                  <span className="text-3xl font-black text-foreground-dark">{plan.price}</span>
                  <span className="text-muted-foreground ml-2 text-sm">{plan.unit}</span>
                </div>
                <p className="text-muted-foreground text-sm">{plan.description}</p>
              </div>

              <ul className="space-y-2.5 mb-6">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-foreground-dark text-sm leading-tight">{feature}</span>
                  </li>
                ))}
              </ul>

              <Button 
                onClick={() => window.open('https://calendly.com/nimit-cleershot/30min', '_blank')}
                className={`w-full ${plan.buttonColor} text-white`}
              >
                Book Consultation
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}