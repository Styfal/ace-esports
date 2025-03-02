"use client"

import { Card, CardContent } from "@/components/ui/card"
import { CalendarIcon, ChevronLeft, ChevronRight } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { useEffect, useState } from "react"
import { Spade, Heart, Club, Diamond } from "lucide-react"

export default function FeaturedNews() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const [activeCategory, setActiveCategory] = useState("ALL NEWS")

  const featuredArticles = [
    {
      title: "SENTINELS ANNOUNCES ENTRY INTO MARVEL RIVALS",
      date: "FEB 20, 2025",
      image:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202025-02-25%20104529-7esV6RnfO42rMCERXikpr13aoV4L13.png",
    },
    {
      title: "HERE'S HOW TO ENTER THE SENSET CLASSIC COMPETITION",
      date: "FEB 16, 2025",
      image: "/placeholder.svg?height=200&width=400",
    },
    {
      title: "SENTINELS BECOME SECOND AMERICAS TEAM TO QUALIFY FOR VCT MASTERS BANGKOK",
      date: "FEB 09, 2025",
      image: "/placeholder.svg?height=200&width=400",
    },
    {
      title: "NEW TEAM ANNOUNCEMENT COMING SOON",
      date: "FEB 05, 2025",
      image: "/placeholder.svg?height=200&width=400",
    },
  ]

  const allNews = {
    "ALL NEWS": [
      {
        title: "SENTINELS ANNOUNCES ENTRY INTO MARVEL RIVALS",
        date: "FEB 20, 2025",
        image:
          "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image_2025-02-25_105948980-KCaLsV5nVCAKj2f49zCMeENOaGLQds.png",
      },
      {
        title: "HERE'S HOW TO ENTER THE SENSET CLASSIC COMPETITION",
        date: "FEB 16, 2025",
        image: "/placeholder.svg?height=200&width=400",
      },
      {
        title: "SENTINELS BECOME SECOND AMERICAS TEAM TO QUALIFY FOR VCT MASTERS BANGKOK",
        date: "FEB 08, 2025",
        image: "/placeholder.svg?height=200&width=400",
      },
      {
        title: "SENTINELS TO REWARD COMMUNITY MEMBERS WHO PROMOTE THE BUNDLE",
        date: "JAN 30, 2025",
        image: "/placeholder.svg?height=200&width=400",
      },
      {
        title: "SENTINELS ANNOUNCES PARTNERSHIP WITH RED BULL ENERGY DRINK",
        date: "JAN 19, 2025",
        image: "/placeholder.svg?height=200&width=400",
      },
      {
        title: "SENTINELS ANNOUNCES CUBERT ACADEMY, A VALORANT ACADEMY TEAM FOR THE 2025 SEASON",
        date: "DEC 16, 2024",
        image: "/placeholder.svg?height=200&width=400",
      },
    ],
    PARTNERSHIPS: [
      {
        title: "SENTINELS ANNOUNCES PARTNERSHIP WITH RED BULL ENERGY DRINK",
        date: "JAN 19, 2025",
        image: "/placeholder.svg?height=200&width=400",
      },
      {
        title: "SENTINELS TEAMS UP WITH GAMING GEAR MANUFACTURER LOGITECH",
        date: "DEC 05, 2024",
        image: "/placeholder.svg?height=200&width=400",
      },
      {
        title: "NEW APPAREL LINE LAUNCHED IN COLLABORATION WITH ADIDAS",
        date: "NOV 22, 2024",
        image: "/placeholder.svg?height=200&width=400",
      },
    ],
    "PRESS RELEASE": [
      {
        title: "SENTINELS ANNOUNCES ENTRY INTO MARVEL RIVALS",
        date: "FEB 20, 2025",
        image:
          "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image_2025-02-25_105948980-KCaLsV5nVCAKj2f49zCMeENOaGLQds.png",
      },
      {
        title: "SENTINELS EXPANDS INTO MOBILE ESPORTS WITH NEW PUBG MOBILE TEAM",
        date: "JAN 10, 2025",
        image: "/placeholder.svg?height=200&width=400",
      },
      {
        title: "ANNUAL FINANCIAL REPORT SHOWS RECORD GROWTH FOR SENTINELS",
        date: "DEC 30, 2024",
        image: "/placeholder.svg?height=200&width=400",
      },
    ],
    VALORANT: [
      {
        title: "SENTINELS BECOME SECOND AMERICAS TEAM TO QUALIFY FOR VCT MASTERS BANGKOK",
        date: "FEB 08, 2025",
        image: "/placeholder.svg?height=200&width=400",
      },
      {
        title: "SENTINELS ANNOUNCES CUBERT ACADEMY, A VALORANT ACADEMY TEAM FOR THE 2025 SEASON",
        date: "DEC 16, 2024",
        image: "/placeholder.svg?height=200&width=400",
      },
      {
        title: "SENTINELS VALORANT ROSTER CHANGES: NEW ADDITIONS FOR 2025",
        date: "NOV 30, 2024",
        image: "/placeholder.svg?height=200&width=400",
      },
    ],
  }

  useEffect(() => {
    let interval: NodeJS.Timeout
    if (!isPaused) {
      interval = setInterval(() => {
        setCurrentIndex((prev) => (prev + 1) % featuredArticles.length)
      }, 5000) // Change slide every 5 seconds
    }
    return () => clearInterval(interval)
  }, [isPaused])

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % featuredArticles.length)
  }

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + featuredArticles.length) % featuredArticles.length)
  }

  return (
    <div className="w-full min-h-screen bg-black relative">
      {/* Card suits background: spades, diamonds, hearts, and clubs */}
      <div
        className="fixed inset-0 bg-blue-950 bg-opacity-90 grid grid-cols-10 gap-3 p-10 opacity-20 pointer-events-none"
        style={{
          maskImage: "linear-gradient(to top, transparent, black 20%, black 80%, transparent)",
          WebkitMaskImage: "linear-gradient(to top, transparent, black 20%, black 80%, transparent)",
        }}
      >
        {[...Array(200)].map((_, index) => (
          <div key={index} className="flex justify-center items-center">
            {index % 4 === 0 && <Spade size={32} className="text-blue-300" />}
            {index % 4 === 1 && <Heart size={32} className="text-blue-300" />}
            {index % 4 === 2 && <Club size={32} className="text-blue-300" />}
            {index % 4 === 3 && <Diamond size={32} className="text-blue-300" />}
          </div>
        ))}
      </div>
      {/* Featured News Section */}
      <section
        className="p-6 pb-16 relative"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <h1 className="text-3xl font-bold text-blue-500 mb-8 relative">
          <span className="relative z-10">FEATURED NEWS</span>
          <div className="absolute -bottom-2 left-0 h-1 w-24 bg-gradient-to-r from-blue-500 to-cyan-500" />
        </h1>

        <div className="relative h-[600px] overflow-hidden">
          <AnimatePresence initial={false}>
            {featuredArticles.map((article, index) => {
              const isActive = index === currentIndex
              const offset = (index - currentIndex) * 100

              return (
                <motion.div
                  key={index}
                  className="absolute top-0 left-0 w-full h-full"
                  initial={{ x: "100%" }}
                  animate={{
                    x: `${offset}%`,
                    opacity: isActive ? 1 : 0.3,
                    scale: isActive ? 1 : 0.9,
                  }}
                  transition={{
                    x: { type: "spring", stiffness: 300, damping: 30 },
                    opacity: { duration: 0.3 },
                    scale: { duration: 0.3 },
                  }}
                  style={{
                    zIndex: isActive ? 1 : 0,
                  }}
                >
                  <Card className="w-full h-full bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 border-none overflow-hidden">
                    <CardContent className="p-0 relative h-full">
                      <div
                        className={`absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent z-10 transition-opacity duration-500 ${isActive ? "opacity-100" : "opacity-50"}`}
                      />
                      <img
                        src={article.image || "/placeholder.svg"}
                        alt={article.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute bottom-0 left-0 p-8 z-20 w-full">
                        <div className="flex items-center text-blue-400 mb-3">
                          <CalendarIcon className="w-4 h-4 mr-2" />
                          <span className="text-sm font-medium">{article.date}</span>
                        </div>
                        <h2 className="text-3xl font-bold text-blue-400 max-w-2xl">{article.title}</h2>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              )
            })}
          </AnimatePresence>

          {/* Navigation Buttons */}
          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-blue-900/50 text-blue-400 hover:bg-blue-800/50 transition-colors"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-blue-900/50 text-blue-400 hover:bg-blue-800/50 transition-colors"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Dots Navigation */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex gap-2">
            {featuredArticles.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  index === currentIndex ? "bg-blue-400 w-4" : "bg-blue-900 hover:bg-blue-800"
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* All News Section */}
      <section className="p-6 border-t border-blue-900/30">
        <div className="max-w-7xl mx-auto">
          <nav className="mb-8 flex flex-wrap gap-6 text-sm">
            {Object.keys(allNews).map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`${
                  activeCategory === category
                    ? "text-blue-500 font-bold"
                    : "text-gray-500 hover:text-blue-500 transition-colors"
                }`}
              >
                {category}
              </button>
            ))}
          </nav>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {allNews[activeCategory].map((article, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.1 * index }}
                className="group cursor-pointer"
              >
                <div className="flex gap-4 items-start transform-gpu transition-all duration-500 hover:scale-[1.02]">
                  <div className="w-48 h-32 overflow-hidden rounded relative flex-shrink-0">
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-transparent z-10 transition-colors duration-500 group-hover:from-blue-900/80 group-hover:via-blue-800/50" />
                    <img
                      src={article.image || "/placeholder.svg"}
                      alt={article.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center text-blue-500 mb-2">
                      <CalendarIcon className="w-3 h-3 mr-1" />
                      <span className="text-xs font-medium">{article.date}</span>
                    </div>
                    <h3 className="text-blue-400 font-bold line-clamp-2 group-hover:text-blue-300 transition-colors">
                      {article.title}
                    </h3>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

