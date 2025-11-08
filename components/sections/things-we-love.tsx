"use client"
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

const thingsWeLove = [
  {
    category: "Tools",
    items: [
      { name: "Replit", type: "Vibe-coding", thumbnail: "bg-gradient-to-br from-orange-500 to-red-500", logo: "/tools/Replit.png", url: "https://replit.com" },
      { name: "PostHog", type: "Analytics", thumbnail: "bg-gradient-to-br from-yellow-500 to-orange-600", logo: "/tools/PostHog.png", url: "https://posthog.com" },
      { name: "n8n", type: "Automation", thumbnail: "bg-gradient-to-br from-pink-500 to-purple-600", logo: "/tools/n8n.png", url: "https://n8n.io" },
      { name: "OpenAI", type: "AI Research", thumbnail: "bg-gradient-to-br from-green-500 to-teal-600", logo: "/tools/OpenaiBlack.png", url: "https://openai.com" },
      { name: "Vercel", type: "Web Platform", thumbnail: "bg-gradient-to-br from-black to-gray-800", logo: "/tools/vercel.png", url: "https://vercel.com" },
      { name: "Claude", type: "AI Assistant", thumbnail: "bg-gradient-to-br from-blue-500 to-purple-600", logo: "/tools/claude.png", url: "https://claude.ai" },
      { name: "ClickUp", type: "Productivity", thumbnail: "bg-gradient-to-br from-purple-500 to-pink-500", logo: "/tools/clickup.svg", url: "https://clickup.com" },
      { name: "NotebookLM", type: "AI Research Tool", thumbnail: "bg-gradient-to-br from-indigo-500 to-blue-600", logo: "/tools/notebooklm.png", url: "https://notebooklm.google.com" }
    ]
  },
  {
    category: "Reading",
    items: [
      { name: "Small Data", type: "Business Book", thumbnail: "bg-gradient-to-br from-blue-600 to-indigo-700", logo: "/tools/SmallData.png", url: "https://www.martinlindstrom.com/our-books/small-data/" },
      { name: "The Hard Thing About Hard Things", type: "Business Book", thumbnail: "bg-gradient-to-br from-gray-700 to-gray-900", logo: "/tools/THTAHT.png", url: "https://a16z.com/books/the-hard-thing-about-hard-things/" },
      { name: "How Brands Grow", type: "Marketing Book", thumbnail: "bg-gradient-to-br from-green-600 to-emerald-600", logo: "/tools/HowBrandsGrow.jpg", url: "http://marketinglawsofgrowth.com/" },
      { name: "Design of Everyday Things", type: "Design Book", thumbnail: "bg-gradient-to-br from-orange-500 to-red-600", logo: "/tools/the-design-of-everyday-things.png", url: "https://jnd.org/books/the-design-of-everyday-things-revised-and-expanded-edition/" },
      { name: "Lenny's Newsletter", type: "Product Newsletter", thumbnail: "bg-gradient-to-br from-purple-600 to-pink-600", logo: "/tools/Lenny.png", url: "https://lennysnewsletter.com" },
      // { name: "Jabberwock", type: "Cultural Blog", thumbnail: "bg-gradient-to-br from-teal-500 to-cyan-600", logo: "/tools/Jabberwock.png", url: "http://jaiarjun.blogspot.com" }
    ]
  },
  {
    category: "Podcasts",
    items: [
      { name: "Acquired", type: "Tech Podcast", thumbnail: "bg-gradient-to-br from-green-500 to-blue-600", logo: "/tools/Acquired.png", url: "https://acquired.fm" },
      { name: "The Seen and the Unseen", type: "Policy Podcast", thumbnail: "bg-gradient-to-br from-red-600 to-pink-600", logo: "/tools/seenunseeen.png", url: "https://seenunseen.in" },
      { name: "Empire", type: "History Podcast", thumbnail: "bg-gradient-to-br from-teal-500 to-orange-600", logo: "/tools/empirepod.jpg", url: "https://empirepod.com" },
      { name: "The Rest Is History", type: "History Podcast", thumbnail: "bg-gradient-to-br from-yellow-500 to-teal-600", logo: "/tools/therestishistory.jpeg", url: "https://therestishistory.com" },
      { name: "Art of Manliness", type: "Philosophy Podcast", thumbnail: "bg-gradient-to-br from-slate-600 to-gray-700", logo: "/tools/ArtManLiness.png", url: "https://artofmanliness.com/podcast" },
      { name: "EconTalk", type: "Economics Podcast", thumbnail: "bg-gradient-to-br from-indigo-600 to-blue-700", logo: "/tools/econtalk.jpg", url: "https://econtalk.org" }
    ]
  },
  {
    category: "Communities",
    items: [
      { name: "Let's Build the Future", type: "Tech YouTube", thumbnail: "bg-gradient-to-br from-gray-500 to-black-600", logo: "/tools/lbtf.png", url: "https://letsbuildthefuture.com" },
      { name: "Applied AI", type: "AI Education", thumbnail: "bg-gradient-to-br from-indigo-600 to-blue-700", logo: "/tools/appliedAi.jpg", url: "https://www.youtube.com/@applied_ai_club" },
      { name: "Deep Learning by Andrew Ng", type: "AI Education", thumbnail: "bg-gradient-to-br from-blue-600 to-gray-700", logo: "/tools/deeplearning.png", url: "https://www.deeplearning.ai" },
      // { name: "Workshops by Adil and Mihirr", type: "Creative Workshops", thumbnail: "bg-gradient-to-br from-emerald-500 to-green-600", logo: "/tools/deeplearning.png", url: "https://www.deeplearning.ai" },
    ]
  }
];

