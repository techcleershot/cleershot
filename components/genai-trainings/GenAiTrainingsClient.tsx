"use client";

import { useReducedMotion, motion } from "framer-motion";
import React from "react";
import Image from "next/image";
import * as Icons from "lucide-react";

interface ButtonProps {
  href?: string;
  target?: "_blank" | "_self";
  rel?: string;
  className?: string;
  variant?: "primary" | "outline";
  text: string;
  icon?: React.ReactNode;
  "data-testid"?: string;
  "aria-label"?: string;
  onClick?: () => void;
}

interface GenAITrainingsClientProps {
  children?: React.ReactNode;
  headerContent?: React.ReactNode;
  buttons?: ButtonProps[];
  scrollTargets?: string[];
  stats?: {
    stat: string;
    label: string;
    desc: string;
    icon: string;
    color?: string;
  }[];
  listItems?: { icon: React.ReactNode; text: React.ReactNode }[];
  statement?: React.ReactNode;
  solutions?: { icon: string; title: string; desc: string }[];
  curriculum?: { num: string; title: string; color: string; icon: string }[];
  journey?: {
    day: string;
    theme: string;
    focus: string;
    outcomes: string;
    color: string;
  }[];
  outcomes?: { title: string; desc: string; icon: string }[];
  industries?: { industry: string; use: string; icon: string; color: string }[];
  photos?: { src: string; alt: string }[];
  testimonials?: { stars: number; text: string; cols: number }[];
  steps?: { step: string; title: string; desc: string }[];
  contactInfo?: { icon: React.ReactNode; href: string; text: string }[];
}

