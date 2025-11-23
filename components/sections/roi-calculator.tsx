"use client"
import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Calculator, TrendingUp } from "lucide-react";

export default function ROICalculator() {
  const [revenue, setRevenue] = useState(100000);
  const [marketingSpend, setMarketingSpend] = useState(10000);
  
  const currentROI = ((revenue - marketingSpend) / marketingSpend * 100).toFixed(1);
  const projectedROI = (parseFloat(currentROI) * 1.5).toFixed(1);
  const projectedLift = (parseFloat(projectedROI) - parseFloat(currentROI)).toFixed(1);

  return (
    <section className="py-16 bg-gradient-to-r from-slate-50 to-blue-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-8"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground-dark">
            ROI Calculator
          </h2>
          <p className="text-lg text-muted-foreground">
            Estimate your potential marketing ROI improvement
          </p>
        </motion.div>

        <div className="bg-white rounded-3xl p-8 shadow-xl border border-border-light">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Calculator Inputs */}
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-foreground-dark mb-2">
                  Monthly Revenue ($)
                </label>
                <input
                  type="range"
                  min="10000"
                  max="1000000"
                  step="10000"
                  value={revenue}
                  onChange={(e) => setRevenue(parseInt(e.target.value))}
                  className="w-full"
                />
                <div className="text-lg font-semibold text-primary mt-1">
                  ${revenue.toLocaleString()}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground-dark mb-2">
                  Marketing Spend ($)
                </label>
                <input
                  type="range"
                  min="1000"
                  max="100000"
                  step="1000"
                  value={marketingSpend}
                  onChange={(e) => setMarketingSpend(parseInt(e.target.value))}
                  className="w-full"
                />
                <div className="text-lg font-semibold text-primary mt-1">
                  ${marketingSpend.toLocaleString()}
                </div>
              </div>
            </div>

            {/* Results */}
            <div className="space-y-6">
              <div className="bg-gray-50 rounded-2xl p-6">
                <div className="flex items-center gap-3 mb-4">
                  <Calculator className="w-6 h-6 text-primary" />
                  <h3 className="text-lg font-semibold text-foreground-dark">Current ROI</h3>
                </div>
                <div className="text-3xl font-bold text-foreground-dark">
                  {currentROI}%
                </div>
              </div>

              <div className="bg-gradient-to-r from-primary/10 to-accent-purple/10 rounded-2xl p-6">
                <div className="flex items-center gap-3 mb-4">
                  <TrendingUp className="w-6 h-6 text-accent-purple" />
                  <h3 className="text-lg font-semibold text-foreground-dark">Projected ROI</h3>
                </div>
                <div className="text-3xl font-bold text-accent-purple">
                  {projectedROI}%
                </div>
                <div className="text-sm text-muted-foreground mt-2">
                  +{projectedLift}% improvement potential
                </div>
              </div>
            </div>
          </div>

          <div className="text-center mt-8">
            <Button
              onClick={() => window.open('https://calendly.com/nimit-Clearshot/30min', '_blank')}
              className="bg-primary hover:bg-primary/90 text-white px-8 py-3 rounded-full"
            >
              Get Your Custom ROI Analysis
            </Button>
            <p className="text-sm text-muted-foreground mt-2">
              *Projections based on typical client improvements
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}