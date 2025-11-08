"use client"
import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { Card } from "@/components/ui/card";
import Image from "next/image";

interface Tool {
  name: string;
  category: string;
  description: string;
  logo: string;
  website?: string;
  color?: string;
}

const tools: Tool[] = [
  // Platforms & Tools
  {
    name: "Replit",
    category: "Development Platform",
    description: "Vibe-coding platform for building apps with AI",
    logo: "https://cdn.worldvectorlogo.com/logos/replit-icon.svg",
    website: "https://replit.com",
    color: "#F26207"
  },
  {
    name: "PostHog", 
    category: "Analytics",
    description: "Open-source product analytics platform",
    logo: "https://cdn.worldvectorlogo.com/logos/posthog-icon.svg",
    website: "https://posthog.com",
    color: "#F54E00"
  },
  {
    name: "n8n",
    category: "Automation", 
    description: "Fair-code workflow automation platform",
    logo: "https://cdn.worldvectorlogo.com/logos/n8n-icon.svg",
    website: "https://n8n.io",
    color: "#EA4B71"
  },
  {
    name: "OpenAI",
    category: "AI Research",
    description: "Leading AI research and deployment company",
    logo: "https://cdn.worldvectorlogo.com/logos/openai-2.svg", 
    website: "https://openai.com",
    color: "#412991"
  },
  {
    name: "Vercel",
    category: "Web Platform",
    description: "Platform for frontend frameworks and static sites",
    logo: "https://cdn.worldvectorlogo.com/logos/vercel.svg",
    website: "https://vercel.com",
    color: "#000000"
  },
  {
    name: "Claude",
    category: "AI Assistant",
    description: "AI assistant by Anthropic for helpful conversations",
    logo: "https://ui-avatars.com/api/?name=Claude&background=C15F3C&color=fff&size=40&bold=true",
    website: "https://claude.ai",
    color: "#C15F3C"
  },
  {
    name: "ClickUp",
    category: "Productivity",
    description: "All-in-one workspace for teams",
    logo: "https://cdn.worldvectorlogo.com/logos/clickup.svg",
    website: "https://clickup.com",
    color: "#7B68EE"
  },
  {
    name: "NotebookLM",
    category: "AI Research Tool",
    description: "Google's AI-powered research assistant",
    logo: "https://ui-avatars.com/api/?name=NotebookLM&background=4285F4&color=fff&size=40&bold=true",
    website: "https://notebooklm.google.com",
    color: "#4285F4"
  },
  
  // Books
  {
    name: "Small Data",
    category: "Business Book",
    description: "The Tiny Clues That Uncover Huge Trends by Martin Lindstrom",
    logo: "https://ui-avatars.com/api/?name=Small+Data&background=2563EB&color=fff&size=40&bold=true",
    website: "https://www.martinlindstrom.com/our-books/small-data/",
    color: "#2563EB"
  },
  {
    name: "The Hard Thing About Hard Things",
    category: "Business Book", 
    description: "Building a Business When There Are No Easy Answers by Ben Horowitz",
    logo: "https://ui-avatars.com/api/?name=Hard+Thing&background=DC2626&color=fff&size=40&bold=true",
    website: "https://a16z.com/books/the-hard-thing-about-hard-things/",
    color: "#DC2626"
  },
  {
    name: "How Brands Grow",
    category: "Marketing Book",
    description: "What Marketers Don't Know by Byron Sharp",
    logo: "https://ui-avatars.com/api/?name=Brands+Grow&background=059669&color=fff&size=40&bold=true",
    website: "http://marketinglawsofgrowth.com/",
    color: "#059669"
  },
  {
    name: "Design of Everyday Things",
    category: "Design Book",
    description: "Principles of Human-Centered Design by Don Norman",
    logo: "https://ui-avatars.com/api/?name=Design+Things&background=7C3AED&color=fff&size=40&bold=true",
    website: "https://jnd.org/books/the-design-of-everyday-things-revised-and-expanded-edition/",
    color: "#7C3AED"
  },

  // Newsletters & Blogs  
  {
    name: "Lenny's Newsletter",
    category: "Product Newsletter",
    description: "Product insights and career advice for PMs",
    logo: "https://ui-avatars.com/api/?name=Lenny&background=F97316&color=fff&size=40&bold=true",
    website: "https://lennysnewsletter.com",
    color: "#F97316"
  },
  {
    name: "Jabberwock",
    category: "Cultural Blog",
    description: "Film and literature criticism by Jai Arjun Singh",
    logo: "https://ui-avatars.com/api/?name=Jabberwock&background=4338CA&color=fff&size=40&bold=true",
    website: "http://jaiarjun.blogspot.com",
    color: "#4338CA"
  },

  // Podcasts
  {
    name: "Acquired",
    category: "Tech Podcast",
    description: "Every company has a story - Ben Gilbert & David Rosenthal",
    logo: "https://ui-avatars.com/api/?name=Acquired&background=1F2937&color=fff&size=40&bold=true",
    website: "https://acquired.fm",
    color: "#1F2937"
  },
  {
    name: "The Seen and the Unseen",
    category: "Policy Podcast",
    description: "Politics, economics & behavioral science by Amit Varma",
    logo: "https://ui-avatars.com/api/?name=Seen+Unseen&background=10B981&color=fff&size=40&bold=true",
    website: "https://seenunseen.in",
    color: "#10B981"
  },
  {
    name: "Empire",
    category: "History Podcast",
    description: "Rise and fall of empires with William Dalrymple & Anita Anand",
    logo: "https://ui-avatars.com/api/?name=Empire&background=B91C1C&color=fff&size=40&bold=true",
    website: "https://empirepod.com",
    color: "#B91C1C"
  },
  {
    name: "The Rest Is History",
    category: "History Podcast", 
    description: "Historical deep dives by Tom Holland & Dominic Sandbrook",
    logo: "https://ui-avatars.com/api/?name=Rest+History&background=DC2626&color=fff&size=40&bold=true",
    website: "https://therestishistory.com",
    color: "#DC2626"
  },
  {
    name: "Art of Manliness",
    category: "Philosophy Podcast",
    description: "Timeless virtues and practical wisdom by Brett McKay",
    logo: "https://ui-avatars.com/api/?name=Art+Manliness&background=92400E&color=fff&size=40&bold=true",
    website: "https://artofmanliness.com/podcast",
    color: "#92400E"
  },
  {
    name: "EconTalk",
    category: "Economics Podcast",
    description: "Conversations for the Curious by Russ Roberts",
    logo: "https://ui-avatars.com/api/?name=EconTalk&background=1E40AF&color=fff&size=40&bold=true",
    website: "https://econtalk.org",
    color: "#1E40AF"
  },

  // YouTube Channels & Online Learning
  {
    name: "Let's Build the Future",
    category: "Tech YouTube",
    description: "Entrepreneurship and innovation insights",
    logo: "https://ui-avatars.com/api/?name=Build+Future&background=EF4444&color=fff&size=40&bold=true",
    website: "https://letsbuildthefuture.com",
    color: "#EF4444"
  },
  {
    name: "Applied AI",
    category: "AI Education",
    description: "Practical AI applications and tutorials",
    logo: "https://ui-avatars.com/api/?name=Applied+AI&background=8B5CF6&color=fff&size=40&bold=true",
    website: "https://www.youtube.com/@applied_ai_club",
    color: "#8B5CF6"
  },
  {
    name: "Deep Learning by Andrew Ng",
    category: "AI Education",
    description: "Machine learning courses and lectures",
    logo: "https://cdn.worldvectorlogo.com/logos/deeplearning-ai.svg",
    website: "https://www.deeplearning.ai",
    color: "#00A9FF"
  },
  {
    name: "Workshops by Adil and Mihirr", 
    category: "Creative Workshops",
    description: "Design and creative skill development",
    logo: "https://ui-avatars.com/api/?name=Adil+Mihirr&background=6A00FF&color=fff&size=40&bold=true",
    color: "#6A00FF"
  }
];

