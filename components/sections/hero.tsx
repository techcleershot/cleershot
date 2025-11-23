// "use client"
// import React, { useCallback, useMemo, useEffect, useState } from "react";
// import { motion, useReducedMotion, AnimatePresence , Transition} from "framer-motion";  

// const ANIMATION_CONSTANTS = {
//   ROTATION_INTERVAL: 2500, // faster rotation
//   WAVE_DURATION: 8,
//   ENTRANCE_DURATION: 0.8,
//   ENTRANCE_DELAY: 0.8,
// } as const;

// const COLORS = {
//   purple: "hsl(271, 91%, 45%)",
//   purpleSoft: "hsl(271, 91%, 60%)",
//   purpleDim: "hsl(271, 30%, 30%)",
// } as const;

// interface RotatingLineProps { lines: string[]; }
// interface HeroProps { className?: string; nextId?: string; }

// export default function Hero({ className = "", nextId = "services" }: HeroProps) {
//   const scrollToNext = useCallback(() => {
//     const nextSection = document.getElementById(nextId);
//     if (nextSection) nextSection.scrollIntoView({ behavior: "smooth" });
//   }, [nextId]);

//   const rotatingLines = useMemo(
//     () => [
//       "Lots of content but no change in brand recall?",
//       "Running a D2C brand? You're in the reels business.",
//       "Are you moving the needle on mental availability?",
//       "Are your marketing systems built for growth?",
//       "Need meaningful GenAI training?",
//       "Conversions rising but so is the CAC?",
//     ],
//     []
//   );

//   return (
//     <section
//       className={`relative min-h-[72vh] sm:min-h-[78vh] md:min-h-[82vh] lg:min-h-screen flex flex-col overflow-hidden pt-16 sm:pt-24 md:pt-28 pb-[max(5rem,env(safe-area-inset-bottom))] ${className}`}
//       aria-label="Clearshot hero" id='hero'
//     >
//       {/* Background video (Drive direct URL) */}
//       <video
//         autoPlay
//         muted
//         loop
//         playsInline
//         className="absolute inset-0 w-full h-full bg-top bg-no-repeat md:bg-cover object-cover md:object-cover object-top"
//         style={{ filter: "grayscale(65%) contrast(1.05) brightness(0.9)", opacity: 0.8 }}
//         poster="https://images.unsplash.com/photo-1505765050516-f72dcac9c60b?auto=format&fit=crop&w=1950&q=80"
//         aria-hidden="true"
//       >
//         <source
//           // src="https://drive.google.com/uc?export=download&id=1iN1WRYveBt9wKDMrhVXuAb1vQoyItYoW"
//           src="/bg_video.mp4"
//           type="video/mp4"
//         />
//       </video>

//       {/* Dark overlay for contrast */}
//       <div
//         className="absolute inset-0"
//         style={{
//           background:
//             "linear-gradient(130deg, rgba(0,0,0,0.68) 0%, rgba(12,14,20,0.66) 45%, rgba(0,0,0,0.58) 100%)",
//           backdropFilter: "blur(0.5px)",
//           WebkitBackdropFilter: "blur(0.5px)",
//         }}
//         aria-hidden="true"
//       />

//       {/* Subtle purple waves - hidden on mobile */}
//       <div className="hidden md:block pointer-events-none absolute inset-x-0 bottom-0">
//         <WavySolidBackground subtle />
//       </div>

//       {/* Faint pattern */}
//       <div
//         className="absolute inset-0 pointer-events-none opacity-[0.04]"
//         style={{
//           backgroundImage:
//             'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%239C92AC\' fill-opacity=\'1\'%3E%3Cpath d=\'m36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/ %3E%3C/g%3E%3C/g%3E%3C/svg%3E")',
//           backgroundSize: "60px 60px",
//         }}
//         aria-hidden="true"
//       />

