"use client"
import { motion } from "framer-motion"
import { Gift, ThumbsUp, Wallet, Facebook, Twitter, Instagram, Youtube, Twitch } from "lucide-react"

const promotions = [
  {
    icon: Gift,
    title: "FREE GIVEAWAYS",
    subtitle: "for users who",
    highlight: "FOLLOW SOCIAL",
    color: "text-white",
  },
  {
    icon: ThumbsUp,
    title: "BE THE FIRST",
    subtitle: "TO KNOW",
    highlight: "OF NEW DROPS",
    color: "text-white",
  },
  {
    icon: Wallet,
    title: "GET THE LATEST",
    subtitle: "",
    highlight: "PROMOTIONS",
    color: "text-white",
  },
]

const socialLinks = [
  { icon: Facebook, href: "https://facebook.com", label: "Facebook" },
  { icon: Twitter, href: "https://twitter.com", label: "Twitter" },
  { icon: Instagram, href: "https://instagram.com", label: "Instagram" },
  { icon: Youtube, href: "https://youtube.com", label: "YouTube" },
  { icon: Twitch, href: "https://twitch.tv", label: "Twitch" },
]

export function SocialPost() {
  return (
    <section className="w-full bg-black py-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Social Media Links */}
          <div className="space-y-6">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-4xl font-bold"
            >
              <span className="text-white">FOLLOW</span> US
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-gray-400"
            >
              Stay connected with us on social media for the latest updates, events, and exclusive content.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="flex space-x-4"
            >
              {socialLinks.map((link, index) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="bg-gray-800 p-3 rounded-full text-white hover:bg-blue-500 transition-colors duration-300"
                >
                  <link.icon className="w-6 h-6" />
                  <span className="sr-only">{link.label}</span>
                </motion.a>
              ))}
            </motion.div>
          </div>

          {/* Promotions Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {promotions.map((promo, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-gray-900 p-6 rounded-lg text-center group hover:bg-gray-800 transition-colors duration-300"
              >
                <promo.icon className="w-10 h-10 mx-auto mb-4 text-blue-400 group-hover:scale-110 transition-transform duration-300" />
                <div className="space-y-1">
                  <p className="text-white font-bold">
                    {promo.title} <span className="text-sm text-gray-400">{promo.subtitle}</span>
                  </p>
                  <p className={`${promo.color} font-bold`}>{promo.highlight}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

