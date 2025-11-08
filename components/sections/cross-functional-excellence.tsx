"use client"
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export default function CrossFunctionalExcellence() {
  return (
    <section className="py-16 bg-gradient-to-r from-slate-50 to-gray-100">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-8 text-foreground-dark">
            Cross Functional Excellence
          </h2>
          
          <blockquote className="text-xl md:text-2xl text-muted-foreground italic mb-6 leading-relaxed">
            "You do not rise to the level of your goals. You fall to the level of your systems."
          </blockquote>
          
          <p className="text-lg text-muted-foreground mb-8">
            — James Clear
          </p>
          
          <Button 
            className="bg-primary hover:bg-primary/90 text-white"
            onClick={() => window.open('/systems', '_blank')}
          >
            Read More
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </motion.div>
      </div>
    </section>
  );
}