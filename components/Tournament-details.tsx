"use client"

import type React from "react"
import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"
import { Calendar, Users, Trophy, Gamepad, ChevronRight, ArrowLeft } from "lucide-react"

interface TournamentDetailsProps {
  id: string
  title: string
  description: string
  image: string
  prizes: string[]
  eligibility: string[]
  startDate: string
  entryLink: string
  gameDescription: string
  maxParticipants: number
}

export const FullScreenTournamentDetails: React.FC<TournamentDetailsProps> = ({
  id,
  title,
  description,
  image,
  prizes,
  eligibility,
  startDate,
  entryLink,
  gameDescription,
  maxParticipants,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen bg-black text-white pt-40"
    >
      <div className="max-w-6xl mx-auto px-4 py-8">
        <Link
          href="/tournaments"
          className="inline-flex items-center text-blue-400 hover:text-blue-300 transition-colors mb-6"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Back to Tournaments
        </Link>

        <div className="relative h-[40vh] mb-8">
          <Image src={image || "/placeholder.svg"} alt={title} layout="fill" objectFit="cover" className="rounded-lg" />
        </div>

        <h1 className="text-4xl md:text-6xl font-bold mb-4">{title}</h1>

        <div className="flex items-center space-x-4 text-lg mb-8">
          <div className="flex items-center">
            <Calendar className="w-6 h-6 mr-2" />
            {startDate}
          </div>
          <div className="flex items-center">
            <Users className="w-6 h-6 mr-2" />
            {maxParticipants} Participants
          </div>
        </div>

        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-4">Tournament Overview</h2>
          <p className="text-lg text-gray-300 mb-6">{description}</p>
          <h3 className="text-2xl font-bold mb-4">Game Description</h3>
          <p className="text-lg text-gray-300">{gameDescription}</p>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-6">Prizes</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {prizes.map((prize, index) => (
              <motion.div
                key={index}
                className="bg-gray-800 p-6 rounded-lg text-center"
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <Trophy className="w-12 h-12 mx-auto mb-4 text-yellow-400" />
                <h3 className="text-xl font-bold mb-2">
                  {index === 0 ? "1st Place" : index === 1 ? "2nd Place" : "3rd Place"}
                </h3>
                <p className="text-lg text-blue-400">{prize}</p>
              </motion.div>
            ))}
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-6">Eligibility Requirements</h2>
          <ul className="space-y-4">
            {eligibility.map((requirement, index) => (
              <motion.li
                key={index}
                className="flex items-start space-x-4 bg-gray-800 p-4 rounded-lg"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Gamepad className="w-6 h-6 text-blue-400 mt-1 flex-shrink-0" />
                <span className="text-lg text-gray-300">{requirement}</span>
              </motion.li>
            ))}
          </ul>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-6">How to Participate</h2>
          <ol className="list-decimal list-inside text-lg text-gray-300 space-y-2">
            <li>Register for the tournament using the button below</li>
            <li>Join our Discord server for tournament announcements</li>
            <li>Check your email for match schedules and further instructions</li>
            <li>Prepare your game client and be ready for your matches</li>
          </ol>
        </section>

        <div className="flex justify-center">
          <Link href={entryLink}>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-full flex items-center space-x-2 transition-colors duration-300"
            >
              <span>Register Now</span>
              <ChevronRight className="w-5 h-5" />
            </motion.button>
          </Link>
        </div>
      </div>
    </motion.div>
  )
}