//       {/* Content */}
//       <div className="relative z-10 w-full flex-1 flex flex-col justify-center">
//         <motion.div
//           initial={{ opacity: 0, y: 30 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: ANIMATION_CONSTANTS.ENTRANCE_DURATION, ease: "easeOut" }}
//           className="mx-auto max-w-6xl px-4 sm:px-6"
//         >
//           <div className="max-w-5xl flex flex-col gap-6 sm:gap-8 md:gap-12 lg:gap-16">
//             {/* PRIMARY: Animated rotating lines */}
//             {/* <div className="mb-4 sm:mb-6 md:mb-8 lg:mb-12"> */}
//             <div>
//               <RotatingLine lines={rotatingLines} />
//             </div>

//             {/* SECONDARY: Copy section */}
//             <div className="text-left">
//               <h2
//                 className="text-[22px] sm:text-[42px] md:text-[54px] leading-[1.2] md:leading-[1.18] xl:leading-[1.16] font-bold tracking-[-0.02em] max-w-[900px] text-left font-sans"
//                 style={{
//                   color: "white",
//                   textShadow: "0 2px 8px rgba(0,0,0,0.25)",
//                   // fontFamily: "'Inter', sans-serif",
//                 }}
//               >
//                 Make your brand memorable.<br className="hidden sm:block" />
//                 Your media accountable.
//                 <br />
//                 <div style={{ height: "0.5rem" }} />
//                 No <span style={{ color: COLORS.purpleSoft }}>hacks</span>
//                 <span style={{ color: "white" }}>.</span>
//                 <br />
//                 {" "}No <span style={{ color: COLORS.purpleSoft }}>shortcuts</span>
//                 <span style={{ color: "white" }}>.</span>
//               </h2>
//               <p className="text-base sm:text-lg text-zinc-300 max-w-[36ch] mt-4 sm:mt-6">
//                 Get a Clearshot at growth,<br className="hidden sm:block" /> one day at a time.
//               </p>
//             </div>

//             {/* CTA button */}
//             {/* <div className="mt-6 sm:mt-8"> */}
//             <div>
//               <motion.button
//                 type="button"
//                 onClick={scrollToNext}
//                 className="w-full sm:w-auto rounded-2xl px-6 py-3 inline-flex items-center justify-center gap-2 border border-transparent bg-[hsl(271,91%,45%)] text-sm font-medium text-white shadow-lg transition-all duration-200 hover:shadow-xl hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(271,91%,45%)]/50 active:scale-95"
//                 initial={{ opacity: 0 }}
//                 animate={{ opacity: 1 }}
//                 transition={{ duration: 0.8, delay: ANIMATION_CONSTANTS.ENTRANCE_DELAY }}
//                 aria-label="Scroll to next section"
//               >
//                 See more
//                 <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
//                   <path d="M12 16a1 1 0 0 1-.7-.29l-6-6a1 1 0 1 1 1.4-1.42L12 13.59l5.3-5.3a1 1 0 1 1 1.4 1.42l-6 6A1 1 0 0 1 12 16Z" />
//                 </svg>
//               </motion.button>
//             </div>

//           </div>
//         </motion.div>
//       </div>
//     </section>
//   );
// }

// function RotatingLine({ lines }: RotatingLineProps) {
//   const [index, setIndex] = useState(0);
//   const prefersReducedMotion = useReducedMotion();

//   useEffect(() => {
//     if (lines.length === 0 || prefersReducedMotion) return;
//     const id = setInterval(() => setIndex((i) => (i + 1) % lines.length), ANIMATION_CONSTANTS.ROTATION_INTERVAL);
//     return () => clearInterval(id);
//   }, [lines.length, prefersReducedMotion]);

//   if (lines.length === 0) return null;

