"use client";

import { motion } from "framer-motion";
import Slider from "react-slick";
import { Star, StarHalf } from "lucide-react";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

interface Testimonial {
  text: string;
  stars: number;
  cols?: number;
}

interface TestimonialSliderProps {
  testimonials: Testimonial[];
}

const sliderSettings = {
  dots: true,
  infinite: true,
  speed: 500,
  slidesToShow: 1,
  slidesToScroll: 1,
  arrows: false,
  autoplay: true,
  autoplaySpeed: 4000,
  pauseOnHover: true,
  cssEase: "ease-in-out",
  appendDots: (dots: React.ReactNode) => (
    <div className="mt-8 pb-2">
      <ul className="flex justify-center gap-2"> {dots} </ul>
    </div>
  ),
  customPaging: () => (
    <div className="w-2 h-2 rounded-full bg-purple-300 hover:bg-purple-500 transition-all duration-300" />
  ),
};

const TestimonialCard = ({ item }: { item: Testimonial }) => {
  const fullStars = Math.floor(item.stars);
  const hasHalfStar = item.stars % 1 !== 0;

  return (
    <motion.div
      whileHover={{ y: -4, scale: 1.015 }}
      transition={{ type: "spring", stiffness: 160, damping: 18 }}
      className={`
        bg-white/95 dark:bg-gray-950/90 
        border-none p-6 rounded-3xl 
        shadow-xl hover:shadow-2xl relative 
        flex flex-col gap-5 h-full
        ${item.cols > 1 ? "lg:col-span-" + item.cols : ""}
      `}
    >
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-purple-400 via-blue-400 to-pink-400 rounded-t-3xl" />

      <div className="flex gap-1">
        {Array.from({ length: fullStars }).map((_, i) => (
          <Star key={i} className="w-5 h-5 text-purple-500 fill-purple-500" />
        ))}
        {hasHalfStar && (
          <StarHalf className="w-5 h-5 text-purple-500 fill-purple-500" />
        )}
      </div>

      <p className="text-gray-900 dark:text-gray-100 text-base leading-relaxed italic">
        {item.text}
      </p>
    </motion.div>
  );
};

export default function TestimonialSlider({
  testimonials,
}: TestimonialSliderProps) {
  if (!testimonials || testimonials.length === 0) return null;

  return (
    <div className="w-full">
      {/* Desktop: Grid */}
      <motion.div className="hidden sm:grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {testimonials.map((item, idx) => (
          <TestimonialCard key={idx} item={item} />
        ))}
      </motion.div>

      {/* Mobile: Slider */}
      <div className="sm:hidden">
        <Slider {...sliderSettings}>
          {testimonials.map((item, idx) => (
            <div key={idx} className="px-3">
              <TestimonialCard item={item} />
            </div>
          ))}
        </Slider>
      </div>
    </div>
  );
}
