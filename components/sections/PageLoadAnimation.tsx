"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Logo from "@/components/ui/logo";

export default function PageLoadAnimation({ children }: { children: React.ReactNode }) {
  const [isLoading, setIsLoading] = useState(true);
  const [logoAtCenter, setLogoAtCenter] = useState(false);

  useEffect(() => {
    // Step 1: Move logo to center
    const timer1 = setTimeout(() => setLogoAtCenter(true), 100);

    // Step 2: Load content after logo reaches center
    const timer2 = setTimeout(() => setIsLoading(false), 2000);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, []);

  return (
    <div className="relative w-full h-screen overflow-hidden">
      {/* Full-page gradient background */}
      <AnimatePresence>
        {isLoading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            className="fixed inset-0 z-50 bg-gradient-to-br from-blue-600 to-purple-600 flex justify-center items-center"
          >
            {/* Logo Animation */}
            <motion.div
              layoutId="logo"
              initial={{ y: 0, scale: 1 }}
              animate={logoAtCenter ? { scale: 1.3 } : { scale: 1 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            >
              <Logo size="xl" variant="icon" className="text-white" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Page Content */}
      <div className={`relative z-0 transition-opacity duration-1000 ${isLoading ? "opacity-0" : "opacity-100"}`}>
        {children}
      </div>
    </div>
  );
}
