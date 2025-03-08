"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import Image from "next/image"
import { Twitter, Youtube, Instagram, Star, ChevronLeft, ChevronRight, Linkedin, Mail } from "lucide-react"
import { Spade, Heart, Diamond, Club} from "lucide-react"

const socialStats = [
  {
    platform: "Twitter",
    icon: Twitter,
    followers: "1.07M",
    link: "#",
    description: "Join our Twitter community for live updates, match highlights, and team announcements.",
    engagement: "50K+ weekly impressions",
  },
  {
    platform: "Youtube",
    icon: Youtube,
    followers: "936.0K",
    link: "#",
    description: "Subscribe to our channel for exclusive content, behind-the-scenes footage, and tournament VODs.",
    engagement: "2M+ monthly views",
  },
  {
    platform: "Instagram",
    icon: Instagram,
    followers: "645.0K",
    link: "#",
    description: "Follow us on Instagram for daily content, team photos, and event coverage.",
    engagement: "100K+ reach per post",
  },

]

const SocialCarousel = () => {
  const [activeIndex, setActiveIndex] = useState(0)
  const [direction, setDirection] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)

  useEffect(() => {
    let interval: NodeJS.Timeout

    if (isAutoPlaying) {
      interval = setInterval(() => {
        setDirection(1)
        setActiveIndex((prev) => (prev + 1) % socialStats.length)
      }, 5000)
    }

    return () => clearInterval(interval)
  }, [isAutoPlaying])

  const handleNext = (e: React.MouseEvent) => {
    e.preventDefault()
    setDirection(1)
    setActiveIndex((prev) => (prev + 1) % socialStats.length)
    setIsAutoPlaying(false)
  }

  const handlePrev = (e: React.MouseEvent) => {
    e.preventDefault()
    setDirection(-1)
    setActiveIndex((prev) => (prev - 1 + socialStats.length) % socialStats.length)
    setIsAutoPlaying(false)
  }

  const handleCardClick = (e: React.MouseEvent, index: number) => {
    e.preventDefault()
    setDirection(index > activeIndex ? 1 : -1)
    setActiveIndex(index)
    setIsAutoPlaying(false)
  }

  const handleCardHover = () => {
    setIsAutoPlaying(false)
  }

  const handleCardLeave = () => {
    setIsAutoPlaying(true)
  }

  return (
    <div className="relative overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="relative flex justify-center items-center min-h-[350px]">
          {/* Navigation Buttons */}
          <motion.button
            className="absolute left-4 z-10 bg-blue-600/20 hover:bg-blue-600/40 text-white p-3 rounded-full backdrop-blur-sm"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={handlePrev}
          >
            <ChevronLeft className="w-6 h-6" />
          </motion.button>

          <motion.button
            className="absolute right-4 z-10 bg-blue-600/20 hover:bg-blue-600/40 text-white p-3 rounded-full backdrop-blur-sm"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={handleNext}
          >
            <ChevronRight className="w-6 h-6" />
          </motion.button>

          {/* Cards */}
          <div className="flex justify-center items-center w-full">
            {socialStats.map((stat, index) => {
              const position = (index - activeIndex + socialStats.length) % socialStats.length
              const isActive = index === activeIndex

              return (
                <motion.div
                  key={stat.platform}
                  className={`absolute w-full max-w-2xl ${isActive ? "z-20" : "z-10"}`}
                  style={{
                    filter: isActive ? "none" : "brightness(0.5)",
                  }}
                  initial={false}
                  animate={{
                    scale: isActive ? 1 : 0.8,
                    x: position === 0 ? 0 : position === 1 || position === -3 ? "100%" : "-100%",
                    opacity: position === 0 ? 1 : position === 1 || position === socialStats.length - 1 ? 0.5 : 0.3,
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 300,
                    damping: 30,
                  }}
                  onHoverStart={handleCardHover}
                  onHoverEnd={handleCardLeave}
                  whileHover={isActive ? { scale: 1.05 } : {}}
                >
                  <div className="block cursor-pointer" onClick={(e) => handleCardClick(e, index)}>
                    <div className="bg-gradient-to-br from-blue-900/90 to-black/90 p-6 rounded-2xl backdrop-blur-sm border border-blue-500/20 shadow-xl hover:shadow-blue-500/10 transition-all duration-300">
                      <div className="flex items-center justify-between mb-4">
                        <stat.icon className="w-8 h-8 text-blue-400" />
                        <span className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-blue-600">
                          {stat.followers}
                        </span>
                      </div>
                      <h3 className="text-xl font-bold text-white mb-2">{stat.platform}</h3>
                      <p className="text-white mb-4">{stat.description}</p>
                      <div className="text-blue-400 text-sm">{stat.engagement}</div>

                      {isActive && (
                        <motion.div
                          className="mt-4 text-sm text-blue-300"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: 0.2 }}
                        >
                          Click to visit →
                        </motion.div>
                      )}
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>

        {/* Indicators */}
        <div className="flex justify-center space-x-2 mt-8">
          {socialStats.map((_, index) => (
            <motion.button
              key={index}
              className={`w-2 h-2 rounded-full ${index === activeIndex ? "bg-blue-500" : "bg-blue-500/30"}`}
              whileHover={{ scale: 1.2 }}
              onClick={(e) => handleCardClick(e, index)}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

const managementTeam = [
  {
    name: "Stephan Cory",
    role: "Chief Executive Officer",
    image: "/Photos/People/person1.jpg",
    description:
      "Alex leads our organization with a vision for innovation and excellence in esports. With over 10 years of experience in competitive gaming, he drives our strategic direction and growth.",
    social: {
      twitter: "https://twitter.com/alexchen",
      linkedin: "https://linkedin.com/in/alexchen",
      email: "alex@aceteam.com",
    },
  },
  {
    name: "Sarah Johnson",
    role: "Head of Esports",
    image: "/Photos/People/person2.jpg",
    description:
      "Sarah oversees our competitive teams and tournament strategies. Her expertise in team management and event organization has led to multiple championship victories.",
    social: {
      twitter: "https://twitter.com/sarahjohnson",
      linkedin: "https://linkedin.com/in/sarahjohnson",
      email: "sarah@aceteam.com",
    },
  },
  {
    name: "Jason Atem",
    role: "Technical Director",
    image: "/Photos/People/person5.jpg",
    description:
      "Michael ensures our technology infrastructure supports our teams and content creation. His innovative approach keeps us at the forefront of esports technology.",
    social: {
      twitter: "https://twitter.com/michaelpark",
      linkedin: "https://linkedin.com/in/michaelpark",
      email: "michael@aceteam.com",
    },
  },
  {
    name: "Labgrown James",
    role: "Community Director",
    image: "/Photos/People/person4.jpg",
    description:
      "Chris builds and nurtures our passionate fan community. His dedication to fan engagement has created one of the most active communities in esports.",
    social: {
      twitter: "https://twitter.com/chriswilson",
      linkedin: "https://linkedin.com/in/chriswilson",
      email: "chris@aceteam.com",
    },
  },
]
const TeamMemberCard = ({ member }: { member: (typeof managementTeam)[0] }) => {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <div className="flex justify-center w-full">
      <motion.div
        className="relative h-[350px] w-full max-w-xl perspective-1000"
        onHoverStart={() => setIsHovered(true)}
        onHoverEnd={() => setIsHovered(false)}
        whileHover={{ scale: 1.05 }}
        transition={{ duration: 0.3 }}
      >
        <motion.div
          className="relative w-full h-full"
          initial={false}
          animate={{ rotateY: isHovered ? 180 : 0 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
          style={{ transformStyle: "preserve-3d" }}
        >
          {/* Front of card */}
          <div className="absolute w-full h-full backface-hidden">
            <div className="relative h-full overflow-hidden rounded-lg bg-gradient-to-br from-blue-900/90 to-black/90">
              <Image
                src={member.image || "/placeholder.svg"}
                alt={member.name}
                layout="fill"
                objectFit="cover"
                className="transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3 className="text-xl font-bold text-white mb-2">{member.name}</h3>
                <p className="text-blue-400">{member.role}</p>
              </div>
            </div>
          </div>

          {/* Back of card */}
          <div className="absolute w-full h-full backface-hidden rotate-y-180 bg-gradient-to-br from-blue-900/90 to-black/90 rounded-lg p-6 shadow-lg transition-all duration-300 hover:shadow-[0_0_20px_rgba(59,130,246,0.8)]">
            <div className="relative h-full flex flex-col justify-between">
              {/* Spades icons */}
              <Spade className="w-6 h-6 text-white absolute top-[-10px] left-[-10px]" />
              <Spade className="w-6 h-6 text-white absolute bottom-[-10px] right-[-10px]" />
              
              <div className="flex-grow flex flex-col justify-center">
                <h3 className="text-2xl font-bold text-white mb-2 text-center">{member.name}</h3>
                <p className="text-blue-400 text-center mb-4">{member.role}</p>
                <p className="text-white text-center text-sm">{member.description}</p>
              </div>

              <div className="flex justify-center items-center mt-4 pt-3 border-t border-blue-500/20">
                <div className="flex space-x-4">
                  <a
                    href={member.social.twitter}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-400 hover:text-blue-300 transition-colors"
                  >
                    <Twitter className="w-5 h-5" />
                  </a>
                  <a
                    href={member.social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-400 hover:text-blue-300 transition-colors"
                  >
                    <Linkedin className="w-5 h-5" />
                  </a>
                  <a
                    href={`mailto:${member.social.email}`}
                    className="text-blue-400 hover:text-blue-300 transition-colors"
                  >
                    <Mail className="w-5 h-5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  )
}
export default function AboutPage() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
      },
    },
  }

  return (
    <section className="w-full py-16 relative overflow-hidden">
        {/* Card suits background: spades, diamonds, hearts, and clubs */}
      <div className="absolute inset-0 bg-blue-900 bg-opacity-80 grid grid-cols-10 gap-3 p-10 opacity-50 -z-10" style={{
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

    <div className="min-h-screen bg-black text-white z-10">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden z-10 pb-16">
        
      <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900/20 to-black/50" />
          <Image
            src="/Photos/tournament1.jpg"
            alt="Hero Background"
            layout="fill"
            objectFit="cover"
            className="opacity-20"
          />
        </div>

        <div className="container mx-auto px-3 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <motion.span
              className="text-blue-500 text-xl mb-4 block"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              <Image
                src="/Photos/aceicon.png"
                alt="GameTourney Logo"
                width={300}
                height={300}
                className="mx-auto"
                priority
              />
            </motion.span>
            <motion.h1
              className="text-6xl md:text-8xl font-bold mb-8 bg-clip-text text-transparent text-white"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              THE HOME OF THE
              <br />
              CHAMPIONS
            </motion.h1>
            <motion.p
              className="text-xl md:text-2xl mb-12 max-w-3xl mx-auto text-gray-300"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              PREMIER ESPORTS ORGANIZATION
            </motion.p>
            <motion.button
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-full font-bold text-lg transition-colors duration-300 mb-8"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              VIEW OUR TOURNAMENTS
            </motion.button>
          </motion.div>
        </div>
      </section>
      {/* Social Stats Carousel Section */}
      <section className="pt-24 pb-16 bg-gradient-to-b from-black to-blue-900/20">
        <div className="container mx-auto px-4">
          <motion.h2
            className="text-6xl font-bold text-center text-white mb-12"
            initial={{ opacity: 0.5, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Our Community
          </motion.h2>
          <SocialCarousel />
        </div>
      </section>

      {/* About Content */}
      <section className="py-4 bg-gradient-to-b from-blue-900/20 to-black">
        <div className="container mx-auto px-4">
          <motion.div
            className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.div variants={itemVariants}>
              <h2 className="text-3xl md:text-4xl font-bold mb-6 bg-clip-text text-transparent text-white">
                Our Mission
              </h2>
              <p className="text-white text-lg leading-relaxed mb-6">
                The ACE TEAM is dedicated to building championship caliber esports teams competing in the most
                successful new video games. We are one of the fastest growing esports organizations in North America, as
                we connect passionate fans with fun and engaging original content.
              </p>
              <p className="text-white text-lg leading-relaxed">
                It is our goal to build competitive teams across esports while connecting as many passionate fans as
                possible into our network. We want to give them access to our players and content and develop a strong,
                connected community around esports.
              </p>
            </motion.div>
            <motion.div variants={itemVariants} className="relative h-[400px]">
              <Image
                src="/Photos/marvelrivals.jpeg"
                alt="About ACE TEAM"
                layout="fill"
                objectFit="cover"
                className="rounded-lg"
              />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Management Team Section */}
      <section className=" bg-black">
        <div className="container px-10 mx-auto">
          <motion.h2
            className="text-4xl font-bold text-center mb-12 bg-clip-text text-transparent text-white"
            variants={itemVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            MANAGEMENT TEAM
          </motion.h2>
          <motion.h2
            className="text-2xl text-center mb-16 bg-clip-text text-transparent text-white"
            variants={itemVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            Hover to see details
          </motion.h2>
          <motion.div
  className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 justify-center"
  variants={containerVariants}
  initial="hidden"
  whileInView="visible"
  viewport={{ once: true }}
>
  {managementTeam.map((member) => (
    <motion.div key={member.name} variants={itemVariants} className="max-w-lg mx-auto w-full">
      <TeamMemberCard member={member} />
    </motion.div>
  ))}
</motion.div>

        </div>
      </section>
    </div>
    </section>
  )
}