export default function ThingsWeLove() {
  const [currentCategoryIndex, setCurrentCategoryIndex] = useState(0);
  const [currentItemIndex, setCurrentItemIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentItemIndex((prev) => {
        const maxItems = thingsWeLove[currentCategoryIndex].items.length;
        if (prev + 1 >= maxItems) {
          setCurrentCategoryIndex((prevCat) => (prevCat + 1) % thingsWeLove.length);
          return 0;
        }
        return prev + 1;
      });
    }, 3000);

    return () => clearInterval(interval);
  }, [currentCategoryIndex]);

  const currentCategory = thingsWeLove[currentCategoryIndex];
  const currentItem = currentCategory.items[currentItemIndex];

  return (
    <section className="py-20 bg-gradient-to-br from-slate-50 to-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground-dark">
            We ❤️
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Tools, platforms, and resources that inspire our work
          </p>
        </div>

        <div className="max-w-2xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${currentCategoryIndex}-${currentItemIndex}`}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.5 }}
              className="text-center"
            >
              <div 
                className={`${currentItem.thumbnail} w-48 h-48 mx-auto rounded-3xl shadow-2xl flex items-center justify-center mb-8 ${currentItem.url ? 'cursor-pointer hover:scale-105 transition-transform' : ''}`}
                onClick={() => currentItem.url && window.open(currentItem.url, '_blank')}
              >
                {currentItem.logo ? (
                      <Image
                        src={currentItem.logo}
                        alt={currentItem.name}
                        width={128}
                        height={128}
                        // className="object-contain"
                        className="object-contain max-w-full max-h-full"
                        priority
                      />
                    ) : (
                      <div className="text-white text-center">
                        <div className="text-3xl font-bold mb-2">
                          {currentItem.name.charAt(0)}
                        </div>
                        <div className="text-sm opacity-80">
                          {currentCategory.category}
                        </div>
                      </div>
                    )}
                {/* <div className="text-white text-center">
                  <div className="text-3xl font-bold mb-2">
                    {currentItem.name.charAt(0)}
                  </div>
                  <div className="text-sm opacity-80">
                    {currentCategory.category}
                  </div>
                </div> */}
              </div>

              <h3 className="text-3xl font-bold text-foreground-dark mb-2">
                {currentItem.name}
              </h3>
              {currentItem.type && (
                <p className="text-lg text-muted-foreground mb-4">
                  {currentItem.type}
                </p>
              )}
              <p className="text-sm text-primary font-medium">
                {currentCategory.category}
              </p>
            </motion.div>
          </AnimatePresence>

          {/* Category indicators */}
            <div className="flex justify-center gap-3 mt-12 flex-nowrap">
              {thingsWeLove.map((category, index) => (
                <button
                  key={category.category}
                  onClick={() => {
                    setCurrentCategoryIndex(index);
                    setCurrentItemIndex(0);
                  }}
                  className={`rounded-full font-medium transition-colors truncate
                    px-2.5 py-1.5 text-xs max-w-[80px]    /* Mobile compressed */
                    sm:px-4 sm:py-2 sm:text-sm sm:max-w-none /* Desktop normal */
                    ${
                      index === currentCategoryIndex
                        ? 'bg-primary text-white'
                        : 'bg-white text-muted-foreground hover:bg-primary/10'
                    }`}
                >
                  {category.category}
                </button>
              ))}
            </div>  
          {/* Item progress indicators */}
          <div className="flex justify-center gap-2 mt-6">
            {currentCategory.items.map((_, index) => (
    <button
      key={index}
      onClick={() => setCurrentItemIndex(index)}
      className={`w-3 h-3 rounded-full transition-colors ${
        index === currentItemIndex
          ? "bg-primary"
          : "bg-gray-300 hover:bg-primary/50"
      }`}
      aria-label={`Go to ${currentCategory.items[index].name}`}
    />
  ))}
          </div>
        </div>
      </div>
    </section>
  );
}
