"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { TournamentCard } from "@/components/tournament-card"
import { Trophy } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"

const TOURNAMENTS = [
  {
    title: "Rivals Junior Tournament",
    id: "rivals-junior-tournament",
    image: "/Photos/marvelrivals.jpeg",
    status: "open" as const,
    date: "Starts Feb 2024",
    organizers: [
      {
        name: "GameTourney",
        logo: "/Photos/aceicon.png",
      },
    ],
  },
  {
    title: "Ludo Tournament Summer Edition 23",
    image: "/Photos/artist1.jpg",
    id: "ludo-tournament-summer-edition",
    status: "open" as const,
    date: "Starts Feb 2024",
    organizers: [
      {
        name: "GameTourney",
        logo: "/Photos/aceicon.png",
      },
    ],
  },
  {
    title: "Brawl Stars SHOWDOWN Daily Tournament 49",
    image: "/Photos/gatorade1.jpg",
    id: "brawl-stars-49",
    status: "open" as const,
    date: "Starts Feb 2024",
    organizers: [
      {
        name: "GameTourney",
        logo: "/Photos/aceicon.png",
      },
    ],
  },
  {
    title: "FIFA 23 Ultimate Team Daily Tournament 4",
    image: "/Photos/gamingdude.jpg",
    id: "fifa-23-tournament-4",
    status: "open" as const,
    date: "Starts Feb 2024",
    organizers: [
      {
        name: "GameTourney",
        logo: "/Photos/aceicon.png",
      },
    ],
  },
  {
    title: "Super Smash Bros Daily Tournament 45",
    image: "/Photos/tournament2.jpg",
    id: "smash-bros-tournament-45",
    status: "closed" as const,
    date: "Starts Feb 2024",
    organizers: [
      {
        name: "GameTourney",
        logo: "/Photos/aceicon.png",
      },
    ],
  },
  {
    title: "Valorant Death Match Daily Tournament 45",
    image: "/Photos/tournament1.jpg",
    id: "valorant-death-match-45",
    status: "coming-soon" as const,
    date: "Starts Feb 2024",
    organizers: [
      {
        name: "GameTourney",
        logo: "/Photos/aceicon.png",
      },
    ],
  },
]

function SlidingImageCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const openTournaments = TOURNAMENTS.filter((tournament) => tournament.status === "open")

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % openTournaments.length)
    }, 3000)
    return () => clearInterval(interval)
  }, [openTournaments.length])

  return (
    <div className="relative w-full h-[500px] overflow-hidden mb-12">
      <AnimatePresence initial={false}>
        {openTournaments.map((tournament, index) => (
          <motion.div
            key={index}
            className={`absolute top-0 left-0 w-full h-full flex flex-col justify-center items-center text-white bg-cover bg-center ${index === currentIndex ? "z-10" : "z-0"}`}
            style={{ backgroundImage: `url(${tournament.image})` }}
            initial={{ opacity: 0 }}
            animate={{ opacity: index === currentIndex ? 1 : 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
          >
            <h3 className="text-4xl font-bold mb-4">{tournament.title}</h3>
            <p className="text-lg mb-8">{tournament.date}</p>
            <Link href={`/news/${tournament.id}`} key={tournament.id} passHref className="bg-blue-600 hover:bg-blue-800 text-white py-2 px-6 rounded-lg text-lg">
              Register
            </Link>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  )
}

export function FeaturedTournaments() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full min-h-screen bg-black pt-40 pb-10 relative"
    >
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="flex items-center justify-center mb-12"
        >
          <div className="h-px bg-gradient-to-r from-transparent via-white to-transparent flex-grow" />
          <h2 className="text-3xl font-bold text-white mx-6 flex items-center">
            <Trophy className="w-8 h-8 mr-3 text-white" />
            FEATURED TOURNAMENTS
          </h2>
          <div className="h-px bg-gradient-to-r from-white via-white to-transparent flex-grow" />
        </motion.div>
      </div>
      <SlidingImageCarousel />
      <div className="container mx-auto px-4 relative z-10 pt-5">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="flex items-center justify-center mb-12"
        >
          <div className="h-px bg-gradient-to-r from-transparent via-white to-transparent flex-grow" />
          <h2 className="text-2xl font-bold text-white mx-6 flex items-center">
            <Trophy className="w-8 h-8 mr-3 text-white" />
            UPCOMING TOURNAMENTS
          </h2>
          <div className="h-px bg-gradient-to-r from-white via-white to-transparent flex-grow" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {TOURNAMENTS.map((tournament, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * index, duration: 0.5 }}
            >
              <TournamentCard {...tournament} />
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.5 }}
          className="mt-12 text-center"
        >
          <Link
            href="/tournaments"
            className="inline-block bg-gradient-to-b from-blue-500 to-blue-900 text-white font-bold py-3 px-12 rounded-sm hover:text-blue-100 hover:scale-105 transition-all duration-300"
          >
            View All Tournaments
          </Link>
        </motion.div>
      </div>
    </motion.div>
  )
}

