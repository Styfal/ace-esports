"use client"

import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"
import { ChevronRight } from "lucide-react"

const partners = [
  {
    name: "KIA",
    logo: "/Photos/Partnerships/kia.png",
    link: "#",
  },
  {
    name: "GATORADE",
    logo: "/Photos/Partnerships/gatorade.png",
    link: "#",
  },
  {
    name: "NBA",
    logo: "/Photos/Partnerships/nba.png",
    link: "#",
  },
  {
    name: "EA Sports",
    logo: "/Photos/Partnerships/easports.png",
    link: "#",
  },
]

export function PartnersSection() {
  return (
    <section className="w-full py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900">Our Partners</h2>
          <Link
            href="/partners"
            className="group flex items-center text-blue-500 hover:text-blue-600 transition-colors"
          >
            <span className="mr-1">EXPLORE OUR PARTNERS</span>
            <motion.div animate={{ x: [0, 5, 0] }} transition={{ repeat: Number.POSITIVE_INFINITY, duration: 1.5 }}>
              <ChevronRight className="w-5 h-5" />
            </motion.div>
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center">
          {partners.map((partner) => (
            <motion.a
              key={partner.name}
              href={partner.link}
              className="relative aspect-[3/1]"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Image
                src={partner.logo || "/placeholder.svg"}
                alt={`${partner.name} logo`}
                fill
                className="object-contain filter grayscale hover:grayscale-0 transition-all duration-300"
              />
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  )
}

