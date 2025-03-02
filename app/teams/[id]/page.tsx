"use client"
import { Spade, Heart, Diamond, Club } from "lucide-react"
import { TeamMembersPage } from "@/components/teammembers"
import { use } from "react"

const teamMembers = {
  marvelrivals: [
    {
      name: "LeBron James",
      role: "Team Captain",
      image: "/Photos/People/lebron.jpg",
      bio: "Professional CS player with over 5 years of experience. Known for clutch plays and strategic calling.",
      suit: Spade,
      socials: {
        twitter: "https://twitter.com",
        twitch: "https://twitch.tv",
        youtube: "https://youtube.com",
      },
      stats: {
        wins: 342,
        kdr: 1.45,
        headshotPercentage: 68,
      },
    },
    {
      name: "Michael Jordan",
      role: "AWPer",
      image: "/Photos/People/jordan.jpg",
      bio: "Precision shooter with lightning-fast reflexes. Has the highest headshot percentage in the league.",
      suit: Heart,
      socials: {
        twitter: "https://twitter.com",
        twitch: "https://twitch.tv",
        youtube: "https://youtube.com",
      },
      stats: {
        wins: 315,
        kdr: 1.62,
        headshotPercentage: 72,
      },
    },
    {
      name: "Kobe Bryant",
      role: "Rifler",
      image: "/Photos/People/kobe.jpg",
      bio: "Known for keeping cool under pressure and winning impossible rounds. Strategic mastermind.",
      suit: Diamond,
      socials: {
        twitter: "https://twitter.com",
        twitch: "https://twitch.tv",
        youtube: "https://youtube.com",
      },
      stats: {
        wins: 298,
        kdr: 1.38,
        headshotPercentage: 65,
      },
    },
  ],
  "marvelrivalsacademy": [
    {
      name: "Stephen Curry",
      role: "Mid Laner",
      image: "/Photos/People/curry.jpg",
      bio: "Mechanical prodigy with a deep champion pool. Known for innovative builds and playstyles.",
      suit: Heart,
      socials: {
        twitter: "https://twitter.com",
        twitch: "https://twitch.tv",
        youtube: "https://youtube.com",
      },
      stats: {
        wins: 287,
        kdr: 3.8,
        headshotPercentage: 100,
      },
    },
  ],
  valorant: [
    {
      name: "Magic Johnson",
      role: "Duelist",
      image: "/Photos/People/magic.jpg",
      bio: "Entry fragger with incredible aim and reflexes. Always first into site and secures crucial kills.",
      suit: Diamond,
      socials: {
        twitter: "https://twitter.com",
        twitch: "https://twitch.tv",
        youtube: "https://youtube.com",
      },
      stats: {
        wins: 380,
        kdr: 1.8,
        headshotPercentage: 55,
      },
    },
    {
      name: "Dillon Brooks",
      role: "Controller",
      image: "/Photos/People/brooks.jpg",
      bio: "Strategic genius who controls the battlefield with perfect utility usage and callouts.",
      suit: Club,
      socials: {
        twitter: "https://twitter.com",
        twitch: "https://twitch.tv",
        youtube: "https://youtube.com",
      },
      stats: {
        wins: 350,
        kdr: 0.9,
        headshotPercentage: 20,
      },
    },
    {
      name: "Kevin Durant",
      role: "Sentinel",
      image: "/Photos/People/durant.jpg",
      bio: "Defensive specialist who locks down sites with precise setups and game sense.",
      suit: Spade,
      socials: {
        twitter: "https://twitter.com",
        twitch: "https://twitch.tv",
        youtube: "https://youtube.com",
      },
      stats: {
        wins: 360,
        kdr: 1.2,
        headshotPercentage: 40,
      },
    },
  ],
  "valorantacademy": [
    {
      name: "Anthony Edwards",
      role: "Entry",
      image: "/Photos/People/edwards.jpg",
      bio: "Aggressive player who specializes in site execution and creating openings for the team.",
      suit: Heart,
      socials: {
        twitter: "https://twitter.com",
        twitch: "https://twitch.tv",
        youtube: "https://youtube.com",
      },
      stats: {
        wins: 330,
        kdr: 1.5,
        headshotPercentage: 60,
      },
    },
    {
      name: "Cade Cunningham",
      role: "Support",
      image: "/Photos/People/cade.jpeg",
      bio: "Information gatherer who provides crucial intel for the team's strategic decisions.",
      suit: Diamond,
      socials: {
        twitter: "https://twitter.com",
        twitch: "https://twitch.tv",
        youtube: "https://youtube.com",
      },
      stats: {
        wins: 340,
        kdr: 0.8,
        headshotPercentage: 15,
      },
    },
    {
      name: "Jason Tatum",
      role: "Flex",
      image: "/Photos/People/tatum.jpg",
      bio: "Versatile player who can adapt to any role needed by the team. Tactical mastermind.",
      suit: Club,
      socials: {
        twitter: "https://twitter.com",
        twitch: "https://twitch.tv",
        youtube: "https://youtube.com",
      },
      stats: {
        wins: 320,
        kdr: 1.1,
        headshotPercentage: 35,
      },
    },
  ],
}

export default function TeamPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = use(params)
    const members = teamMembers[id as keyof typeof teamMembers] || []
    return <TeamMembersPage teamId={id} members={members} />
  }
  