"use client"

import { useState } from "react"
import { Navbar } from "@/components/navbar"
import { Sidebar } from "@/components/sidebar"
import { Card } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

interface TeamStanding {
  position: number
  teamName: string
  matches: number
  wins: number
  losses: number
  noResults: number
  points: number
  nrr: number
  runsFor: number
  runsAgainst: number
}

interface Tournament {
  id: string
  name: string
  standings: TeamStanding[]
}

const mockTournaments: Tournament[] = [
  {
    id: "1",
    name: "BPL 2024",
    standings: [
      {
        position: 1,
        teamName: "Comilla Victorians",
        matches: 12,
        wins: 9,
        losses: 3,
        noResults: 0,
        points: 18,
        nrr: 0.845,
        runsFor: 1245,
        runsAgainst: 1089,
      },
      {
        position: 2,
        teamName: "Dhaka Dynamites",
        matches: 12,
        wins: 8,
        losses: 4,
        noResults: 0,
        points: 16,
        nrr: 0.623,
        runsFor: 1198,
        runsAgainst: 1045,
      },
      {
        position: 3,
        teamName: "Rangpur Riders",
        matches: 12,
        wins: 7,
        losses: 5,
        noResults: 0,
        points: 14,
        nrr: 0.412,
        runsFor: 1156,
        runsAgainst: 1089,
      },
      {
        position: 4,
        teamName: "Sylhet Sixers",
        matches: 12,
        wins: 6,
        losses: 6,
        noResults: 0,
        points: 12,
        nrr: -0.156,
        runsFor: 1089,
        runsAgainst: 1145,
      },
      {
        position: 5,
        teamName: "Khulna Titans",
        matches: 12,
        wins: 5,
        losses: 7,
        noResults: 0,
        points: 10,
        nrr: -0.423,
        runsFor: 1045,
        runsAgainst: 1156,
      },
      {
        position: 6,
        teamName: "Chattogram Challengers",
        matches: 12,
        wins: 3,
        losses: 9,
        noResults: 0,
        points: 6,
        nrr: -1.234,
        runsFor: 956,
        runsAgainst: 1267,
      },
    ],
  },
  {
    id: "2",
    name: "PSL 2024",
    standings: [
      {
        position: 1,
        teamName: "Islamabad United",
        matches: 10,
        wins: 8,
        losses: 2,
        noResults: 0,
        points: 16,
        nrr: 0.756,
        runsFor: 1123,
        runsAgainst: 945,
      },
      {
        position: 2,
        teamName: "Lahore Qalandars",
        matches: 10,
        wins: 7,
        losses: 3,
        noResults: 0,
        points: 14,
        nrr: 0.534,
        runsFor: 1089,
        runsAgainst: 978,
      },
      {
        position: 3,
        teamName: "Karachi Kings",
        matches: 10,
        wins: 6,
        losses: 4,
        noResults: 0,
        points: 12,
        nrr: 0.312,
        runsFor: 1045,
        runsAgainst: 1012,
      },
    ],
  },
]

export default function PointsTablePage() {
  const [selectedTournament, setSelectedTournament] = useState("1")

  const tournament = mockTournaments.find((t) => t.id === selectedTournament)

  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <div className="flex-1 pl-64">
        <Navbar />
        <main className="p-6">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-foreground">Points Table</h1>
            <p className="mt-1 text-muted-foreground">Tournament standings and team rankings</p>
          </div>

          {/* Tournament Selector */}
          <div className="mb-6 flex items-center gap-4">
            <label className="text-sm font-medium text-foreground">Select Tournament:</label>
            <Select value={selectedTournament} onValueChange={setSelectedTournament}>
              <SelectTrigger className="w-64">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {mockTournaments.map((tournament) => (
                  <SelectItem key={tournament.id} value={tournament.id}>
                    {tournament.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Points Table */}
          <Card className="overflow-hidden border-card-border bg-card">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-card-border bg-card-accent/50">
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Pos</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Team</th>
                    <th className="px-6 py-4 text-center text-sm font-semibold text-foreground">M</th>
                    <th className="px-6 py-4 text-center text-sm font-semibold text-foreground">W</th>
                    <th className="px-6 py-4 text-center text-sm font-semibold text-foreground">L</th>
                    <th className="px-6 py-4 text-center text-sm font-semibold text-foreground">NR</th>
                    <th className="px-6 py-4 text-center text-sm font-semibold text-foreground">Pts</th>
                    <th className="px-6 py-4 text-center text-sm font-semibold text-foreground">NRR</th>
                    <th className="px-6 py-4 text-center text-sm font-semibold text-foreground">RF</th>
                    <th className="px-6 py-4 text-center text-sm font-semibold text-foreground">RA</th>
                  </tr>
                </thead>
                <tbody>
                  {tournament?.standings.map((standing, index) => (
                    <tr
                      key={standing.teamName}
                      className={cn(
                        "border-b border-card-border transition-colors hover:bg-card-accent/30",
                        index === 0 && "bg-primary/5",
                        index < 2 && "border-l-4 border-l-primary",
                      )}
                    >
                      <td className="px-6 py-4">
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/20 text-sm font-bold text-primary">
                          {standing.position}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="font-medium text-foreground">{standing.teamName}</div>
                      </td>
                      <td className="px-6 py-4 text-center text-sm text-muted-foreground">{standing.matches}</td>
                      <td className="px-6 py-4 text-center text-sm font-medium text-green-500">{standing.wins}</td>
                      <td className="px-6 py-4 text-center text-sm font-medium text-red-500">{standing.losses}</td>
                      <td className="px-6 py-4 text-center text-sm text-muted-foreground">{standing.noResults}</td>
                      <td className="px-6 py-4 text-center text-sm font-bold text-primary">{standing.points}</td>
                      <td
                        className={cn(
                          "px-6 py-4 text-center text-sm font-medium",
                          standing.nrr >= 0 ? "text-green-500" : "text-red-500",
                        )}
                      >
                        {standing.nrr > 0 ? "+" : ""}
                        {standing.nrr.toFixed(3)}
                      </td>
                      <td className="px-6 py-4 text-center text-sm text-muted-foreground">{standing.runsFor}</td>
                      <td className="px-6 py-4 text-center text-sm text-muted-foreground">{standing.runsAgainst}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Legend */}
            <div className="border-t border-card-border bg-card-accent/30 px-6 py-4">
              <div className="grid grid-cols-2 gap-4 text-xs text-muted-foreground md:grid-cols-5">
                <div>
                  <span className="font-medium">M</span> - Matches
                </div>
                <div>
                  <span className="font-medium">W</span> - Wins
                </div>
                <div>
                  <span className="font-medium">L</span> - Losses
                </div>
                <div>
                  <span className="font-medium">NR</span> - No Results
                </div>
                <div>
                  <span className="font-medium">Pts</span> - Points
                </div>
                <div>
                  <span className="font-medium">NRR</span> - Net Run Rate
                </div>
                <div>
                  <span className="font-medium">RF</span> - Runs For
                </div>
                <div>
                  <span className="font-medium">RA</span> - Runs Against
                </div>
              </div>
            </div>
          </Card>
        </main>
      </div>
    </div>
  )
}

function cn(...classes: (string | boolean | undefined)[]) {
  return classes.filter(Boolean).join(" ")
}