//   // NOTE: use min-height not fixed height, so the following block never overlaps.
//   return (
//     <div
//       className="
//         min-h-[3.75rem]
//         sm:min-h-[4.75rem]
//         md:min-h-[6.25rem]
//         lg:min-h-[7.5rem]
//         xl:min-h-[8.5rem]
//         2xl:min-h-[9.5rem]
//       "
//       aria-live="polite"
//       aria-label="Rotating business questions"
//     >
//       <AnimatePresence mode="wait" initial={false}>
//         <motion.h1
//           key={`${index}-${lines[index]}`}
//           initial={prefersReducedMotion ? false : { opacity: 0, x: 30 }}
//           animate={{ opacity: 1, x: 0 }}
//           exit={prefersReducedMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
//           transition={{ duration: prefersReducedMotion ? 0 : 0.3, ease: "easeOut" }}
//           className="max-w-[900px] text-left font-bold tracking-[-0.02em] font-display"
//           style={{
//             // fontSize: "clamp(2rem, 6vw, 5rem)",
//             fontSize: "clamp(1.5rem, 4.5vw, 4rem)",
//             lineHeight: 1.1,
//             color: "white",
//             textShadow: "0 4px 16px rgba(0,0,0,0.3)",
//             // fontFamily: "'Space Grotesk', sans-serif",
//           }}
//         >
//           {lines[index]}
//         </motion.h1>
//       </AnimatePresence>
//     </div>
//   );
// }

// function WavySolidBackground({ subtle = false }: { subtle?: boolean }) {
//   const prefersReducedMotion = useReducedMotion();

//   const animationProps = useMemo(
//     (): { transition: Transition }  => ({
//       transition: {
//         duration: ANIMATION_CONSTANTS.WAVE_DURATION,
//         repeat: Infinity,
//         ease: "easeInOut",
//         repeatType: "reverse" as "reverse",
//       },
//     }),
//     []
//   );

//   const paths = useMemo(
//     () => ({
//       layer1: {
//         initial: "M0,470 C300,350 600,570 900,410 C1050,340 1120,380 1200,355 L1200,800 L0,800 Z",
//         animate: "M0,500 C300,390 600,530 900,440 C1050,370 1120,410 1200,385 L1200,800 L0,800 Z",
//       },
//       layer2: {
//         initial: "M0,550 C250,430 550,650 850,490 C1000,420 1150,460 1200,435 L1200,800 L0,800 Z",
//         animate: "M0,580 C250,470 550,610 850,520 C1000,450 1150,490 1200,465 L1200,800 L0,800 Z",
//       },
//       layer3: {
//         initial: "M0,630 C200,510 500,730 800,570 C950,500 1100,540 1200,515 L1200,800 L0,800 Z",
//         animate: "M0,660 C200,550 500,690 800,600 C950,530 1100,570 1200,545 L1200,800 L0,800 Z",
//       },
//     }),
//     []
//   );

//   const o1 = subtle ? 0.10 : 0.15;
//   const o2 = subtle ? 0.08 : 0.12;
//   const o3 = subtle ? 0.06 : 0.10;

//   return (
//     <div className="absolute inset-0">
//       <svg
//         className="absolute inset-0 h-full w-full"
//         viewBox="0 0 1200 800"
//         preserveAspectRatio="xMidYMid slice"
//         xmlns="http://www.w3.org/2000/svg"
//         aria-hidden="true"
//       >
//         <motion.path d={paths.layer1.initial} fill={COLORS.purple} fillOpacity={o1}
//           initial={false} animate={prefersReducedMotion ? undefined : { d: paths.layer1.animate }}
//           transition={animationProps.transition} />
//         <motion.path d={paths.layer2.initial} fill={COLORS.purpleSoft} fillOpacity={o2}
//           initial={false} animate={prefersReducedMotion ? undefined : { d: paths.layer2.animate }}
//           transition={animationProps.transition} />
//         <motion.path d={paths.layer3.initial} fill={COLORS.purpleDim} fillOpacity={o3}
//           initial={false} animate={prefersReducedMotion ? undefined : { d: paths.layer3.animate }}
//           transition={animationProps.transition} />
//       </svg>
//     </div>
//   );
// }

"use client"
import React, { useCallback, useMemo, useEffect, useState } from "react";
import { motion, useReducedMotion, AnimatePresence , Transition} from "framer-motion";  

const ANIMATION_CONSTANTS = {
  ROTATION_INTERVAL: 2500, // faster rotation
  WAVE_DURATION: 8,
  ENTRANCE_DURATION: 0.8,
  ENTRANCE_DELAY: 0.8,
} as const;

const COLORS = {
  purple: "hsl(271, 91%, 45%)",
  purpleSoft: "hsl(271, 91%, 60%)",
  purpleDim: "hsl(271, 30%, 30%)",
} as const;

