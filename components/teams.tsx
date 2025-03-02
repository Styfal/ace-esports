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
          <h2 className="text-4xl font-bold text-white mx-6 flex items-cente ptr transition-all hover:scale-105 ">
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
                className="relative group perspective-1000 cursor-pointer h-[400px]"
              >
                <motion.div
                  whileHover={{ rotateY: 180 }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  className="w-full h-full relative preserve-3d"
                >
                  {/* Front of card */}
                  <div className="absolute inset-0 backface-hidden">
                    <div className="relative w-full h-full bg-gradient-to-br from-gray-900 to-black rounded-lg overflow-hidden border border-gray-800">
                      <Image
                        src={squad.image || "/placeholder.svg"}
                        alt={squad.name}
                        layout="fill"
                        objectFit="cover"
                        className="opacity-60 group-hover:scale-110 transition-transform duration-1000"
                      />
                      {/* Digital noise overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent mix-blend-overlay opacity-50" />

                      {/* Squad icon */}
                      <div className="absolute top-4 left-4 bg-black/50 p-2 rounded-full backdrop-blur-sm">
                        <squad.icon className="w-6 h-6 text-white" />
                      </div>

                      {/* Squad name */}
                      <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black to-transparent">
                        <h3 className="text-2xl font-bold text-white">{squad.name}</h3>
                      </div>

                      {/* Glitch effect lines */}
                      <div className="absolute inset-0 opacity-20">
                        <div className="h-[1px] w-full bg-cyan-500 transform translate-y-[100px] shadow-lg shadow-cyan-500 animate-pulse" />
                        <div className="h-[1px] w-full bg-red-500 transform translate-y-[200px] shadow-lg shadow-red-500 animate-pulse delay-75" />
                        <div className="h-[1px] w-full bg-purple-500 transform translate-y-[300px] shadow-lg shadow-purple-500 animate-pulse delay-150" />
                      </div>
                    </div>
                  </div>

                  {/* Back of card */}
                  <div className="absolute inset-0 backface-hidden rotate-y-180">
                    <div className="w-full h-full bg-gradient-to-br from-gray-900 to-black rounded-lg border border-gray-800 p-6 flex flex-col justify-between">
                      <div>
                        <squad.icon className="w-12 h-12 text-white mb-4" />
                        <h3 className="text-2xl font-bold text-white mb-4">{squad.name}</h3>
                        <p className="text-gray-400 text-lg">{squad.description}</p>
                      </div>

                      <div className="space-y-4">
                        <div className="text-sm text-gray-500">ACHIEVEMENTS</div>
                        <div className="text-white font-bold">{squad.achievements}</div>
                        <div className="inline-flex items-center text-cyan-500">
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
                    </div>
                  </div>
                </motion.div>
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

        .preserve-3d {
          transform-style: preserve-3d;
        }

        .perspective-1000 {
          perspective: 1000px;
        }

        .backface-hidden {
          backface-visibility: hidden;
        }

        .rotate-y-180 {
          transform: rotateY(180deg);
        }
      `}</style>
    </section>
  )
}