export default function GenAITrainingsClient({
  children,
  headerContent,
  buttons,
  scrollTargets,
  stats,
  listItems,
  statement,
  solutions,
  curriculum,
  journey,
  outcomes,
  industries,
  photos,
  testimonials,
  steps,
  contactInfo,
}: GenAITrainingsClientProps) {
  const prefersReducedMotion = useReducedMotion();

  const fadeInUp = {
    initial: { opacity: 0, y: prefersReducedMotion ? 0 : 30 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 },
  };

  const staggerContainer = {
    animate: { transition: { staggerChildren: 0.1 } },
  };

  const handleScroll = (targetId: string) => {
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const renderIcon = (iconName: string, className?: string) => {
    const IconComponent = Icons[iconName as keyof typeof Icons];
    if (!IconComponent) return null;
    const Component = IconComponent as React.ComponentType<any>;
    return <Component className={className} aria-hidden="true" />;
  };

  return (
    <motion.div initial="initial" animate="animate" variants={staggerContainer}>
      {headerContent && (
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          animate="visible"
          className="w-full"
        >
          {headerContent}
        </motion.div>
      )}

{buttons && (
  <div className="space-y-16">
    {/* CTA Buttons - Side by Side Cards */}
    <motion.div
      variants={fadeInUp}
      className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto"
    >
      {buttons.map((button, index) => {
        const isPrimary = button.variant === "primary";
        const ButtonWrapper = button.href ? 'a' : 'button';
        
        return (
          <motion.div
            key={index}
            whileHover={{ y: -8 }}
            className="relative group"
          >
            <ButtonWrapper
              href={button.href}
              target={button.target}
              rel={button.rel}
              className={`
                relative block w-full p-8 rounded-2xl
                transition-all duration-500
                ${isPrimary 
                  ? 'bg-white text-gray-900' 
                  : 'bg-white/5 backdrop-blur-sm text-white border-2 border-white/30'
                }
              `}
              onClick={button.onClick}
              data-testid={button["data-testid"]}
              aria-label={button["aria-label"]}
            >
              {/* Hover border effect */}
              <div className={`
                absolute inset-0 rounded-2xl transition-opacity duration-500
                ${isPrimary 
                  ? 'bg-gradient-to-br from-purple-100 via-blue-50 to-pink-100 opacity-0 group-hover:opacity-100' 
                  : 'bg-white/10 opacity-0 group-hover:opacity-100'
                }
              `} />
              
              <div className="relative z-10 space-y-4">
                {/* Icon */}
                <div className={`
                  inline-flex items-center justify-center w-14 h-14 rounded-xl
                  transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6
                  ${isPrimary 
                    ? 'bg-gray-900 text-white' 
                    : 'bg-white/10 text-white'
                  }
                `}>
                  {button.icon}
                </div>
                
                {/* Text */}
                <div>
                  <h3 className={`text-2xl font-bold mb-2 ${isPrimary ? 'text-gray-900' : 'text-white'}`}>
                    {button.text}
                  </h3>
                  <p className={`text-sm ${isPrimary ? 'text-gray-600' : 'text-white/70'}`}>
                    {isPrimary 
                      ? 'Book a time that works for you' 
                      : 'Get in touch via email'
                    }
                  </p>
                </div>
                
                {/* Arrow */}
                <div className="flex items-center gap-2 text-sm font-semibold">
                  <span className={isPrimary ? 'text-gray-900' : 'text-white'}>
                    {isPrimary ? 'Schedule now' : 'Send message'}
                  </span>
                  <svg 
                    className={`w-5 h-5 transition-transform duration-500 group-hover:translate-x-2 ${isPrimary ? 'text-gray-900' : 'text-white'}`}
                    fill="none" 
                    viewBox="0 0 24 24" 
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </div>
              </div>
            </ButtonWrapper>
          </motion.div>
        );
      })}
    </motion.div>

    {/* Contact Info - Horizontal Bar */}
    {contactInfo && contactInfo.length > 0 && (
      <motion.div
        variants={fadeInUp}
        className="relative"
      >
        <div className="max-w-3xl mx-auto p-8 rounded-2xl bg-white/5 backdrop-blur-md border border-white/20">
          <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-12">
            <div className="text-center md:text-left">
              <p className="text-white/60 text-sm font-semibold uppercase tracking-wider mb-2">
                Quick Contact
              </p>
              <p className="text-white text-lg">
                Prefer direct communication?
              </p>
            </div>
            
            <div className="h-px md:h-12 w-full md:w-px bg-white/20" />
            
            <div className="flex flex-col sm:flex-row items-center gap-6">
              {contactInfo.map((info, index) => (
                <motion.a
                  key={index}
                  href={info.href}
                  whileHover={{ scale: 1.05 }}
                  className="group flex items-center gap-3 px-5 py-3 bg-white/10 hover:bg-white/20 rounded-xl transition-all duration-300"
                >
                  <span className="text-white/80 group-hover:text-white group-hover:scale-110 transition-all">
                    {info.icon}
                  </span>
                  <span className="text-white font-medium whitespace-nowrap">
                    {info.text}
                  </span>
                </motion.a>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    )}
  </div>
)}

      {stats && (
        <motion.div
          variants={fadeInUp}
          className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8"
        >
          {stats.map((item, index) => (
            <motion.div
              key={item.label}
              variants={fadeInUp}
              whileHover={{ y: -6, scale: 1.02 }}
              transition={{ type: "spring", stiffness: 200, damping: 15 }}
              className="relative overflow-hidden rounded-2xl p-4 sm:p-6 md:p-8 bg-white/80 dark:bg-gray-900/70 border border-gray-200 dark:border-gray-800 shadow-sm hover:shadow-xl backdrop-blur-sm group"
              data-testid={`stat-card-${index}`}
            >
              <div className="w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center rounded-full bg-primary/10 text-primary mb-4 sm:mb-6 group-hover:bg-primary/20 transition-colors">
                {renderIcon(item.icon, "w-5 h-5 sm:w-6 sm:h-6")}
              </div>

              <div className="text-2xl sm:text-3xl md:text-5xl font-extrabold mb-2 sm:mb-4 bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent tracking-tight">
                {item.stat}
              </div>

              <div className="text-sm sm:text-lg md:text-lg font-semibold text-gray-900 dark:text-gray-100 mb-1 sm:mb-2">
                {item.label}
              </div>

              <p className="text-xs sm:text-sm md:text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </motion.div>
      )}

{solutions && (
  <motion.div
    variants={fadeInUp}
    className="mt-16 grid grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8"
  >
    {solutions.map((item, index) => (
      <motion.div
        key={item.title}
        whileHover={{ scale: 1.03 }}
        transition={{ type: "spring", stiffness: 200, damping: 15 }}
        className={`relative group bg-white/60 backdrop-blur-md rounded-3xl p-6 sm:p-8 border border-gray-200 hover:border-primary/30 hover:shadow-xl transition-all duration-300
          ${item.className || ""}
        `}
        data-testid={`solution-card-${index}`}
      >
        {/* Icon wrapper */}
        <div className="w-12 h-12 sm:w-16 sm:h-16 mx-auto rounded-2xl bg-gradient-to-br from-primary/10 to-primary/20 flex items-center justify-center mb-4 sm:mb-6 shadow-inner">
          {renderIcon(item.icon, "w-6 h-6 sm:w-8 sm:h-8 text-primary")}
        </div>

        <h3 className="text-lg sm:text-xl font-semibold text-foreground-dark mb-2 sm:mb-4 text-center">
          {item.title}
        </h3>

        <p className="text-sm sm:text-base text-muted-foreground leading-relaxed text-center">
          {item.desc}
        </p>
      </motion.div>
    ))}
  </motion.div>
)}


      {curriculum && (
        <div className="relative mt-16">
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8 xl:gap-10">
            {curriculum.map((module) => (
              <div
                key={module.num}
                className="group relative"
                style={{ perspective: "1000px" }}
              >
                {/* Glow effect on hover */}
                <div
                  className="absolute -inset-1 bg-gradient-to-r from-purple-500 to-indigo-400 rounded-3xl blur-xl 
                       opacity-0 group-hover:opacity-60 transition-all duration-500"
                />

                {/* Main container */}
                <div
                  className="relative h-full bg-white rounded-xl lg:rounded-2xl overflow-hidden 
                       border border-gray-200 shadow-xl group-hover:shadow-2xl transition-all duration-500"
                >
                  {/* Top gradient bar */}
                  <div className="h-1.5 lg:h-2 bg-gradient-to-r from-purple-500 to-indigo-400" />

                  {/* Accent background */}
                  <div className="absolute top-0 right-0 w-24 h-24 sm:w-32 sm:h-32 lg:w-40 lg:h-40 opacity-10">
                    <div
                      className="absolute inset-0 bg-gradient-to-br from-purple-500 to-indigo-400
                           transform rotate-12 translate-x-10 -translate-y-10 rounded-3xl"
                    />
                  </div>

                  {/* Content */}
                  <div className="relative p-4 sm:p-6 lg:p-8 xl:p-10">
                    {/* Number badge and icon */}
                    <div className="flex items-start justify-between mb-4 sm:mb-5 lg:mb-6">
                      <div
                        className="w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 rounded-xl lg:rounded-2xl 
                             bg-gradient-to-br from-purple-500 to-indigo-400 flex items-center justify-center 
                             shadow-lg relative overflow-hidden"
                      >
                        <div
                          className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/30 to-transparent 
                               -translate-x-full group-hover:translate-x-full transition-transform duration-700"
                        />
                        <span className="text-lg sm:text-xl lg:text-2xl font-black text-white relative z-10">
                          {module.num}
                        </span>
                      </div>

                      {/* Static icon */}
                      <div
                        className="w-9 h-9 sm:w-10 sm:h-10 lg:w-12 lg:h-12 rounded-lg lg:rounded-xl 
                             bg-gradient-to-br from-purple-500 to-indigo-400 flex items-center justify-center 
                             shadow-md opacity-20 group-hover:opacity-100 transition-opacity duration-300"
                      >
                        {renderIcon(
                          module.icon,
                          "w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 text-white"
                        )}
                      </div>
                    </div>

                    {/* Title */}
                    <h3
                      className="text-sm sm:text-base lg:text-xl xl:text-2xl font-bold text-foreground-dark 
                           mb-3 sm:mb-4 leading-tight group-hover:text-transparent group-hover:bg-clip-text 
                           group-hover:bg-gradient-to-r group-hover:from-purple-500 group-hover:to-indigo-400 
                           transition-all duration-300"
                    >
                      {module.title}
                    </h3>

                    {/* Bottom icon */}
                    <div
                      className="flex items-center justify-end mt-4 sm:mt-5 lg:mt-6 opacity-60 
                           group-hover:opacity-100 transition-opacity duration-300"
                    >
                      <div
                        className="w-8 h-8 lg:w-10 lg:h-10 rounded-md lg:rounded-lg 
                             bg-gradient-to-br from-gray-100 to-gray-50 flex items-center justify-center"
                      >
                        {renderIcon(
                          module.icon,
                          "w-4 h-4 lg:w-5 lg:h-5 text-gray-600"
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Bottom shine effect */}
                  <div
                    className="absolute bottom-0 left-0 right-0 h-0.5 lg:h-1 bg-gradient-to-r from-purple-500 to-indigo-400 
                         opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {journey && (
        <div className="relative">
          {/* Center timeline line — visible on all screens */}
          <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-[3px] bg-gradient-to-b from-transparent via-gray-200 to-transparent" />

          <div className="flex flex-col gap-20 sm:gap-28 relative">
            {journey.map((item, index) => {
              const isLeft = index % 2 === 0;

              return (
                <motion.div
                  key={index}
                  variants={fadeInUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.3 }}
                  className={`relative flex items-center justify-center ${
                    isLeft ? "flex-row-reverse" : "flex-row"
                  }`}
                >
                  {/* Center glowing dot */}
                  <div className="absolute left-1/2 transform -translate-x-1/2 z-10">
                    <div className="relative">
                      <div
                        className={`absolute inset-0 rounded-full blur-2xl opacity-60 bg-gradient-to-r ${item.color} animate-pulse`}
                      />
                      <div
                        className={`w-6 h-6 rounded-full border-4 border-white shadow-xl bg-gradient-to-r ${item.color}`}
                      />
                    </div>
                  </div>

                  {/* Card container */}
                  <motion.div
                    whileHover={{ scale: 1.03, rotate: isLeft ? -1 : 1 }}
                    transition={{ type: "spring", stiffness: 200, damping: 10 }}
                    className={`relative w-[90%] sm:w-[46%] ${
                      isLeft ? "mr-auto pr-6 sm:pr-0" : "ml-auto pl-6 sm:pl-0"
                    } md:hover:scale-105 md:hover:rotate-[1deg]`}
                  >
                    {/* Glow layer (only show on hover + desktop) */}
                    <div
                      className={`absolute inset-0 rounded-2xl opacity-0 md:hover:opacity-100 transition-opacity duration-500 pointer-events-none bg-gradient-to-r ${item.color} blur-3xl z-0`}
                    />

                    {/* Card content */}
                    <div className="relative z-10 backdrop-blur-xl bg-white/70 border border-gray-100/40 shadow-xl rounded-2xl p-5 sm:p-8 text-left">
                      <div className="text-xs sm:text-sm font-semibold uppercase text-gray-500 tracking-wide mb-2">
                        {item.day}
                      </div>
                      <h3
                        className={`text-lg sm:text-2xl font-bold mb-3 sm:mb-4 bg-clip-text text-transparent bg-gradient-to-r ${item.color}`}
                      >
                        {item.theme}
                      </h3>
                      <p className="text-gray-700 mb-2 sm:mb-3 leading-relaxed text-sm sm:text-base">
                        <span className="font-semibold">Focus:</span>{" "}
                        {item.focus}
                      </p>
                      <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
                        <span className="font-semibold">Outcomes:</span>{" "}
                        {item.outcomes}
                      </p>
                    </div>
                  </motion.div>
                </motion.div>
              );
            })}
          </div>
        </div>
      )}
      {outcomes && (
        <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:gap-8 mt-12">
          {outcomes.map((outcome, index) => {
            // Muted teal/blue gradient for all cards
            const color = {
              bg: "from-rose-500 to-pink-400",
              light: "bg-teal-50",
            };

            return (
              <div
                key={outcome.title}
                className="group relative"
                data-testid={`outcome-card-${index}`}
              >
                {/* Hover glow effect */}
                <div
                  className={`absolute -inset-0.5 bg-gradient-to-r ${color.bg} rounded-xl lg:rounded-2xl blur-lg 
                   opacity-0 group-hover:opacity-70 transition-opacity duration-500`}
                />

                {/* Main card */}
                <div
                  className="relative h-full bg-white rounded-xl lg:rounded-2xl overflow-hidden border border-gray-200 
                   shadow-lg group-hover:shadow-2xl transition-all duration-500"
                >
                  {/* Top accent line */}
                  <div className={`h-1 bg-gradient-to-r ${color.bg}`} />

                  {/* Corner decoration */}
                  <div className="absolute top-0 right-0 w-20 h-20 sm:w-24 sm:h-24 lg:w-32 lg:h-32 opacity-5">
                    <div
                      className={`absolute inset-0 bg-gradient-to-br ${color.bg} rounded-full 
                       transform translate-x-10 sm:translate-x-12 lg:translate-x-16 
                       -translate-y-10 sm:-translate-y-12 lg:-translate-y-16 scale-150`}
                    />
                  </div>

                  {/* Content container */}
                  <div className="relative p-4 sm:p-6 lg:p-8 xl:p-10">
                    {/* Static icon */}
                    <div className="relative inline-block mb-4 sm:mb-5 lg:mb-6">
                      <div
                        className={`w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 xl:w-18 xl:h-18 rounded-xl lg:rounded-2xl 
                         bg-gradient-to-br ${color.bg} flex items-center justify-center 
                         shadow-lg group-hover:shadow-xl transition-shadow duration-300 
                         relative overflow-hidden`}
                      >
                        {/* Shimmer effect */}
                        <div
                          className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/40 to-transparent 
                           -translate-x-full group-hover:translate-x-full transition-transform duration-1000"
                        />
                        {/* Icon */}
                        <div className="relative z-10">
                          {renderIcon(
                            outcome.icon,
                            "w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8 text-white"
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Title */}
                    <h3
                      className="text-sm sm:text-base lg:text-xl xl:text-2xl font-bold text-foreground-dark 
                       mb-2 sm:mb-3 lg:mb-4 leading-tight group-hover:text-transparent 
                       group-hover:bg-clip-text group-hover:bg-gradient-to-r 
                       group-hover:from-teal-500 group-hover:to-cyan-400 
                       transition-all duration-300"
                    >
                      {outcome.title}
                    </h3>

                    {/* Description */}
                    <p
                      className="text-muted-foreground leading-relaxed text-xs sm:text-sm lg:text-base 
                    group-hover:text-gray-700 transition-colors duration-300"
                    >
                      {outcome.desc}
                    </p>

                    {/* Bottom arrow indicator */}
                    <div
                      className="mt-3 sm:mt-4 lg:mt-6 flex items-center text-xs sm:text-sm font-semibold 
                     text-gray-400 group-hover:text-gray-700 transition-colors duration-300"
                    >
                      {/* <span className="mr-1 sm:mr-2">Learn more</span> */}
                      {/* <svg
                  className="w-3 h-3 sm:w-4 sm:h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg> */}
                    </div>
                  </div>

                  {/* Bottom gradient line on hover */}
                  <div
                    className={`absolute bottom-0 left-0 right-0 h-0.5 lg:h-1 bg-gradient-to-r ${color.bg} 
                     opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                  />
                </div>
              </div>
            );
          })}
        </div>
      )}

      {industries && (
        <motion.div variants={fadeInUp} className="mt-12">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6">
            {industries.map((item, index) => {
              const heights = [
                "row-span-1",
                "row-span-2",
                "row-span-1",
                "row-span-2",
                "row-span-1",
                "row-span-2",
                "row-span-1",
                "row-span-2",
                "row-span-1",
              ];

              return (
                <motion.div
                  key={item.industry}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05, duration: 0.5 }}
                  whileHover={{ scale: 1.05, rotate: 1 }}
                  className={`group relative ${heights[index]} flex flex-col`}
                  data-testid={`industry-card-${index}`}
                >
                  {/* Hover glow effect */}
                  <div
                    className={`absolute -inset-1 bg-gradient-to-br ${item.color} rounded-xl lg:rounded-2xl blur-lg opacity-0 group-hover:opacity-60 transition-opacity duration-500`}
                  />

                  {/* Main container */}
                  <div className="relative h-full bg-white rounded-xl lg:rounded-2xl overflow-hidden border border-gray-200 shadow-lg group-hover:shadow-2xl transition-all duration-500 flex flex-col">
                    {/* Gradient top border */}
                    <div
                      className={`h-1 lg:h-1.5 bg-gradient-to-r ${item.color}`}
                    />

                    {/* Background decoration */}
                    <div className="absolute top-0 right-0 w-24 h-24 sm:w-32 sm:h-32 opacity-5">
                      <div
                        className={`absolute inset-0 bg-gradient-to-br ${item.color} rounded-full transform translate-x-12 -translate-y-12 scale-150`}
                      />
                    </div>

                    {/* Content */}
                    <div className="relative p-4 sm:p-5 lg:p-6 flex flex-col h-full">
                      {/* Icon */}
                      <div className="mb-3 sm:mb-4">
                        <div
                          className={`w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 rounded-xl lg:rounded-2xl bg-gradient-to-br ${item.color} flex items-center justify-center shadow-md group-hover:shadow-xl transition-shadow duration-300 relative overflow-hidden`}
                        >
                          {/* Shimmer */}
                          <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/40 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />

                          {/* Icon */}
                          <div className="relative z-10">
                            {renderIcon(
                              item.icon,
                              "w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8 text-white"
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Title */}
                      <h3 className="text-sm sm:text-base lg:text-lg xl:text-xl font-bold text-foreground-dark mb-2 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-purple-600 group-hover:to-pink-600 transition-all duration-300 leading-tight">
                        {item.industry}
                      </h3>

                      {/* Description */}
                      <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed group-hover:text-gray-700 transition-colors duration-300 flex-1">
                        {item.use}
                      </p>

                      {/* Explore badge (static now) */}
                      {heights[index] === "row-span-2" && (
                        <div
                          className={`mt-auto pt-4 flex items-center text-xs font-semibold text-transparent bg-clip-text bg-gradient-to-r ${item.color}`}
                        >
                          <span>Explore →</span>
                        </div>
                      )}
                    </div>

                    {/* Bottom gradient accent */}
                    <div
                      className={`absolute bottom-0 left-0 right-0 h-0.5 lg:h-1 bg-gradient-to-r ${item.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                    />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      )}

{testimonials && testimonials.length > 0 && (
  <>
    {/* Desktop Grid - Hidden on mobile */}
    <motion.div className="hidden lg:grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
      {testimonials.map((item, idx) => {
        const fullStars = Math.floor(item.stars);
        const hasHalfStar = item.stars % 1 !== 0;

        return (
          <motion.div
            key={idx}
            whileHover={{ y: -4, scale: 1.015 }}
            transition={{ type: "spring", stiffness: 160, damping: 18 }}
            className={`
              bg-white/95 dark:bg-gray-950/90 
              border-none p-8 sm:p-10 rounded-3xl 
              shadow-xl hover:shadow-2xl relative 
              flex flex-col gap-6 sm:gap-8
              col-span-1
              ${item.cols > 1 ? "lg:col-span-" + item.cols : ""}
            `}
          >
            {/* Decorative Accent */}
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-purple-400 via-blue-400 to-pink-400 rounded-t-3xl"></div>

            {/* Stars */}
            <div className="flex gap-1 mb-2">
              {Array.from({ length: fullStars }).map((_, i) => (
                <Icons.Star
                  key={i}
                  className="w-5 h-5 sm:w-6 sm:h-6 text-purple-500 fill-purple-500"
                />
              ))}
              {hasHalfStar && (
                <Icons.StarHalf className="w-5 h-5 sm:w-6 sm:h-6 text-purple-500 fill-purple-500" />
              )}
            </div>

            {/* Text */}
            <p className="text-gray-900 dark:text-gray-100 text-base sm:text-lg leading-relaxed italic">
              {item.text}
            </p>
          </motion.div>
        );
      })}
    </motion.div>

    {/* Mobile Slider - Visible only on mobile and tablets */}
    <div className="lg:hidden relative">
      <div className="overflow-x-auto scrollbar-hide snap-x snap-mandatory flex gap-6 pb-4 px-4 -mx-4">
        {testimonials.map((item, idx) => {
          const fullStars = Math.floor(item.stars);
          const hasHalfStar = item.stars % 1 !== 0;

          return (
            <motion.div
              key={idx}
              className="snap-center shrink-0 w-[85vw] sm:w-[70vw] md:w-[60vw]
                bg-white/95 dark:bg-gray-950/90 
                border-none p-8 rounded-3xl 
                shadow-xl relative 
                flex flex-col gap-6"
            >
              {/* Decorative Accent */}
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-purple-400 via-blue-400 to-pink-400 rounded-t-3xl"></div>

              {/* Stars */}
              <div className="flex gap-1 mb-2">
                {Array.from({ length: fullStars }).map((_, i) => (
                  <Icons.Star
                    key={i}
                    className="w-5 h-5 sm:w-6 sm:h-6 text-purple-500 fill-purple-500"
                  />
                ))}
                {hasHalfStar && (
                  <Icons.StarHalf className="w-5 h-5 sm:w-6 sm:h-6 text-purple-500 fill-purple-500" />
                )}
              </div>

              {/* Text */}
              <p className="text-gray-900 dark:text-gray-100 text-base sm:text-lg leading-relaxed italic">
                {item.text}
              </p>
            </motion.div>
          );
        })}
      </div>
      
      {/* Scroll Indicator Dots */}
      <div className="flex justify-center gap-2 mt-6">
        {testimonials.map((_, idx) => (
          <div
            key={idx}
            className="w-2 h-2 rounded-full bg-gray-300 dark:bg-gray-600"
          />
        ))}
      </div>
    </div>
  </>
)}

      {/* Steps */}
      {steps && steps.length > 0 && (
        <div
          className="
    flex justify-between items-stretch gap-10
    max-md:grid max-md:grid-cols-2 max-md:gap-6
  "
        >
          {steps.map((step, idx) => (
            <div
              key={idx}
              className="
          flex-1 flex flex-col items-center relative
          py-6 md:py-10
          min-w-[160px] max-w-[220px]
          mx-auto
        "
            >
              {/* Step number, upscaled for desktop */}
              <span
                className="
          w-14 h-14 md:w-16 md:h-16 flex items-center justify-center
          rounded-full bg-primary text-white font-bold
          text-2xl md:text-3xl mb-4 shadow
        "
              >
                {step.step}
              </span>
              {/* Title & description */}
              <div className="text-center">
                <h3 className="text-lg md:text-xl font-semibold text-primary mb-1">
                  {step.title}
                </h3>
                <p className="text-gray-700 text-sm md:text-base">
                  {step.desc}
                </p>
              </div>
              {/* Connecting line: only show on large screens and not for last step */}
              {idx < steps.length - 1 && (
                <span className="hidden md:block absolute top-1/2 right-0 md:w-14 h-1 bg-primary/20 translate-y-[-50%]"></span>
              )}
            </div>
          ))}
        </div>
      )}

      {photos && (
        <motion.div variants={fadeInUp} className="grid md:grid-cols-2 gap-6">
          {photos.map((photo, index) => (
            <div
              key={index}
              className="relative overflow-hidden rounded-2xl shadow-xl hover:shadow-2xl transition-shadow group"
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                width={640}
                height={320}
                className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          ))}
        </motion.div>
      )}

      {children && <motion.div variants={fadeInUp}>{children}</motion.div>}
    </motion.div>
  );
}