interface RotatingLineProps { lines: string[]; }
interface HeroProps { className?: string; nextId?: string; }

export default function Hero({ className = "", nextId = "services" }: HeroProps) {
  const scrollToNext = useCallback(() => {
    const nextSection = document.getElementById(nextId);
    if (nextSection) nextSection.scrollIntoView({ behavior: "smooth" });
  }, [nextId]);

  const rotatingLines = useMemo(
    () => [
      "Running a D2C brand? You're in the reels business.",
      "Are your marketing systems built for growth?",
      "Are you moving the needle on mental availability?",
      "Lots of content but no change in brand recall?",
      "Need MeaningFul GenAI Training?",
      "Conversions rising but so is the CAC?",
    ],
    []
  );

  return (
    <section
      className={`relative min-h-[72vh] sm:min-h-[78vh] md:min-h-[82vh] lg:min-h-screen flex flex-col overflow-hidden pt-16 sm:pt-24 md:pt-28 pb-[max(5rem,env(safe-area-inset-bottom))] ${className}`}
      aria-label="Clearshot hero" id='hero'
    >
      {/* Background video (Drive direct URL) */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full bg-top bg-no-repeat md:bg-cover object-cover md:object-cover object-top"
        style={{ filter: "grayscale(65%) contrast(1.05) brightness(0.9)", opacity: 0.8 }}
        poster="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1950&q=80"
        aria-hidden="true"
      >
        <source
          // src="https://drive.google.com/uc?export=download&id=1iN1WRYveBt9wKDMrhVXuAb1vQoyItYoW"
          src="/bg_video.mp4"
          type="video/mp4"
        />
      </video>

      {/* Dark overlay for contrast */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(130deg, rgba(0,0,0,0.68) 0%, rgba(12,14,20,0.66) 45%, rgba(0,0,0,0.58) 100%)",
          backdropFilter: "blur(0.5px)",
          WebkitBackdropFilter: "blur(0.5px)",
        }}
        aria-hidden="true"
      />

      {/* Subtle purple waves - hidden on mobile */}
      <div className="hidden md:block pointer-events-none absolute inset-x-0 bottom-0">
        <WavySolidBackground subtle />
      </div>

      {/* Faint pattern */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.04]"
        style={{
          backgroundImage:
            'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%239C92AC\' fill-opacity=\'1\'%3E%3Cpath d=\'m36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/ %3E%3C/g%3E%3C/g%3E%3C/svg%3E")',
          backgroundSize: "60px 60px",
        }}
        aria-hidden="true"
      />

      {/* Content */}
      <div className="relative z-10 w-full flex-1 flex flex-col justify-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: ANIMATION_CONSTANTS.ENTRANCE_DURATION, ease: "easeOut" }}
          className="mx-auto max-w-6xl px-4 sm:px-6"
        >
          <div className="max-w-5xl flex flex-col gap-6 sm:gap-8 md:gap-12 lg:gap-16">
            {/* PRIMARY: Animated rotating lines */}
            {/* <div className="mb-4 sm:mb-6 md:mb-8 lg:mb-12"> */}
            <div>
              <RotatingLine lines={rotatingLines} />
            </div>

            {/* SECONDARY: Copy section */}
            <div className="text-left">
              <h2
                className="text-[22px] sm:text-[42px] md:text-[54px] leading-[1.2] md:leading-[1.18] xl:leading-[1.16] font-bold tracking-[-0.02em] max-w-[900px] text-left font-sans"
                style={{
                  color: "white",
                  textShadow: "0 2px 8px rgba(0,0,0,0.25)",
                  // fontFamily: "'Inter', sans-serif",
                }}
              >
                Make your brand memorable.<br className="hidden sm:block" />
                Your media accountable.
                <br />
                <div style={{ height: "0.5rem" }} />
                No <span style={{ color: COLORS.purpleSoft }}>hacks</span>
                <span style={{ color: "white" }}>.</span>
                <br />
                {" "}No <span style={{ color: COLORS.purpleSoft }}>shortcuts</span>
                <span style={{ color: "white" }}>.</span>
              </h2>
              <p className="text-base sm:text-lg text-zinc-300 max-w-[36ch] mt-4 sm:mt-6">
                Get a Clearshot at growth,<br className="hidden sm:block" /> one day at a time.
              </p>
            </div>

            {/* CTA button */}
            {/* <div className="mt-6 sm:mt-8"> */}
            <div>
              <motion.button
                type="button"
                onClick={scrollToNext}
                className="w-full sm:w-auto rounded-2xl px-6 py-3 inline-flex items-center justify-center gap-2 border border-transparent bg-[hsl(271,91%,45%)] text-sm font-medium text-white shadow-lg transition-all duration-200 hover:shadow-xl hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(271,91%,45%)]/50 active:scale-95"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: ANIMATION_CONSTANTS.ENTRANCE_DELAY }}
                aria-label="Scroll to next section"
              >
                See more
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 16a1 1 0 0 1-.7-.29l-6-6a1 1 0 1 1 1.4-1.42L12 13.59l5.3-5.3a1 1 0 1 1 1.4 1.42l-6 6A1 1 0 0 1 12 16Z" />
                </svg>
              </motion.button>
            </div>

          </div>
        </motion.div>
      </div>
    </section>
  );
}

