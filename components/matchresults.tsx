"use client"

import { useState } from "react"
import Image from "next/image"
import { motion, AnimatePresence } from "framer-motion"
import { Trophy, Calendar, Clock, ChevronRight, TrophyIcon } from "lucide-react"

type PastMatch = {
  game: string
  tournament: string
  date: string
  time: string
  team1: {
    name: string
    logo: string
    score: number
  }
  team2: {
    name: string
    logo: string
    score: number
  }
  status: "completed"
  highlight?: boolean
}

type UpcomingMatch = {
  game: string
  tournament: string
  date: string
  time: string
  team1: {
    name: string
    logo: string
  }
  team2: {
    name: string
    logo: string
  }
  status: "upcoming"
}

const PAST_MATCHES: PastMatch[] = [
  {
    game: "VALORANT",
    tournament: "2025 VCT Game Changers EMEA: Stage 1",
    date: "Feb 27, 2025",
    time: "5:05 PM CET",
    team1: {
      name: "GIANTX",
      logo: "/Photos/valorantlogo.png",
      score: 2,
    },
    team2: {
      name: "ACE",
      logo: "/Photos/aceicon.png",
      score: 1,
    },
    status: "completed",
    highlight: true,
  },
  {
    game: "VALORANT",
    tournament: "VCT LOCK//IN São Paulo",
    date: "Feb 25, 2025",
    time: "3:00 PM CET",
    team1: {
      name: "ACE",
      logo: "/Photos/aceicon.png",
      score: 2,
    },
    team2: {
      name: "LOUD",
      logo: "/Photos/marvellogo.png",
      score: 0,
    },
    status: "completed",
  },
]

const UPCOMING_MATCHES: UpcomingMatch[] = [
  {
    game: "VALORANT",
    tournament: "VCT Americas League 2025",
    date: "Mar 5, 2025",
    time: "8:00 PM CET",
    team1: {
      name: "ACE",
      logo: "/Photos/aceicon.png",
    },
    team2: {
      name: "100T",
      logo: "/Photos/marvellogo.png",
    },
    status: "upcoming",
  },
  {
    game: "Marvel Rivals",
    tournament: "MR World Championship 2025",
    date: "Mar 8, 2025",
    time: "6:00 PM CET",
    team1: {
      name: "ACE",
      logo: "/Photos/aceicon.png",
    },
    team2: {
      name: "T1",
      logo: "/Photos/marvellogo.png",
    },
    status: "upcoming",
  },
]

type MatchCardProps = {
  match: PastMatch | UpcomingMatch
  variant: "past" | "upcoming"
}

