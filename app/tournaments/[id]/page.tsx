"use client"

import { useParams } from "next/navigation"
import { FullScreenTournamentDetails } from "@/components/Tournament-details"

// This data should ideally come from an API or database
const TOURNAMENTS = [
  {
    id: "rivals-junior-tournament",
    title: "Rivals Junior Tournament",
    image: "/Photos/marvelrivals.jpeg",
    status: "open" as const,
    date: "Starts Feb 15, 2024",
    organizers: [
      {
        name: "GameTourney",
        logo: "/Photos/aceicon.png",
      },
    ],
    description: "Join the exciting Rivals Junior Tournament and showcase your skills in Marvel Rivals!",
    gameDescription:
      "Marvel Rivals is an action-packed multiplayer game featuring iconic Marvel heroes and villains. Players engage in intense 6v6 team battles, utilizing unique character abilities and team synergies to outmaneuver their opponents.",
    prizes: ["1st Place: $5,000", "2nd Place: $2,500", "3rd Place: $1,000"],
    eligibility: [
      "Players must be under 18 years old",
      "Valid Marvel Rivals account required",
      "Participants must have a stable internet connection",
      "Players must agree to follow all tournament rules and regulations",
    ],
    entryLink: "https://example.com/rivals-junior-entry",
    maxParticipants: 128,
  },
  // ... (add other tournaments here)
]

export default function TournamentDetailsPage() {
  const params = useParams()
  const tournamentId = params.id as string

  const tournament = TOURNAMENTS.find((t) => t.id === tournamentId)

  if (!tournament) {
    return <div>Tournament not found</div>
  }

  return (
    <FullScreenTournamentDetails
      id={tournament.id}
      title={tournament.title}
      description={tournament.description}
      image={tournament.image}
      prizes={tournament.prizes}
      eligibility={tournament.eligibility}
      startDate={tournament.date}
      entryLink={tournament.entryLink}
      gameDescription={tournament.gameDescription}
      maxParticipants={tournament.maxParticipants}
    />
  )
}

