"use client"

import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"

const MERCH_ITEMS = [
  {
    title: "2025 PRO KIT",
    description: "Get ready to enter a world of pure esports. This collection is exclusive to top ACE fans only.",
    image: "/Photos/marvelrivals.jpeg",
    cta: {
      text: "DISCOVER ESPORTS",
      href: "/shop/pro-kit",
    },
  },
  {
    title: "VARSITY JACKET",
    description:
      "Timeless yet fresh, the Varsity jacket speaks for itself with unique details. Make it yours and wear it your way.",
    image: "/Photos/marvelrivals.jpeg",
    cta: {
      text: "SHOP NOW",
      href: "/shop/varsity",
    },
  },
  {
    title: "ACE ESSENTIALS",
    description: "A fusion of simplicity and adaptable design, created to complement your unique style.",
    image: "/Photos/marvelrivals.jpeg",
    cta: {
      text: "GET YOURS HERE",
      href: "/shop/essentials",
    },
  },
]

export function MerchGrid() {
  return (
    <section className="w-full bg-black py-10">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {MERCH_ITEMS.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="group"
            >
              {/* Image Container */}
              <div className="relative aspect-[21/9] overflow-hidden mb-2">
                <div className="absolute inset-0 bg-blue-900/50 mix-blend-multiply group-hover:bg-blue-900/30 transition-colors duration-300" />
                <Image
                  src={item.image || "/placeholder.svg"}
                  alt={item.title}
                  layout="fill"
                  objectFit="cover"
                  className="group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Content */}
              <div className="space-y-1 py-4">
                <h2 className="text-[20px] font-bold text-white">{item.title}</h2>
                <p className="text-gray-400 leading-relaxed text-sm py-5">{item.description}</p>
                <Link href={item.cta.href} className="inline-block">
                  <motion.span
                    className="inline-block text-blue-400 hover:text-blue-300 border-b-2 border-transparent hover:border-blue-400 transition-all duration-300 pb-1"
                    whileHover={{ x: 5 }}
                  >
                    {item.cta.text}
                  </motion.span>
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
