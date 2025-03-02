"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react"

const images = [
  {
    src: "/Photos/marvelrivals.jpeg",
    alt: "Gaming Event 1",
    title: "VCT Championship Finals",
    description: "Experience the intensity of professional Valorant competition.",
    link: "/events/vct-championship",
  },
  {
    src: "/Photos/tournament1.jpg",
    alt: "Gaming Event 2",
    title: "Marvel Rivals Tournament",
    description: "Watch the best teams battle it out in Marvel Rivals.",
    link: "/events/marvel-rivals-tournament",
  },
  {
    src: "/Photos/tournament2.jpg",
    alt: "Gaming Event 3",
    title: "ACE Team Training Facility",
    description: "Take a look inside our state-of-the-art training facility.",
    link: "/facility",
  },
]

export function ImageSlider() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)

  useEffect(() => {
    let interval: NodeJS.Timeout

    if (isAutoPlaying) {
      interval = setInterval(() => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length)
      }, 3000) // Change slide every 5 seconds
    }

    return () => clearInterval(interval)
  }, [isAutoPlaying])

  const handlePrevious = () => {
    setIsAutoPlaying(false)
    setCurrentIndex((prevIndex) => (prevIndex - 1 + images.length) % images.length)
  }

  const handleNext = () => {
    setIsAutoPlaying(false)
    setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length)
  }

  const handleMouseEnter = () => setIsAutoPlaying(false)
  const handleMouseLeave = () => setIsAutoPlaying(true)

  return (
    <div
      className="relative w-full h-[600px] overflow-hidden bg-black"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Navigation Buttons */}
      <button
        onClick={handlePrevious}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full transition-colors duration-300"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>
      <button
        onClick={handleNext}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full transition-colors duration-300"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Progress Indicators */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex space-x-2">
        {images.map((_, index) => (
          <button
            key={index}
            onClick={() => {
              setIsAutoPlaying(false)
              setCurrentIndex(index)
            }}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              index === currentIndex ? "bg-white w-8" : "bg-white/50"
            }`}
          />
        ))}
      </div>

      {/* Images */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          transition={{ duration: 0.7 }}
          className="absolute inset-0"
        >
          <Image
            src={images[currentIndex].src || "/placeholder.svg"}
            alt={images[currentIndex].alt}
            layout="fill"
            objectFit="cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="absolute bottom-16 left-8 right-8 text-white"
          >
            <h2 className="text-4xl font-bold mb-2">{images[currentIndex].title}</h2>
            <p className="text-lg text-gray-200 mb-4">{images[currentIndex].description}</p>
            <Link href={images[currentIndex].link}>
              <motion.button
                whileHover={{ scale: 1.05 }}
                className="group flex items-center space-x-2 hover:text-blue-400 text-blue-200 font-bold py-2 px-4 transition-colors duration-300"
              >
                <span>Learn More</span>
                <motion.div whileHover={{ x: 5 }} className="bg-white rounded-full p-1 group-hover:shadow-glow">
                  <ArrowRight className="w-4 h-4 text-blue-600" />
                </motion.div>
              </motion.button>
            </Link>
          </motion.div>
        </motion.div>
      </AnimatePresence>
    </div>
  )
}

