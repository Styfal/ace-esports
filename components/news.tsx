import { Card, CardContent } from "@/components/ui/card"
import { CalendarIcon, ChevronLeft, ChevronRight } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { useEffect, useState } from "react"
import { Heart, Spade, Diamond, Club } from "lucide-react"

export default function FeaturedNews() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const [category, setCategory] = useState("all")  // New state to track the selected category

  const featuredArticles = [
    {
      title: "ACE ANNOUNCES ENTRY INTO MARVEL RIVALS",
      date: "FEB 20, 2025",
      image: "/Photos/marvelrivals.jpeg"
    },
    {
      title: "HERE'S HOW TO ENTER THE ACE ESPORTS CLASSIC COMPETITION",
      date: "FEB 16, 2025",
      image: "/Photos/tournament1.jpg",
    },
    {
      title: "ACE QUALIFIES FOR VCT MASTERS USA",
      date: "FEB 09, 2025",
      image: "/Photos/artist1.jpg",
    },
    {
      title: "NEW TEAM ANNOUNCEMENT COMING SOON",
      date: "FEB 05, 2025",
      image: "/Photos/academy1.jpg",
    },
  ]

  const allNews = [
    {
      title: "ACE ANNOUNCES ENTRY INTO MARVEL RIVALS",
      date: "FEB 20, 2025",
      category: "all", // Add category field to each article
      image: "/Photos/marvelrivals.jpeg",
    },
    {
      title: "HERE'S HOW TO ENTER THE ACE ESPORTS CLASSIC COMPETITION",
      date: "FEB 16, 2025",
      category: "all",
      image: "/Photos/tournament1.jpg",
    },
    {
      title: "ACE QUALIFIES FOR VCT MASTERS USA",
      date: "FEB 08, 2025",
      category: "all",
      image: "/Photos/artist1.jpg",
    },
    {
      title: "ACE ANNOUNCES NEW SPONSOR WITH GATORADE",
      date: "JAN 30, 2025",
      category: "partnerships", // Assign categories
      image: "/Photos/gatorade1.jpg",
    },
    {
      title: "ACE NEW PARTNERSHIP",
      date: "JAN 19, 2025",
      category: "partnerships",
      image: "/Photos/gaming1.jpg",
    },
    {
      title: "ACE ANNOUNCES ACADEMY TEAM",
      date: "DEC 16, 2024",
      category: "press-release",
      image: "/Photos/tournament2.jpg",
    },
    {
      title: "ACE QUALIFIES FOR VCT TOURNAMENT",
      date: "JAN 10, 2025",
      category: "valorant",
      image: "/Photos/valorantlogo.png",
    },
    // Add more articles as needed with proper categories
  ]

  useEffect(() => {
    let interval: NodeJS.Timeout
    if (!isPaused) {
      interval = setInterval(() => {
        setCurrentIndex((prev) => (prev + 1) % featuredArticles.length)
      }, 5000) // Change slide every 5 seconds
    }
    return () => clearInterval(interval)
  }, [isPaused, featuredArticles.length])

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % featuredArticles.length)
  }

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + featuredArticles.length) % featuredArticles.length)
  }

  // Filter news based on the selected category
  const filteredNews = category === "all" 
    ? allNews 
    : allNews.filter((article) => article.category === category)

  return (
    <div className="w-full min-h-screen bg-black pt-20 relative">
      {/* Card suits background */}
      <div
        className="absolute inset-0 bg-blue-900 bg-opacity-80 grid grid-cols-10 gap-3 p-10 opacity-50"
        style={{
          maskImage: "linear-gradient(to top, transparent, black 20%, black 80%, transparent)",
          WebkitMaskImage:
            "linear-gradient(to top, transparent, black 20%, black 80%, transparent)",
        }}
      >
        {[...Array(200)].map((_, index) => (
          <div key={index} className="flex justify-center items-center">
            {index % 4 === 0 && (
              <Spade size={64} className="text-gray-500 opacity-30" />
            )}
            {index % 4 === 1 && (
              <Heart size={64} className="text-gray-500 opacity-30" />
            )}
            {index % 4 === 2 && (
              <Club size={64} className="text-gray-500 opacity-30" />
            )}
            {index % 4 === 3 && (
              <Diamond size={64} className="text-gray-500 opacity-30" />
            )}
          </div>
        ))}
      </div>

      {/* Featured News Section */}
      <section
        className="p-6 pb-16 relative"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <h1 className="text-center text-[50px] font-bold text-white mb-8 relative">
          <span className="relative z-10">FEATURED NEWS</span>
          <div className="h-px bg-gradient-to-r from-transparent via-[#0460E0] to-transparent flex-grow" />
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
                        <div className="flex items-center text-gray-400 mb-3">
                          <CalendarIcon className="w-4 h-4 mr-2" />
                          <span className="text-sm font-medium">{article.date}</span>
                        </div>
                        <h2 className="text-3xl font-bold text-white max-w-2xl">{article.title}</h2>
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
          <nav className="mb-8 flex gap-6 text-sm">
            <button
              onClick={() => setCategory("all")}
              className="relative text-gray-300 hover:text-blue-400 transition-colors duration-300 group uppercase"
            >
              ALL NEWS
              <span className="absolute left-0 bottom-0 w-full h-0.5 bg-blue-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></span>
            </button>
            <button
              onClick={() => setCategory("partnerships")}
              className="relative text-gray-300 hover:text-blue-400 transition-colors duration-300 group uppercase"
            >
              PARTNERSHIPS
              <span className="absolute left-0 bottom-0 w-full h-0.5 bg-blue-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></span>
            </button>
            <button
              onClick={() => setCategory("press-release")}
              className="relative text-gray-300 hover:text-blue-400 transition-colors duration-300 group uppercase"
            >
              PRESS RELEASE
              <span className="absolute left-0 bottom-0 w-full h-0.5 bg-blue-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></span>
            </button>
            <button
              onClick={() => setCategory("valorant")}
              className="relative text-gray-300 hover:text-blue-400 transition-colors duration-300 group uppercase"
            >
              VALORANT
              <span className="absolute left-0 bottom-0 w-full h-0.5 bg-blue-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></span>
            </button>
          </nav>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredNews.map((article, index) => (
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
                    <h3 className="text-white font-bold line-clamp-2 group-hover:text-blue-300 transition-colors">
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
