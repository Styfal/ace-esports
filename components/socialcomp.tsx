"use client"
import { motion } from "framer-motion"
import { Award, Bell, Ticket, Facebook, Twitter, Instagram, Youtube, Twitch } from "lucide-react"

const promotions = [
  {
    icon: Award,
    title: "FREE GIVEAWAYS",
    subtitle: "FOR USERS WHO",
    highlight: "FOLLOW SOCIAL",
    color: "text-blue-400",
  },
  {
    icon: Bell,
    title: "BE THE FIRST",
    subtitle: "TO KNOW",
    highlight: "OF KEY INFORMATION",
    color: "text-blue-400",
  },
  {
    icon: Ticket,
    title: "GET A TICKET",
    subtitle: "TO OUR",
    highlight: "TOURNAMENTS",
    color: "text-blue-400",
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
    <section className="w-full bg-gradient-to-b from-black to-gray-950 py-16 relative overflow-hidden">
      {/* Abstract background elements */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-blue-600 rounded-full filter blur-3xl opacity-5 -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-500 rounded-full filter blur-3xl opacity-5 translate-x-1/2 translate-y-1/2"></div>
      
      <div className="container mx-auto px-4 max-w-5xl relative z-10">
        {/* Section Header with animated underline */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white inline-block relative">
            CONNECT WITH US
            <motion.span 
              className="absolute bottom-0 left-0 h-1 bg-blue-500"
              initial={{ width: "0%" }}
              whileInView={{ width: "100%" }}
              transition={{ duration: 0.8, delay: 0.2 }}
            ></motion.span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Social Media Links */}
          <div className="lg:col-span-5 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="space-y-3"
            >
              <h3 className="text-2xl font-bold">
                <span className="text-white">JOIN OUR</span>{" "}
                <span className="text-blue-400">COMMUNITY</span>
              </h3>
              <p className="text-gray-400 text-sm">
                Stay connected with us on social media for the latest updates and exclusive content.
              </p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="flex flex-wrap justify-center lg:justify-start gap-3"
            >
              {socialLinks.map((link, index) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  whileHover={{ 
                    scale: 1.1, 
                    boxShadow: "0 0 12px rgba(59, 130, 246, 0.5)" 
                  }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ type: "spring", stiffness: 400, damping: 10, delay: index * 0.1 }}
                  className="bg-gray-900 p-3 text-white rounded-lg flex items-center justify-center group border border-gray-800 hover:border-blue-500 hover:bg-gray-800 transition-all duration-300"
                >
                  <link.icon className="w-5 h-5 text-blue-400 group-hover:text-blue-300" />
                  <span className="sr-only">{link.label}</span>
                </motion.a>
              ))}
            </motion.div>
          </div>

          {/* Vertical divider */}
          <div className="hidden lg:block lg:col-span-1">
            <div className="h-full w-px bg-gradient-to-b from-transparent via-blue-900/30 to-transparent mx-auto"></div>
          </div>

          {/* Promotions Grid */}
          <div className="lg:col-span-6 space-y-4">
            {promotions.map((promo, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-gray-900 border border-gray-800 p-4 rounded-lg group hover:border-blue-900 hover:bg-black transition-all duration-300 relative overflow-hidden"
              >
                {/* Subtle blue glow on hover */}
                <div className="absolute inset-0 bg-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                
                <div className="flex items-center gap-4">
                  <div className="bg-black rounded-lg p-2 relative">
                    <promo.icon className="w-6 h-6 text-blue-400 group-hover:scale-110 transition-transform duration-300" />
                    <div className="absolute inset-0 rounded-lg border border-blue-900/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>
                  
                  <div>
                    <p className="text-white font-bold text-sm flex flex-wrap items-baseline gap-1">
                      {promo.title} 
                      {promo.subtitle && (
                        <span className="text-xs text-gray-400">{promo.subtitle}</span>
                      )}
                    </p>
                    <p className="text-blue-400 font-bold text-sm">{promo.highlight}</p>
                  </div>
                </div>
              </motion.div>
            ))}
            
            {/* CTA Button */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex justify-center lg:justify-end mt-6"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-blue-600 text-white font-bold py-2 px-5 rounded-lg shadow-lg shadow-blue-900/30 hover:bg-blue-700 transition-colors duration-300 text-sm"
              >
                JOIN NOW
              </motion.button>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}