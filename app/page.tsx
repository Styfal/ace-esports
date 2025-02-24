import Image from "next/image"
import { ArrowRight, Users, Trophy, Calendar } from "lucide-react"
import { FeaturedTournaments } from "@/components/featured-tournaments"
import { PokerTournaments } from "@/components/pokertournaments"

export default function Page() {
  return (
    <main className="flex min-h-screen flex-col items-center">
      {/* Hero Section */}
      <div className="relative w-full">
        {/* Background Image Container */}
        <div className="relative h-[600px] w-full">
          <Image
            src="/Photos/gamingdude.jpg"
            alt="Hero Background"
            fill
            className="object-cover"
            priority
          />
          {/* Dark Overlay */}
          <div className="absolute inset-0 bg-black/70"></div>

          {/* Content */}
          <div className="relative z-10 flex flex-col items-center justify-center h-full px-4">
            <Image
              src="/Photos/aceicon.png"
              alt="GameTourney Logo"
              width={200}
              height={200}
              className="mx-auto mb-8"
              priority
            />
            <h1 className="text-4xl md:text-5xl lg:text-6xl text-white font-bold mb-4 text-shadow-glow uppercase text-center">
             <span className=" text-blue-400">ACE</span> <span className="text-red-500">E</span>SPORTS
            </h1>
            <p className="text-gray-300 text-lg md:text-xl uppercase text-center max-w-2xl">
              Your ultimate Rivals Platform
            </p>
          </div>
        </div>
      </div>

      {/* Featured Tournaments Section */}
      <PokerTournaments/>
      <FeaturedTournaments />

      {/* Features Section */}
      <section className="w-full bg-gradient-to-b from-gray-900 to-black py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-blue-400 mb-12 uppercase">
            Why Choose GameTourney?
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <div className="bg-gray-800/50 p-6 rounded-lg backdrop-blur-sm border border-gray-700 hover:border-blue-500 transition-all duration-300">
              <Trophy className="w-12 h-12 text-blue-400 mb-4" />
              <h3 className="text-xl font-bold text-white mb-2 uppercase">Professional Tournaments</h3>
              <p className="text-gray-300">
                Compete in high-stakes tournaments with professional organization and real-time statistics tracking.
              </p>
            </div>

            <div className="bg-gray-800/50 p-6 rounded-lg backdrop-blur-sm border border-gray-700 hover:border-blue-500 transition-all duration-300">
              <Users className="w-12 h-12 text-blue-400 mb-4" />
              <h3 className="text-xl font-bold text-white mb-2 uppercase">Global Community</h3>
              <p className="text-gray-300">
                Join thousands of players worldwide in our growing community of competitive gamers.
              </p>
            </div>

            <div className="bg-gray-800/50 p-6 rounded-lg backdrop-blur-sm border border-gray-700 hover:border-blue-500 transition-all duration-300">
              <Calendar className="w-12 h-12 text-blue-400 mb-4" />
              <h3 className="text-xl font-bold text-white mb-2 uppercase">Regular Events</h3>
              <p className="text-gray-300">
                Weekly tournaments and special events with exciting prizes and opportunities.
              </p>
            </div>
          </div>

          <div className="text-center mt-12">
            <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg uppercase flex items-center mx-auto gap-2 transition-all duration-300 hover:scale-105">
              Join Now
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </section>
    </main>
  )
}

