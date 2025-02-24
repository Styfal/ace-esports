import { Trophy, Heart, Club, Diamond, Spade, Image } from "lucide-react";
import Link from "next/link";

const TOURNAMENTS = [
  { title: "8 Ball Pool Summer Tournament 23", status: "open", date: "24th Feb 2025", image: "/images/pool.png" },
  { title: "Ludo Tournament Summer Edition 22", status: "open", date: "23rd Feb 2025", image: "/images/ludo.png" },
  { title: "Brawl Stars SHOWDOWN Daily Tournament 40", status: "open", date: "23rd Feb 2025", image: "/images/brawlstars.png" },
  { title: "FC 25 Ultimate Team Daily Tournament 4", status: "open", date: "23rd Feb 2025", image: "/images/fc25.png" },
  { title: "Super Smash Bros Daily Tournament 43", status: "closed", date: "23rd Feb 2025", image: "/images/smashbros.png" },
  { title: "Valorant Death Match Daily Tournament 45", status: "coming-soon", date: "24th Feb 2025", image: "/images/valorant.png" },
];

export function PokerTournaments() {
  return (
    <section className="w-full py-16 relative bg-black overflow-hidden">
      <div className="absolute inset-0 bg-blue-900 bg-opacity-80 grid grid-cols-10 gap-3 p-10 opacity-50" style={{
        maskImage: "linear-gradient(to top, transparent, black 20%, black 80%, transparent)",
        WebkitMaskImage: "linear-gradient(to top, transparent, black 20%, black 80%, transparent)",
      }}>
        {[...Array(100)].map((_, index) => (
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
          <h2 className="text-3xl font-bold text-white mx-6 flex items-center">
            <Trophy className="w-8 h-8 mr-3 text-[#FFD700]" />
            FEATURED TOURNAMENTS
          </h2>
          <div className="h-px bg-gradient-to-r from-[#FFD700] via-[#FFD700] to-transparent flex-grow" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {TOURNAMENTS.map((tournament, index) => (
            <div key={index} className="border-2 border-[#8C1426] rounded-lg p-6 bg-black/80 text-white">
              <img src={tournament.image} alt={tournament.title} className="w-full h-40 object-cover rounded-md mb-4" />
              <h3 className="text-xl font-bold mb-2">{tournament.title}</h3>
              <p className="text-sm text-gray-400">Registration starts: {tournament.date}</p>
              <div className="mt-4">
                <span
                  className={`inline-block py-2 px-4 rounded-md text-sm font-bold ${
                    tournament.status === "open"
                      ? "bg-green-600"
                      : tournament.status === "closed"
                      ? "bg-gray-600"
                      : "bg-yellow-600"
                  }`}
                >
                  {tournament.status === "open"
                    ? "Registration Open"
                    : tournament.status === "closed"
                    ? "Registration Closed"
                    : "Coming Soon"}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/tournaments"
            className="inline-block bg-gradient-to-r from-[#B8860B] to-[#FFD700] text-black font-bold py-3 px-12 rounded-sm hover:from-[#8B6508] hover:to-[#B8860B] transition-all duration-300"
          >
            View All
          </Link>
        </div>
      </div>
    </section>
  );
}
