"use client"
import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"
import { Code2, Gamepad2, Crosshair, Shield, Trophy, TrophyIcon, Gamepad} from "lucide-react"

const squads = [
  {
    id: "valorant",
    name: "VALORANT",
    image: "/Photos/imen.jpg",
    icon: Code2,
    description: "Ultimate Winners",
    achievements: "10M+ CASH WON",
  },
  {
    id: "valorantacademy",
    name: "VALORANT ACADEMY",
    image: "/photos/valacademy.png",
    icon: Gamepad2,
    description: "Masters of the Rift, dominating the academy scene",
    achievements: "3x Regional Champions",
  },
  {
    id: "marvelrivals",
    name: "Marvel Rivals",
    image: "/Photos/scarlet.jpg",
    icon: Crosshair,
    description: "Precision, strategy, and unmatched tactical expertise",
    achievements: "Global Elite Status",
  },
  {
    id: "marvelrivalsacademy",
    name: "Marvel Rivals Academy",
    image: "/Photos/moon.jpg",
    icon: Shield,
    description: "Elite operators mastering the art of tactical warfare",
    achievements: "Diamond Achievement",
  },
]

export function SquadsGrid() {
  return (
    <section className="w-full min-h-screen bg-black py-20 relative overflow-hidden">
      {/* Matrix-like background effect */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `/Photos/marvelrivals.jpeg`,
          animation: "matrixScroll 20s linear infinite",
        }}
      />

      <div className="container mx-auto px-4 relative z-10 pt-20">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <div className="flex items-center justify-center mb-12 pt-10">
          <div className="h-px bg-gradient-to-r from-transparent via-white to-transparent flex-grow" />
          <h2 className="text-4xl font-bold text-white mx-6 flex items-center transition-all hover:scale-105 ">
           <Gamepad className="w-8 h-8 mr-3 text-white" />
          Our Teams
          </h2>
          <div className="h-px bg-gradient-to-l from-white via-white to-transparent flex-grow" />
        </div>
            <p className="text-gray-400 text-lg md:text-xl max-w-3xl mx-auto">
              Our WILD Cards multiple accolades
            </p>
          </motion.div>
        </div>

        {/* Squads Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {squads.map((squad, index) => (
            <Link key={squad.id} href={`/teams/${squad.id}`}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: index * 0.1 }}
                className="relative group cursor-pointer h-[400px]"
              >
                <div className="w-full h-full relative overflow-hidden rounded-lg border border-gray-800">
                  {/* Background Image */}
                  <Image
                    src={squad.image || "/placeholder.svg"}
                    alt={squad.name}
                    layout="fill"
                    objectFit="cover"
                    className="transition-all duration-500 group-hover:scale-110 group-hover:blur-sm group-hover:brightness-50"
                  />
                  
                  {/* Digital noise overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent mix-blend-overlay opacity-50" />

                  {/* Squad icon */}
                  <div className="absolute top-4 left-4 bg-black/50 p-2 rounded-full backdrop-blur-sm">
                    <squad.icon className="w-6 h-6 text-white" />
                  </div>

                  {/* Basic info always visible */}
                  <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black to-transparent">
                    <h3 className="text-2xl font-bold text-white">{squad.name}</h3>
                  </div>

                  {/* Details that appear on hover */}
                  <div className="absolute inset-0 flex flex-col justify-center items-center p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <p className="text-white text-lg text-center mb-4">{squad.description}</p>
                    <div className="flex items-center gap-2 mb-2">
                      <Trophy className="w-5 h-5 text-cyan-500" />
                      <span className="text-white font-bold">{squad.achievements}</span>
                    </div>
                    <div className="inline-flex items-center text-cyan-500 mt-4">
                      <span>Learn More</span>
                      <motion.span
                        className="ml-2"
                        animate={{ x: [0, 5, 0] }}
                        transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY }}
                      >
                        →
                      </motion.span>
                    </div>
                  </div>

                  {/* Glitch effect lines */}
                
                </div>
              </motion.div>
            </Link>
          ))}
        </div>
      </div>

      <style jsx global>{`
        @keyframes matrixScroll {
          0% { background-position: 0 0; }
          100% { background-position: 0 60px; }
        }
      `}</style>
    </section>
  )
}