function RotatingLine({ lines }: RotatingLineProps) {
  const [index, setIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (lines.length === 0 || prefersReducedMotion) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % lines.length), ANIMATION_CONSTANTS.ROTATION_INTERVAL);
    return () => clearInterval(id);
  }, [lines.length, prefersReducedMotion]);

  if (lines.length === 0) return null;

  // NOTE: use min-height not fixed height, so the following block never overlaps.
  return (
    <div
      className="
        min-h-[3.75rem]
        sm:min-h-[4.75rem]
        md:min-h-[6.25rem]
        lg:min-h-[7.5rem]
        xl:min-h-[8.5rem]
        2xl:min-h-[9.5rem]
        relative
        group
      "
      aria-live="polite"
      aria-label="Rotating business questions"
    >
      {/* Floating number indicator */}
      {/* <div className="absolute top-2 sm:top-4 right-3 sm:right-6 opacity-60">
        <div className="flex items-center gap-2">
          <span 
            className="text-xs sm:text-sm font-mono text-purple-300"
            style={{ letterSpacing: "0.1em" }}
          >
            {String(index + 1).padStart(2, '0')}
          </span>
          <div className="flex gap-1">
            {lines.map((_, i) => (
              <div
                key={i}
                className={`w-1 h-1 sm:w-1.5 sm:h-1.5 rounded-full transition-all duration-300 ${
                  i === index ? 'bg-purple-400' : 'bg-white/20'
                }`}
              />
            ))}
          </div>
        </div>
      </div> */}

      {/* Subtle glow effect behind text */}
      <div 
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          background: `radial-gradient(ellipse 60% 40% at 20% 50%, 
            rgba(147, 51, 234, 0.3) 0%, 
            transparent 60%)`,
        }}
      />

      {/* Quote-style decorative elements */}
      {/* <div className="absolute top-3 sm:top-6 left-2 sm:left-4 opacity-30">
        <div 
          className="text-2xl sm:text-4xl font-serif text-purple-300"
          style={{ lineHeight: 1 }}
        >
          "
        </div>
      </div> */}

      {/* Main content area */}
      <div className="relative z-10 h-full flex items-center ">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={`${index}-${lines[index]}`}
            initial={prefersReducedMotion ? false : { 
              opacity: 0, 
              y: 15,
              filter: "blur(2px)"
            }}
            animate={{ 
              opacity: 1, 
              y: 0,
              filter: "blur(0px)"
            }}
            exit={prefersReducedMotion ? { opacity: 1, y: 0 } : { 
              opacity: 0, 
              y: -15,
              filter: "blur(2px)"
            }}
            transition={{ 
              duration: prefersReducedMotion ? 0 : 0.5, 
              ease: [0.34, 1.56, 0.64, 1] // Smooth bouncy easing
            }}
            className="w-full"
          >
            <h1
              className="max-w-[900px] text-left font-bold tracking-[-0.02em] font-display relative italic 
              bg-gradient-to-r from-zinc-200 via-slate-300 to-sky-400
              bg-clip-text text-transparent
              "
              style={{
                fontSize: "clamp(1.5rem, 4.5vw, 4rem)",
                lineHeight: 1.15,
                fontWeight: 600,
                letterSpacing: "-0.015em",
                color: "white",
                // color: "white", uncomment when the gradient is needed
                textShadow: "0 2px 12px rgba(0,0,0,0.25)",
              }}
            >
              {lines[index]}
              
              {/* Animated typing cursor effect */}
              <motion.span
                className="inline-block ml-1 w-[2px] sm:w-[3px] bg-purple-400"
                style={{ height: "0.8em" }}
                animate={{ opacity: [1, 0, 1] }}
                transition={{ 
                  duration: 1.2, 
                  repeat: Infinity, 
                  ease: "easeInOut" 
                }}
              />
            </h1>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom decorative line with company branding feel */}
      <div className="absolute bottom-[-12px] sm:bottom-[-16px] left-0 sm:left-0 right-0 sm:right-20">
          <div className="flex items-center gap-3 sm:gap-4">
            <motion.div
              className="flex-1 h-[1px] bg-gradient-to-r from-purple-500/60 via-purple-300/40 to-transparent"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.8, delay: 0.2, ease: "easeOut", transformOrigin: "left" }}
              key={index}
            />
            <div className="text-xs text-purple-300/60 font-mono tracking-wider">
              CLEARSHOT
            </div>
          </div>
        </div>
    </div>
  );
}

