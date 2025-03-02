"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import { Spade, Heart, Diamond, Club, Twitter, Twitch, Youtube, ArrowLeft } from "lucide-react"

type TeamMember = {
  name: string
  role: string
  image: string
  bio: string
  suit: typeof Spade | typeof Heart | typeof Diamond | typeof Club
  socials: {
    twitter: string
    twitch: string
    youtube: string
  }
  stats: {
    wins: number
    kdr: number
    headshotPercentage: number
  }
}

type TeamMembers = {
  [key: string]: TeamMember[]
}

const teamNames: Record<string, string> = {
  marvelrivals: "Marvel Rivals",
  "marvelrivalsacademy": "Marvel Rivals Academy",
  valorant: "Valorant",
  "valorantacademy": "Valorant Academy",
}

export function TeamMembersPage({ teamId, members }: { teamId: string; members: TeamMember[] }) {
  const [selectedMember, setSelectedMember] = useState<number | null>(null)

  const handleCardClick = (index: number) => {
    setSelectedMember(selectedMember === index ? null : index)
  }

  return (
    <div className="min-h-screen bg-black py-20 relative overflow-hidden pt-40">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="grid grid-cols-10 gap-8 p-8">
          {[...Array(100)].map((_, i) => {
            const Icon = [Spade, Heart, Diamond, Club][i % 4]
            return <Icon key={i} className="w-8 h-8 text-white transform rotate-45" />
          })}
        </div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Back Button */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
          className="mb-8"
        >
          <Link href="/teams" className="inline-flex items-center text-white hover:text-blue-500 transition-colors">
            <ArrowLeft className="mr-2 h-5 w-5" />
            <span className="font-medium">Back to Teams</span>
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-white">{teamNames[teamId] || "Team"}</span>{" "}
            <span className="text-blue-500">ROSTER</span>
          </h1>
          <p className="text-gray-400 text-lg">Click on a player to learn more</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {members.map((member, index) => (
            <div key={index} className="space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="relative cursor-pointer"
                onClick={() => handleCardClick(index)}
              >
                <div className="relative aspect-[3/4] bg-gradient-to-br from-gray-900 to-black rounded-lg overflow-hidden border border-gray-800 transition-all duration-300 hover:shadow-lg hover:shadow-blue-600">
                  <Image
                    src={member.image || "/placeholder.svg"}
                    alt={member.name}
                    layout="fill"
                    objectFit="cover"
                    className="opacity-80 transition-opacity duration-300 hover:opacity-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />

                  {/* Card Decorations */}
                  <div className="absolute top-4 left-4">
                    <member.suit className="w-6 h-6 text-blue-500" />
                  </div>
                  <div className="absolute bottom-4 right-4 transform rotate-180">
                    <member.suit className="w-6 h-6 text-blue-500" />
                  </div>

                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <h3 className="text-xl font-bold text-white mb-1">{member.name}</h3>
                    <p className="text-blue-500">{member.role}</p>
                  </div>
                </div>
              </motion.div>

              {/* Player Details Popup */}
              <AnimatePresence>
                {selectedMember === index && (
                  <motion.div
                    initial={{ opacity: 0, y: -20, height: 0 }}
                    animate={{ opacity: 1, y: 0, height: "auto" }}
                    exit={{ opacity: 0, y: -20, height: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="bg-gradient-to-br from-gray-900 to-black rounded-lg p-6 border border-gray-800 shadow-lg"
                  >
                    <p className="text-gray-300 mb-4">{member.bio}</p>
                    <div className="grid grid-cols-3 gap-4 mb-4">
                      <div className="text-center">
                        <p className="text-lg font-bold text-blue-500">{member.stats.wins}</p>
                        <p className="text-sm text-gray-400">Wins</p>
                      </div>
                      <div className="text-center">
                        <p className="text-lg font-bold text-blue-500">{member.stats.kdr.toFixed(2)}</p>
                        <p className="text-sm text-gray-400">K/D Ratio</p>
                      </div>
                      <div className="text-center">
                        <p className="text-lg font-bold text-blue-500">{member.stats.headshotPercentage}%</p>
                        <p className="text-sm text-gray-400">Headshot %</p>
                      </div>
                    </div>
                    <div className="flex justify-center space-x-6">
                      <a
                        href={member.socials.twitter}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-400 hover:text-blue-500 transition-colors"
                      >
                        <Twitter className="w-6 h-6" />
                      </a>
                      <a
                        href={member.socials.twitch}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-400 hover:text-blue-500 transition-colors"
                      >
                        <Twitch className="w-6 h-6" />
                      </a>
                      <a
                        href={member.socials.youtube}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-400 hover:text-blue-500 transition-colors"
                      >
                        <Youtube className="w-6 h-6" />
                      </a>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

