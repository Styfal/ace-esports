"use client"

import Image from "next/image"
import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Crown, Trophy, Gamepad2 } from "lucide-react"

interface TournamentCardProps {
  title: string;
  image: string;
  status: "open" | "closed" | "coming-soon";
  date: string;
  id: string; // Add this to receive the tournament ID
  organizers: {
    name: string;
    logo: string;
  }[];
}

export function TournamentCard({ title, image, status, date, id, organizers }: TournamentCardProps) {
  const getStatusButton = (status: string, id: string) => {
    switch (status) {
      case "open":
        return (
          <Button className="w-full bg-blue-600 hover:bg-blue-900 text-white font-semibold border-2 border-blue-900">
            Registration Open
          </Button>
        )
      case "closed":
        return (
          <Button variant="secondary" className="w-full bg-gray-800/80 text-gray-400 border-2 border-gray-700" disabled>
            Registration Closed
          </Button>
        )
      case "coming-soon":
        return (
          <Button className="w-full bg-black/40 text-gray-500 border-2 border-blue-900 hover:bg-black/60">
            Coming Soon
          </Button>
        )
      default:
        return null
    }
  }

  // Determine the link URL based on status
  const getLinkUrl = () => {
    if (status === "open") {
      return `/tournaments/${id}`; // Use the tournament ID for open registrations
    }
    return "#"; // Use a non-functional link for closed or coming soon
  }

  return (
    <Card className="relative overflow-hidden border-blue-300/30 bg-black/70 shadow-xl opacity-85
    transition-all hover:scale-105 duration-300">
  
      {/* Decorative Corner Elements */}
      <div className="absolute top-0 left-0 w-12 h-12 border-t-2 border-l-2 border-blue-900" />
      <div className="absolute top-0 right-0 w-12 h-12 border-t-2 border-r-2 border-blue-900" />
      <div className="absolute bottom-0 left-0 w-12 h-12 border-b-2 border-l-2 border-blue-900" />
      <div className="absolute bottom-0 right-0 w-12 h-12 border-b-2 border-r-2 border-blue-900" />

      <CardContent className="p-0">
        <div className="relative">
          {/* Main Image */}
          <div className="relative h-48 w-full">
            <Image src={image || "/placeholder.svg"} alt={title} fill className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          </div>

          {/* Featured Badge */}
          <Badge className="absolute left-1/2 -translate-x-1/2 top-4 text-white bg-blue-500 font-semibold px-3 py-1">
            <Crown className="w-4 h-4 mr-1 inline-block" />
            Featured
          </Badge>

          {/* Content Overlay */}
          <div className="p-6 pt-12">
            <h3 className="text-xl font-bold text-white mb-2 text-center border-b border-[#B8860B]/30 pb-2">{title}</h3>
            <p className="text-sm text-gray-600 text-center">{date}</p>
          </div>
        </div>
      </CardContent>

      <CardFooter className="flex flex-col space-y-4 border-t border-white/30 bg-blue/30 p-6">
        <div className="flex items-center justify-between w-full">
          <span className="text-sm text-white">Tournament by</span>
          <div className="flex space-x-2">
            {organizers.map((organizer, index) => (
              <div key={index} className="p-0.5 bg-black rounded-full">
                <Image
                  src={organizer.logo || "/placeholder.svg"}
                  alt={organizer.name}
                  width={30}
                  height={30}
                  className="rounded-full"
                />
              </div>
            ))}
          </div>
        </div>
        <Link 
          href={getLinkUrl()} 
          className={`w-full ${status !== "open" ? "pointer-events-none" : ""}`}
        >
          {getStatusButton(status, id)}
        </Link>
      </CardFooter>
    </Card>
  )
}