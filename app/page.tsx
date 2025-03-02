import Image from "next/image"
import { ArrowRight, Users, Trophy, Calendar } from "lucide-react"
import { HomeFeaturedTournaments } from "@/components/homepage-tourney"
import { PokerTournaments } from "@/components/pokertournaments"
import { MerchGrid } from "@/components/banner"
import { ImageSlider } from "@/components/imageslider"
import { SocialPost } from "@/components/socialcomp"
import { PartnersSection } from "@/components/partnership"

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
              Your ultimate gaming team 
            </p>
          </div>
        </div>
      </div>

      {/* Featured Tournaments Section */}
      <ImageSlider/>
  

     <HomeFeaturedTournaments/>
    <SocialPost/>
    <PartnersSection/>

      {/* Features Section */}
      
      <MerchGrid/>
    </main>
  )
}

