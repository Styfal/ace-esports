import { TournamentCard } from "@/components/tournament-card"
import Link from "next/link"
import { Trophy } from "lucide-react"
import { Spade, Heart, Diamond, Club} from "lucide-react"


const TOURNAMENTS = [
  {
    title: "Rivals Junior Tournament",
    image:
      "/Photos/marvelrivals.jpeg",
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
    status: "open" as const,
    date: "Starts Feb 2024",
    organizers: [
      {
        name: "GameTourney",
        logo: "/Photos/aceicon.png",
      },
     
    ],
  },
]
export function HomeFeaturedTournaments() {
  return (
    <section className="w-full py-16 relative bg-black overflow-hidden">
      {/* Card suits background: spades, diamonds, hearts, and clubs */}
      <div className="absolute inset-0 bg-blue-900 bg-opacity-80 grid grid-cols-10 gap-3 p-10 opacity-50" style={{
        maskImage: "linear-gradient(to top, transparent, black 5%, black 90%, transparent)",
        WebkitMaskImage: "linear-gradient(to top, transparent, black 5%, black 90%, transparent)",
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

      <div className="container mx-auto px-4 relative z-10 pt-10">
        <div className="flex items-center justify-center mb-12">
          <div className="h-px bg-gradient-to-r from-transparent via-white to-transparent flex-grow" />
          <h2 className="text-2xl font-bold text-white mx-6 flex items-cente ptr">
            <Trophy className="w-8 h-8 mr-3 text-white" />
            FEATURED TOURNAMENTS
          </h2>
          <div className="h-px bg-gradient-to-r from-white via-white to-transparent flex-grow" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {TOURNAMENTS.map((tournament, index) => (
            <TournamentCard key={index} {...tournament} />
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/tournaments"
            className="inline-block bg-gradient-to-b from-blue-500 to-blue-900 text-white font-bold py-3 px-12 rounded-sm hover:text-blue-100 hover:scale-105 transition-all duration-300"
          >
            View All Tournaments
          </Link>
        </div>
      </div>
    </section>
  )
}