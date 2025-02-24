"use client"

import Image from "next/image"
import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Crown, Trophy, Gamepad2 } from "lucide-react"

interface TournamentCardProps {
  title: string
  image: string
  status: "open" | "closed" | "coming-soon"
  date: string
  organizers: {
    name: string
    logo: string
  }[]
}

export function TournamentCard({ title, image, status, date, organizers }: TournamentCardProps) {
  const getStatusButton = (status: string) => {
    switch (status) {
      case "open":
        return (
          <Button className="w-full bg-[#B8860B]/90 hover:bg-[#8B6508] text-white font-semibold border-2 border-[#FFD700]/20">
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
          <Button className="w-full bg-black/40 text-[#FFD700] border-2 border-[#FFD700]/30 hover:bg-black/60">
            Coming Soon
          </Button>
        )
      default:
        return null
    }
  }

  return (
    <Card className="relative overflow-hidden border-[#B8860B]/30 bg-black/70 shadow-xl opacity-85
    transition-all hover:scale-105 duration-300">
      {/* Card suit pattern overlay */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100' viewBox='0 0 100 100'%3E%3Cg fill='%23808080' fill-opacity='0.3'%3E%3Cpath d='M50 15c-3 0-6 2-6 5 0 2 1 3 2 4-2 1-3 3-3 5s1 4 3 5c-1 1-2 2-2 4 0 3 3 5 6 5s6-2 6-5c0-2-1-3-2-4 2-1 3-3 3-5s-1-4-3-5c1-1 2-2 2-4 0-3-3-5-6-5zm-25 25c-3 0-6 2-6 5 0 2 1 3 2 4-2 1-3 3-3 5s1 4 3 5c-1 1-2 2-2 4 0 3 3 5 6 5s6-2 6-5c0-2-1-3-2-4 2-1 3-3 3-5s-1-4-3-5c1-1 2-2 2-4 0-3-3-5-6-5zm50 0c-3 0-6 2-6 5 0 2 1 3 2 4-2 1-3 3-3 5s1 4 3 5c-1 1-2 2-2 4 0 3 3 5 6 5s6-2 6-5c0-2-1-3-2-4 2-1 3-3 3-5s-1-4-3-5c1-1 2-2 2-4 0-3-3-5-6-5zm-25 25c-3 0-6 2-6 5 0 2 1 3 2 4-2 1-3 3-3 5s1 4 3 5c-1 1-2 2-2 4 0 3 3 5 6 5s6-2 6-5c0-2-1-3-2-4 2-1 3-3 3-5s-1-4-3-5c1-1 2-2 2-4 0-3-3-5-6-5z'/%3E%3C/g%3E%3C/svg%3E")`,
          backgroundSize: "100px 100px",
        }}
      />

      {/* Decorative Corner Elements */}
      <div className="absolute top-0 left-0 w-12 h-12 border-t-2 border-l-2 border-[#B8860B]/40" />
      <div className="absolute top-0 right-0 w-12 h-12 border-t-2 border-r-2 border-[#B8860B]/40" />
      <div className="absolute bottom-0 left-0 w-12 h-12 border-b-2 border-l-2 border-[#B8860B]/40" />
      <div className="absolute bottom-0 right-0 w-12 h-12 border-b-2 border-r-2 border-[#B8860B]/40" />

      {/* Top Left Icon */}
      <div className="absolute top-2 left-2 text-[#FFD700]">
        <Trophy className="w-8 h-8" />
      </div>

      {/* Top Right Icon */}
      <div className="absolute top-2 right-2 text-[#FFD700]">
        <Gamepad2 className="w-8 h-8" />
      </div>

      <CardContent className="p-0">
        <div className="relative">
          {/* Main Image */}
          <div className="relative h-48 w-full">
            <Image src={image || "/placeholder.svg"} alt={title} fill className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          </div>

          {/* Featured Badge */}
          <Badge className="absolute left-1/2 -translate-x-1/2 top-4 bg-gradient-to-r from-[#B8860B]/90 to-[#FFD700]/90 text-black font-semibold px-3 py-1">
            <Crown className="w-4 h-4 mr-1 inline-block" />
            Featured
          </Badge>

          {/* Content Overlay */}
          <div className="p-6 pt-12">
            <h3 className="text-xl font-bold text-white mb-2 text-center border-b border-[#B8860B]/30 pb-2">{title}</h3>
            <p className="text-sm text-[#FFD700] text-center">{date}</p>
          </div>
        </div>
      </CardContent>

      <CardFooter className="flex flex-col space-y-4 border-t border-[#B8860B]/30 bg-black/30 p-6">
        <div className="flex items-center justify-between w-full">
          <span className="text-sm text-[#B8860B]">Tournament by</span>
          <div className="flex space-x-2">
            {organizers.map((organizer, index) => (
              <div key={index} className="p-0.5 bg-gradient-to-r from-[#B8860B]/90 to-[#FFD700]/90 rounded-full">
                <Image
                  src={organizer.logo || "/placeholder.svg"}
                  alt={organizer.name}
                  width={24}
                  height={24}
                  className="rounded-full"
                />
              </div>
            ))}
          </div>
        </div>
        <Link href="/tournaments" className="w-full">
          {getStatusButton(status)}
        </Link>
      </CardFooter>
    </Card>
  )
}