const categories = [
  "Development Platform",
  "Analytics", 
  "Automation",
  "AI Research",
  "Web Platform",
  "AI Assistant",
  "Productivity",
  "AI Research Tool",
  "Business Book",
  "Marketing Book", 
  "Design Book",
  "Product Newsletter",
  "Cultural Blog",
  "Tech Podcast",
  "Policy Podcast",
  "History Podcast",
  "Philosophy Podcast",
  "Economics Podcast", 
  "Tech YouTube",
  "AI Education",
  "Creative Workshops"
];

export default function ToolsShowcase() {
  return (
    <section className="py-24 bg-gray-50 dark:bg-gray-900" id="tools">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
            We ❤️
          </h3>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            The platforms, books, podcasts, and educational resources that power our work and inspire our thinking.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {tools.map((tool, index) => (
            <motion.div
              key={tool.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.05 }}
              viewport={{ once: true }}
            >
              <Card className="group h-full bg-white dark:bg-gray-800 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                <div className="p-6 flex flex-col h-full">
                  <div className="flex items-start space-x-4 mb-4">
                    <div className="relative flex-shrink-0 w-12 h-12 rounded-lg bg-gray-100 dark:bg-gray-700 flex items-center justify-center overflow-hidden">
                      <Image
                        src={tool.logo}
                        alt={`${tool.name} logo`}
                        fill
                        className="object-contain"
                        style={{ color: tool.color }}
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-semibold text-gray-900 dark:text-white text-sm mb-1 truncate">
                        {tool.name}
                      </h4>
                      <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200">
                        {tool.category}
                      </span>
                    </div>
                  </div>
                  
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 flex-1">
                    {tool.description}
                  </p>
                  
                  {tool.website && (
                    <a
                      href={tool.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center text-sm text-purple-600 hover:text-purple-700 dark:text-purple-400 dark:hover:text-purple-300 transition-colors group-hover:underline"
                    >
                      Visit <ExternalLink className="w-3 h-3 ml-1" />
                    </a>
                  )}
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: true }}
        >
          <p className="text-sm text-gray-500 dark:text-gray-400">
            These tools and resources represent the cutting edge of technology, business thinking, and creative inspiration that inform our approach to marketing and training.
          </p>
        </motion.div>
      </div>
    </section>
  );
}