"use client"

import { Card, CardContent } from "@/components/ui/card"
import { CalendarIcon, ChevronLeft, ChevronRight } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { useEffect, useState } from "react"
import { Newspaper } from "lucide-react"
import Link from "next/link"

// Define types for our articles
type Article = {
  id: string  // Add unique ID for URL slug
  title: string
  date: string
  image: string
  category?: string
}

// Function to convert title to URL slug
const createSlug = (title: string): string => {
  return title
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-')
}

export default function FeaturedNews() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const [category, setCategory] = useState("all")

  const featuredArticles: Article[] = [
    {
      id: "marvel-rivals-announcement",
      title: "ACE ANNOUNCES ENTRY INTO MARVEL RIVALS",
      date: "FEB 20, 2025",
      image: "/Photos/marvelrivals.jpeg",
    },
    {
      id: "ace-esports-classic-competition",
      title: "HERE'S HOW TO ENTER THE ACE ESPORTS CLASSIC COMPETITION",
      date: "FEB 16, 2025",
      image: "/Photos/tournament1.jpg",
    },
    {
      id: "vct-masters-qualification",
      title: "ACE QUALIFIES FOR VCT MASTERS USA",
      date: "FEB 09, 2025",
      image: "/Photos/artist1.jpg",
    },
    {
      id: "new-team-announcement",
      title: "NEW TEAM ANNOUNCEMENT COMING SOON",
      date: "FEB 05, 2025",
      image: "/Photos/academy1.jpg",
    },
  ]

  const allNews: Article[] = [
    {
      id: "marvel-rivals-announcement",
      title: "ACE ANNOUNCES ENTRY INTO MARVEL RIVALS",
      date: "FEB 20, 2025",
      category: "all",
      image: "/Photos/marvelrivals.jpeg",
    },
    {
      id: "ace-esports-classic-competition",
      title: "HERE'S HOW TO ENTER THE ACE ESPORTS CLASSIC COMPETITION",
      date: "FEB 16, 2025",
      category: "all",
      image: "/Photos/tournament1.jpg",
    },
    {
      id: "vct-masters-qualification",
      title: "ACE QUALIFIES FOR VCT MASTERS USA",
      date: "FEB 08, 2025",
      category: "all",
      image: "/Photos/artist1.jpg",
    },
    {
      id: "gatorade-sponsorship",
      title: "ACE ANNOUNCES NEW SPONSOR WITH GATORADE",
      date: "JAN 30, 2025",
      category: "partnerships",
      image: "/Photos/gatorade1.jpg",
    },
    {
      id: "new-partnership",
      title: "ACE NEW PARTNERSHIP",
      date: "JAN 19, 2025",
      category: "partnerships",
      image: "/Photos/gaming1.jpg",
    },
    {
      id: "academy-team-announcement",
      title: "ACE ANNOUNCES ACADEMY TEAM",
      date: "DEC 16, 2024",
      category: "press-release",
      image: "/Photos/tournament2.jpg",
    },
    {
      id: "vct-tournament-qualification",
      title: "ACE QUALIFIES FOR VCT TOURNAMENT",
      date: "JAN 10, 2025",
      category: "valorant",
      image: "/Photos/valorantlogo.png",
    },
  ]

  useEffect(() => {
    let interval: NodeJS.Timeout
    if (!isPaused) {
      interval = setInterval(() => {
        setCurrentIndex((prev) => (prev + 1) % featuredArticles.length)
      }, 5000)
    }
    return () => clearInterval(interval)
  }, [isPaused, featuredArticles.length])

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % featuredArticles.length)
  }

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + featuredArticles.length) % featuredArticles.length)
  }

  const filteredNews = category === "all" ? allNews : allNews.filter((article) => article.category === category)

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full min-h-screen bg-black pt-20 relative"
    >
      {/* Featured News Section */}
      <section
        className="p-6 pb-10 relative"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="flex items-center justify-center mb-12 pt-10"
        >
          <div className="h-px bg-gradient-to-r from-transparent via-white to-transparent flex-grow" />
          <h2 className="text-3xl font-bold text-white mx-6 flex items-center">
            <Newspaper className="w-8 h-8 mr-3 text-white" />
            FEATURED NEWS
          </h2>
          <div className="h-px bg-gradient-to-r from-white via-white to-transparent flex-grow" />
        </motion.div>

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
                  exit={{ x: "-100%" }}
                  transition={{
                    x: { type: "spring", stiffness: 300, damping: 30 },
                    opacity: { duration: 0.3 },
                    scale: { duration: 0.3 },
                  }}
                  style={{
                    zIndex: isActive ? 1 : 0,
                  }}
                >
                  <Link href={`/news/${article.id}`} passHref>
                    <Card className="w-full h-full bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 border-none overflow-hidden cursor-pointer">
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
                          <div className="flex items-center text-gray-400 mb-3">
                            <CalendarIcon className="w-4 h-4 mr-2" />
                            <span className="text-sm font-medium">{article.date}</span>
                          </div>
                          <h2 className="text-3xl font-bold text-white max-w-2xl">{article.title}</h2>
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                </motion.div>
              )
            })}
          </AnimatePresence>

          {/* Navigation Buttons */}
          <button
            onClick={(e) => {
              e.preventDefault(); // Prevent navigation when clicking arrows
              prevSlide();
            }}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-blue-900/50 text-blue-400 hover:bg-blue-800/50 transition-colors"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            onClick={(e) => {
              e.preventDefault(); // Prevent navigation when clicking arrows
              nextSlide();
            }}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-blue-900/50 text-blue-400 hover:bg-blue-800/50 transition-colors"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Dots Navigation */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex gap-2">
            {featuredArticles.map((_, index) => (
              <button
                key={index}
                onClick={(e) => {
                  e.preventDefault(); // Prevent navigation when clicking dots
                  setCurrentIndex(index);
                }}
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
          <nav className="mb-8 flex gap-6 text-[20px] text-center justify-center">
            {["all", "partnerships", "press-release", "valorant"].map((cat) => (
              <motion.button
                key={cat}
                onClick={() => setCategory(cat)}
                className="relative text-gray-300 hover:text-blue-400 transition-colors duration-300 group uppercase"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {cat === "all" ? "ALL NEWS" : cat.replace("-", " ").toUpperCase()}
                <motion.span
                  className="absolute left-0 bottom-0 w-full h-0.5 bg-blue-500"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: category === cat ? 1 : 0 }}
                  transition={{ duration: 0.3 }}
                />
              </motion.button>
            ))}
          </nav>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredNews.map((article, index) => (
              <Link href={`/news/${article.id}`} key={article.id} passHref>
                <div className="group cursor-pointer">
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
                      <h3 className="text-white font-bold line-clamp-2 group-hover:text-blue-300 transition-colors">
                        {article.title}
                      </h3>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </motion.div>
  )
}