function WavySolidBackground({ subtle = false }: { subtle?: boolean }) {
  const prefersReducedMotion = useReducedMotion();

  const animationProps = useMemo(
    (): { transition: Transition }  => ({
      transition: {
        duration: ANIMATION_CONSTANTS.WAVE_DURATION,
        repeat: Infinity,
        ease: "easeInOut",
        repeatType: "reverse" as "reverse",
      },
    }),
    []
  );

  const paths = useMemo(
    () => ({
      layer1: {
        initial: "M0,470 C300,350 600,570 900,410 C1050,340 1120,380 1200,355 L1200,800 L0,800 Z",
        animate: "M0,500 C300,390 600,530 900,440 C1050,370 1120,410 1200,385 L1200,800 L0,800 Z",
      },
      layer2: {
        initial: "M0,550 C250,430 550,650 850,490 C1000,420 1150,460 1200,435 L1200,800 L0,800 Z",
        animate: "M0,580 C250,470 550,610 850,520 C1000,450 1150,490 1200,465 L1200,800 L0,800 Z",
      },
      layer3: {
        initial: "M0,630 C200,510 500,730 800,570 C950,500 1100,540 1200,515 L1200,800 L0,800 Z",
        animate: "M0,660 C200,550 500,690 800,600 C950,530 1100,570 1200,545 L1200,800 L0,800 Z",
      },
    }),
    []
  );

  const o1 = subtle ? 0.10 : 0.15;
  const o2 = subtle ? 0.08 : 0.12;
  const o3 = subtle ? 0.06 : 0.10;

  return (
    <div className="absolute inset-0">
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 1200 800"
        preserveAspectRatio="xMidYMid slice"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <motion.path d={paths.layer1.initial} fill={COLORS.purple} fillOpacity={o1}
          initial={false} animate={prefersReducedMotion ? undefined : { d: paths.layer1.animate }}
          transition={animationProps.transition} />
        <motion.path d={paths.layer2.initial} fill={COLORS.purpleSoft} fillOpacity={o2}
          initial={false} animate={prefersReducedMotion ? undefined : { d: paths.layer2.animate }}
          transition={animationProps.transition} />
        <motion.path d={paths.layer3.initial} fill={COLORS.purpleDim} fillOpacity={o3}
          initial={false} animate={prefersReducedMotion ? undefined : { d: paths.layer3.animate }}
          transition={animationProps.transition} />
      </svg>
    </div>
  );
}