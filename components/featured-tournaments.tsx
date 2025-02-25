import { TournamentCard } from "@/components/tournament-card"
import Link from "next/link"
import { Trophy } from "lucide-react"
import { Spade, Heart, Diamond, Club} from "lucide-react"


const TOURNAMENTS = [
  {
    title: "8 Ball Pool Summer Tournament 23",
    image:
      "/placeholder.svg?height=600&width=1200",
    status: "open" as const,
    date: "Starts Feb 2024",
    organizers: [
      {
        name: "GameTourney",
        logo: "/placeholder.svg?height=600&width=1200",
      },
      {
        name: "Halo Vale",
        logo: "/placeholder.svg?height=600&width=1200",
      },
    ],
  },
  {
    title: "Ludo Tournament Summer Edition 23",
    image: "/placeholder.svg?height=600&width=1200",
    status: "open" as const,
    date: "Starts Feb 2024",
    organizers: [
      {
        name: "GameTourney",
        logo: "/placeholder.svg?height=600&width=1200",
      },
      {
        name: "Halo Vale",
        logo: "/placeholder.svg?height=600&width=1200",
      },
    ],
  },
  {
    title: "Brawl Stars SHOWDOWN Daily Tournament 49",
    image: "/placeholder.svg?height=600&width=1200",
    status: "open" as const,
    date: "Starts Feb 2024",
    organizers: [
      {
        name: "GameTourney",
        logo: "/placeholder.svg?height=24&width=24",
      },
      {
        name: "Halo Vale",
        logo: "/placeholder.svg?height=24&width=24",
      },
    ],
  },
  {
    title: "FIFA 23 Ultimate Team Daily Tournament 4",
    image: "/placeholder.svg?height=300&width=400",
    status: "open" as const,
    date: "Starts Feb 2024",
    organizers: [
      {
        name: "GameTourney",
        logo: "/placeholder.svg?height=24&width=24",
      },
      {
        name: "Halo Vale",
        logo: "/placeholder.svg?height=24&width=24",
      },
    ],
  },
  {
    title: "Super Smash Bros Daily Tournament 45",
    image: "/placeholder.svg?height=300&width=400",
    status: "closed" as const,
    date: "Starts Feb 2024",
    organizers: [
      {
        name: "GameTourney",
        logo: "/placeholder.svg?height=24&width=24",
      },
      {
        name: "Halo Vale",
        logo: "/placeholder.svg?height=24&width=24",
      },
    ],
  },
  {
    title: "Valorant Death Match Daily Tournament 45",
    image: "/placeholder.svg?height=300&width=400",
    status: "coming-soon" as const,
    date: "Starts Feb 2024",
    organizers: [
      {
        name: "GameTourney",
        logo: "/placeholder.svg?height=24&width=24",
      },
      {
        name: "Halo Vale",
        logo: "/placeholder.svg?height=24&width=24",
      },
    ],
  },
]
export function FeaturedTournaments() {
  return (
    <section className="w-full py-16 relative bg-black overflow-hidden">
      {/* Card suits background: spades, diamonds, hearts, and clubs */}
      <div className="absolute inset-0 bg-blue-900 bg-opacity-80 grid grid-cols-10 gap-3 p-10 opacity-50" style={{
        maskImage: "linear-gradient(to top, transparent, black 20%, black 80%, transparent)",
        WebkitMaskImage: "linear-gradient(to top, transparent, black 20%, black 80%, transparent)",
      }}>
        {[...Array(200)].map((_, index) => (
          <div key={index} className="flex justify-center items-center">
            {index % 4 === 0 && <Spade size={64} className="text-gray-500 opacity-30" />}
            {index % 4 === 1 && <Heart size={64} className="text-gray-500 opacity-30" />}
            {index % 4 === 2 && <Club size={64} className="text-gray-500 opacity-30" />}
            {index % 4 === 3 && <Diamond size={64} className="text-gray-500 opacity-30" />}
          </div>
        ))}
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="flex items-center justify-center mb-12">
          <div className="h-px bg-gradient-to-r from-transparent via-[#FFD700] to-transparent flex-grow" />
          <h2 className="text-3xl font-bold text-white mx-6 flex items-cente ptr">
            <Trophy className="w-8 h-8 mr-3 text-[#FFD700]" />
            FEATURED TOURNAMENTS
          </h2>
          <div className="h-px bg-gradient-to-r from-[#FFD700] via-[#FFD700] to-transparent flex-grow" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {TOURNAMENTS.map((tournament, index) => (
            <TournamentCard key={index} {...tournament} />
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/tournaments"
            className="inline-block bg-gradient-to-r from-[#B8860B] to-[#FFD700] text-black font-bold py-3 px-12 rounded-sm hover:from-[#8B6508] hover:to-[#B8860B] transition-all duration-300"
          >
            View All Tournaments
          </Link>
        </div>
      </div>
    </section>
  )
}