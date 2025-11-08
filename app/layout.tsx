import type { Metadata } from "next"
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google"
import Script from "next/script"
import "./globals.css"
import { queryClient } from "@/lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster"
import { TooltipProvider } from "@/components/ui/tooltip"
import { ThemeProvider } from "@/components/theme-provider"

// const inter = Inter({ subsets: ["latin"], variable: "--font-inter" })
// const jetbrains = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains" })
// const grotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-grotesk" })

const inter = Inter({ 
  subsets: ["latin"], 
  variable: "--font-sans", 
  weight: ["300", "400", "500", "600", "700", "800"], 
  display: "swap" 
})

const jetbrains = JetBrains_Mono({ 
  subsets: ["latin"], 
  variable: "--font-mono", 
  weight: ["400", "500", "600"], 
  display: "swap" 
})

const grotesk = Space_Grotesk({ 
  subsets: ["latin"], 
  variable: "--font-display", 
  weight: ["400", "500", "600", "700"], 
  display: "swap" 
})
export const metadata: Metadata = {
  title: "Cleershot - Modern Marketing & Training Agency",
  description:
    "Get a Cleershot at growth, one day at a time. No hacks. No shortcuts. Modern marketing agency offering fractional CMO services, performance marketing, creative strategy, and GenAI training.",
  openGraph: {
    type: "website",
    url: "https://cleershot.com",
    title: "Cleershot - Modern Marketing & Training Agency",
    description:
      "Get a Cleershot at growth, one day at a time. No hacks. No shortcuts. Modern marketing agency offering fractional CMO services, performance marketing, creative strategy, and GenAI training.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Cleershot - Modern Marketing & Training Agency",
    description:
      "Get a Cleershot at growth, one day at a time. No hacks. No shortcuts. Modern marketing agency offering fractional CMO services, performance marketing, creative strategy, and GenAI training.",
  },
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/icon-192x192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512x512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
}

export const viewport = {
  themeColor: "#6A00FF",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrains.variable} ${grotesk.variable}`}
    >
      <body>
        <QueryClientProvider client={queryClient}>
          <ThemeProvider>
            <TooltipProvider>
              <Toaster />
              {children}
            </TooltipProvider>
          </ThemeProvider>
        </QueryClientProvider>
        <Script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-VRL94R5JGW"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-VRL94R5JGW');
          `}
        </Script>

        {/* <Script
          src="https://replit.com/public/js/replit-dev-banner.js"
          strategy="afterInteractive"
        /> */}
      </body>
    </html>
  )
}
