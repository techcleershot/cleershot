"use client";
import { useState, useEffect, useRef } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import Logo from "@/components/ui/logo";
import { motion, AnimatePresence } from "framer-motion";

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolledPastHero, setScrolledPastHero] = useState(false);
  const [showNav, setShowNav] = useState(true);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const hero = document.getElementById("hero");
      if (!hero) return;

      const heroBottom = hero.getBoundingClientRect().bottom;
      const currentScrollY = window.scrollY;

      // 1️⃣ Detect if user has scrolled past hero
      setScrolledPastHero(heroBottom <= 0);

      // 2️⃣ Detect scroll direction
      const isScrollingDown = currentScrollY > lastScrollY.current;

      // 3️⃣ Logic for showing/hiding navbar
      if (heroBottom <= 0) {
        // Past hero: hide when scrolling down, show when scrolling up
        if (isScrollingDown) {
          setShowNav(false);
        } else {
          setShowNav(true);
        }
      } else {
        // Inside hero: always show navbar
        setShowNav(true);
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Prevent body scroll when menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsOpen(false);
    }
  };

  const menuItems = [
    { id: "work", label: "Work & Process", number: "01" },
    { id: "services", label: "Services", number: "02" },
    { id: "training", label: "Academy", number: "03" },
  ];

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 
        ${showNav ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0"}
        ${scrolledPastHero ? "bg-black/70 backdrop-blur-md" : "bg-transparent"}`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 sm:mt-4">
            {/* Logo */}
            <Logo
              variant="horizontal"
              size="xl"
              className="text-white relative z-[110]"
              style={{ textShadow: "0 2px 4px rgba(0,0,0,0.3)" }}
            />

            {/* Desktop Nav */}
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-6">
                <button
                  onClick={() => scrollToSection("work")}
                  className="text-white hover:text-primary transition-colors"
                >
                  Work & Process
                </button>
                <button
                  onClick={() => scrollToSection("services")}
                  className="text-white hover:text-primary transition-colors"
                >
                  Services
                </button>
                <button
                  onClick={() => scrollToSection("training")}
                  className="text-white hover:text-primary transition-colors"
                >
                  Academy
                </button>
                <Button
                  onClick={() =>
                    window.open(
                      "https://calendly.com/nimit-Clearshot/30min",
                      "_blank"
                    )
                  }
                  className="bg-gradient-to-r from-primary to-accent-purple hover:opacity-90 text-white"
                >
                  Book Meeting
                </Button>
              </div>
            </div>

            {/* Mobile Nav Button */}
            <div className="md:hidden">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsOpen(!isOpen)}
                className="text-white hover:text-primary relative z-[110]"
              >
                {isOpen ? (
                  <X className="h-6 w-6" />
                ) : (
                  <Menu className="h-6 w-6" />
                )}
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Full Screen Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[100] md:hidden"
          >
            {/* Background with blur */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-gradient-to-br from-gray-900 via-black to-gray-900"
            />

<button
        onClick={() => setIsOpen(false)}
        className="absolute top-6 right-6 text-white z-[120]"
      >
        <X className="h-6 w-6" />
      </button>

            {/* Animated background pattern */}
            <div className="absolute inset-0 opacity-5">
              <div className="absolute top-0 left-0 w-full h-full">
                {[...Array(6)].map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: i * 0.1, duration: 0.5 }}
                    className="absolute w-32 h-32 border border-white/20 rounded-full"
                    style={{
                      top: `${Math.random() * 100}%`,
                      left: `${Math.random() * 100}%`,
                    }}
                  />
                ))}
              </div>
            </div>

            {/* Menu Content */}
            <div className="relative h-full flex flex-col justify-center px-8 pt-20">
              {/* Navigation Items */}
              <nav className="space-y-2 mb-12">
                {menuItems.map((item, index) => (
                  <motion.button
                    key={item.id}
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -50 }}
                    transition={{ delay: index * 0.1, duration: 0.4 }}
                    onClick={() => scrollToSection(item.id)}
                    className="group w-full text-left py-4 flex items-center gap-4 border-b border-white/10 hover:border-white/30 transition-all"
                  >
                    <span className="text-sm font-mono text-gray-500 group-hover:text-primary transition-colors">
                      {item.number}
                    </span>
                    <span className="text-3xl font-bold text-white group-hover:text-primary transition-colors group-hover:translate-x-2 transform duration-300">
                      {item.label}
                    </span>
                  </motion.button>
                ))}
              </nav>

              {/* CTA Button */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ delay: 0.4, duration: 0.4 }}
              >
                <Button
                  onClick={() => {
                    window.open(
                      "https://calendly.com/nimit-Clearshot/30min",
                      "_blank"
                    );
                    setIsOpen(false);
                  }}
                  className="w-full bg-gradient-to-r from-primary to-accent-purple hover:opacity-90 text-white py-6 text-lg rounded-xl"
                >
                  Book Meeting
                </Button>
              </motion.div>

              {/* Footer Info */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ delay: 0.5, duration: 0.4 }}
                className="mt-12 text-center text-gray-500 text-sm"
              >
                <p>© 2024 Clearshot</p>
                <p className="mt-1">Transforming teams with AI</p>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}