const MatchCard = ({ match, variant }: MatchCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      whileHover={{ scale: 1.02 }}
      className="group relative bg-gradient-to-r from-gray-900 to-black rounded-lg overflow-hidden shadow-lg hover:shadow-blue-500/10 transition-shadow duration-300"
    >
      {/* Glowing rim */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-blue-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <div
          className="absolute inset-0 bg-gradient-to-r from-blue-400 to-blue-600 opacity-0 group-hover:opacity-75 transition-opacity duration-300"
          style={{
            clipPath: "inset(0 0 0 0 round 8px)",
            animation: "rotate 4s linear infinite",
          }}
        />
      </div>

      {/* Card content */}
      <div className="relative z-10 bg-gradient-to-r from-gray-900 to-black m-[2px] rounded-lg overflow-hidden">
        {/* Tournament Info */}
        <div className="bg-blue-900/30 px-6 py-3 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <Trophy className="w-4 h-4 text-blue-400" />
            <span className="text-sm font-medium text-white">{match.game}</span>
          </div>
          <div className="flex items-center space-x-2 text-sm text-gray-400">
            <Calendar className="w-4 h-4" />
            <span>{match.date}</span>
            <Clock className="w-4 h-4 ml-2" />
            <span>{match.time}</span>
          </div>
        </div>

        {/* Teams */}
        <div className="p-6">
          <div className="text-sm text-blue-400 mb-4">{match.tournament}</div>
          <div className="flex items-center justify-between">
            {/* Team 1 */}
            <div className="flex items-center space-x-4">
              <div className="relative w-16 h-16">
                <Image
                  src={match.team1.logo || "/placeholder.svg"}
                  alt={match.team1.name}
                  layout="fill"
                  objectFit="contain"
                  className="rounded-full"
                />
              </div>
              <span className="text-lg font-bold text-white">{match.team1.name}</span>
            </div>

            {/* Score or VS */}
            <div className="flex items-center space-x-4">
              {variant === "past" && "score" in match.team1 && "score" in match.team2 ? (
                <div className="text-3xl font-bold text-white">
                  <span className={match.team1.score > match.team2.score ? "text-blue-400" : "text-gray-500"}>
                    {match.team1.score}
                  </span>
                  <span className="mx-2 text-gray-600">-</span>
                  <span className={match.team2.score > match.team1.score ? "text-blue-400" : "text-gray-500"}>
                    {match.team2.score}
                  </span>
                </div>
              ) : (
                <div className="text-2xl font-bold text-blue-400 text-center">VS</div>
              )}
            </div>

            {/* Team 2 */}
            <div className="flex items-center space-x-4">
              <span className="text-lg font-bold text-white">{match.team2.name}</span>
              <div className="relative w-16 h-16">
                <Image
                  src={match.team2.logo || "/placeholder.svg"}
                  alt={match.team2.name}
                  layout="fill"
                  objectFit="contain"
                  className="rounded-full"
                />
              </div>
            </div>
          </div>

          {variant === "upcoming" && (
            <motion.button
              whileHover={{ x: 5 }}
              className="mt-4 w-full bg-blue-600/20 hover:bg-blue-600/30 text-blue-400 py-2 rounded-lg flex items-center justify-center space-x-2 transition-colors duration-300"
            >
              <span>Watch Match</span>
              <ChevronRight className="w-4 h-4" />
            </motion.button>
          )}
        </div>
      </div>
    </motion.div>
  )
}

export function MatchResults() {
  const [activeTab, setActiveTab] = useState<"upcoming" | "past">("upcoming")

  return (
    <section className="w-full py-16 bg-black">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
        <div className="flex items-center justify-center mb-12 pt-10">
          <div className="h-px bg-gradient-to-r from-transparent via-white to-transparent flex-grow" />
          <h2 className="text-3xl font-bold text-white mx-6 flex items-cente ptr ">
            <TrophyIcon className="w-8 h-8 mr-3 text-WHITE" />
            TOURNAMENT RESULTS
          </h2>
          <div className="h-px bg-gradient-to-r from-white via-white to-transparent flex-grow" />
        </div>
          <p className="text-gray-400 text-lg">
            WATCH THEM LIVE OR VIEW PAST RESULTS
          </p>
        </motion.div>

        {/* Tabs */}
        <div className="flex justify-center mb-8">
          <div className="inline-flex rounded-lg p-1 bg-gray-900">
            {["upcoming", "past"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab as "upcoming" | "past")}
                className={`relative px-6 py-2 rounded-lg text-sm font-medium transition-colors duration-300 ${
                  activeTab === tab ? "text-white" : "text-gray-400 hover:text-gray-300"
                }`}
              >
                {activeTab === tab && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute inset-0 bg-blue-600/20 rounded-lg"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
                <span className="relative z-10">{tab.charAt(0).toUpperCase() + tab.slice(1)}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Match List */}
        <div className="space-y-6">
          <AnimatePresence mode="wait">
            {activeTab === "upcoming" ? (
              <motion.div
                key="upcoming"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                {UPCOMING_MATCHES.map((match, index) => (
                  <MatchCard key={index} match={match} variant="upcoming" />
                ))}
              </motion.div>
            ) : (
              <motion.div
                key="past"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                {PAST_MATCHES.map((match, index) => (
                  <MatchCard key={index} match={match} variant="past" />
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}