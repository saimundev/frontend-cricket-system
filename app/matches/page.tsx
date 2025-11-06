'use client';

import { useState } from 'react';
import { Navbar } from '@/components/navbar';
import { Sidebar } from '@/components/sidebar';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import { MatchesTable } from '@/components/matches-table';
import { MatchModal } from '@/components/match-modal';

export interface Match {
  id: string;
  tournament: string;
  teamA: string;
  teamB: string;
  venue: string;
  date: string;
  time: string;
  umpire: string;
  oversLimit: number;
  status: 'upcoming' | 'live' | 'completed';
  scoreA?: string;
  scoreB?: string;
  result?: string;
}

const mockMatches: Match[] = [
  {
    id: '1',
    tournament: 'Bangladesh Premier League 2025',
    teamA: 'Comilla Victorians',
    teamB: 'Dhaka Dynamites',
    venue: 'Shere Bangla National Stadium',
    date: '2025-01-20',
    time: '19:00',
    umpire: 'Sharfuddoula',
    oversLimit: 20,
    status: 'completed',
    scoreA: '165/7',
    scoreB: '168/5',
    result: 'Dhaka Dynamites won by 5 wickets',
  },
  {
    id: '2',
    tournament: 'Bangladesh Premier League 2025',
    teamA: 'Rangpur Riders',
    teamB: 'Chittagong Vikings',
    venue: 'Zahur Ahmed Chowdhury Stadium',
    date: '2025-01-21',
    time: '15:00',
    umpire: 'Tanvir Ahmed',
    oversLimit: 20,
    status: 'live',
    scoreA: '132/4',
    scoreB: '0/0',
  },
  {
    id: '3',
    tournament: 'Bangladesh Premier League 2025',
    teamA: 'Sylhet Sixers',
    teamB: 'Khulna Titans',
    venue: 'Sylhet International Cricket Stadium',
    date: '2025-01-22',
    time: '19:00',
    umpire: 'Gazi Sohel',
    oversLimit: 20,
    status: 'upcoming',
  },
];

export default function MatchesPage() {
  const [matches, setMatches] = useState<Match[]>(mockMatches);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingMatch, setEditingMatch] = useState<Match | null>(null);

  const handleCreate = () => {
    setEditingMatch(null);
    setIsModalOpen(true);
  };

  const handleEdit = (match: Match) => {
    setEditingMatch(match);
    setIsModalOpen(true);
  };

  const handleDelete = (id: string) => {
    setMatches(matches.filter((m) => m.id !== id));
  };

  const handleSave = (match: Match) => {
    if (editingMatch) {
      setMatches(matches.map((m) => (m.id === match.id ? match : m)));
    } else {
      setMatches([...matches, { ...match, id: Date.now().toString() }]);
    }
    setIsModalOpen(false);
  };

  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <div className="flex-1 pl-64">
        <Navbar />
        <main className="p-6">
          <div className="mb-8 flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-foreground">Matches</h1>
              <p className="mt-1 text-muted-foreground">
                Schedule and manage cricket matches
              </p>
            </div>
            <Button onClick={handleCreate} className="gap-2">
              <Plus className="h-4 w-4" />
              Create Match
            </Button>
          </div>

          <MatchesTable
            matches={matches}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        </main>
      </div>

      <MatchModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSave}
        match={editingMatch}
      />
    </div>
  );
}
