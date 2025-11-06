'use client';

import { useState } from 'react';
import { Navbar } from '@/components/navbar';
import { Sidebar } from '@/components/sidebar';
import { LiveMatchCard } from '@/components/live-match-card';
import { ScoreboardModal } from '@/components/scoreboard-modal';

export interface LiveMatch {
  id: string;
  teamA: string;
  teamB: string;
  scoreA: string;
  scoreB: string;
  overs: string;
  target?: number;
  currentBatsmen: { name: string; runs: number; balls: number }[];
  currentBowler: { name: string; overs: number; runs: number; wickets: number };
  runRate: number;
  requiredRunRate?: number;
  venue: string;
  status: string;
}

const mockLiveMatches: LiveMatch[] = [
  {
    id: '1',
    teamA: 'Comilla Victorians',
    teamB: 'Dhaka Dynamites',
    scoreA: '165/7',
    scoreB: '132/4',
    overs: '15.2',
    target: 166,
    currentBatsmen: [
      { name: 'Shakib Al Hasan', runs: 45, balls: 32 },
      { name: 'Mahmudullah', runs: 28, balls: 21 },
    ],
    currentBowler: {
      name: 'Mustafizur Rahman',
      overs: 3.2,
      runs: 28,
      wickets: 2,
    },
    runRate: 8.61,
    requiredRunRate: 7.23,
    venue: 'Shere Bangla National Stadium',
    status: '2nd Innings',
  },
  {
    id: '2',
    teamA: 'Rangpur Riders',
    teamB: 'Chittagong Vikings',
    scoreA: '178/5',
    scoreB: '0/0',
    overs: '20.0',
    currentBatsmen: [],
    currentBowler: { name: '', overs: 0, runs: 0, wickets: 0 },
    runRate: 8.9,
    venue: 'Zahur Ahmed Chowdhury Stadium',
    status: 'Innings Break',
  },
];

export default function LiveScorePage() {
  const [liveMatches] = useState<LiveMatch[]>(mockLiveMatches);
  const [selectedMatch, setSelectedMatch] = useState<LiveMatch | null>(null);
  const [isScoreboardOpen, setIsScoreboardOpen] = useState(false);

  const handleOpenScoreboard = (match: LiveMatch) => {
    setSelectedMatch(match);
    setIsScoreboardOpen(true);
  };

  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <div className="flex-1 pl-64">
        <Navbar />
        <main className="p-6">
          <div className="mb-8">
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 animate-pulse rounded-full bg-primary" />
              <h1 className="text-3xl font-bold text-foreground">Live Score</h1>
            </div>
            <p className="mt-1 text-muted-foreground">
              Real-time updates for ongoing matches
            </p>
          </div>

          {liveMatches.length === 0 ? (
            <div className="flex min-h-[400px] items-center justify-center rounded-xl border border-border bg-card">
              <div className="text-center">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-muted">
                  <span className="text-2xl">🏏</span>
                </div>
                <h3 className="text-lg font-semibold text-foreground">
                  No Live Matches
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  Check back later for live match updates
                </p>
              </div>
            </div>
          ) : (
            <div className="grid gap-6 lg:grid-cols-2">
              {liveMatches.map((match) => (
                <LiveMatchCard
                  key={match.id}
                  match={match}
                  onOpenScoreboard={handleOpenScoreboard}
                />
              ))}
            </div>
          )}
        </main>
      </div>

      {selectedMatch && (
        <ScoreboardModal
          isOpen={isScoreboardOpen}
          onClose={() => setIsScoreboardOpen(false)}
          match={selectedMatch}
        />
      )}
    </div>
  );
}
