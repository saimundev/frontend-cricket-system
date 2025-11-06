'use client';

import { useState } from 'react';
import { Navbar } from '@/components/navbar';
import { Sidebar } from '@/components/sidebar';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import { TournamentCard } from '@/components/tournament-card';
import { TournamentModal } from '@/components/tournament-modal';

interface Tournament {
  id: string;
  name: string;
  season: string;
  startDate: string;
  endDate: string;
  teams: number;
  format: string;
  status: 'upcoming' | 'ongoing' | 'completed';
  logo?: string;
  prizeMoney?: string;
}

const mockTournaments: Tournament[] = [
  {
    id: '1',
    name: 'Bangladesh Premier League',
    season: '2025',
    startDate: '2025-01-15',
    endDate: '2025-02-28',
    teams: 8,
    format: 'T20',
    status: 'ongoing',
    prizeMoney: '$2,000,000',
  },
  {
    id: '2',
    name: 'Dhaka Premier League',
    season: '2025',
    startDate: '2025-03-01',
    endDate: '2025-04-15',
    teams: 12,
    format: 'ODI',
    status: 'upcoming',
    prizeMoney: '$1,500,000',
  },
  {
    id: '3',
    name: 'National Cricket Championship',
    season: '2024',
    startDate: '2024-11-01',
    endDate: '2024-12-20',
    teams: 6,
    format: 'T20',
    status: 'completed',
    prizeMoney: '$1,000,000',
  },
];

export default function TournamentsPage() {
  const [tournaments, setTournaments] = useState<Tournament[]>(mockTournaments);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTournament, setEditingTournament] = useState<Tournament | null>(
    null,
  );

  const handleCreate = () => {
    setEditingTournament(null);
    setIsModalOpen(true);
  };

  const handleEdit = (tournament: Tournament) => {
    setEditingTournament(tournament);
    setIsModalOpen(true);
  };

  const handleDelete = (id: string) => {
    setTournaments(tournaments.filter((t) => t.id !== id));
  };

  const handleSave = (tournament: Tournament) => {
    if (editingTournament) {
      setTournaments(
        tournaments.map((t) => (t.id === tournament.id ? tournament : t)),
      );
    } else {
      setTournaments([
        ...tournaments,
        { ...tournament, id: Date.now().toString() },
      ]);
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
              <h1 className="text-3xl font-bold text-foreground">
                Tournaments
              </h1>
              <p className="mt-1 text-muted-foreground">
                Manage cricket tournaments and competitions
              </p>
            </div>
            <Button onClick={handleCreate} className="gap-2">
              <Plus className="h-4 w-4" />
              Create Tournament
            </Button>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {tournaments.map((tournament) => (
              <TournamentCard
                key={tournament.id}
                tournament={tournament}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            ))}
          </div>
        </main>
      </div>

      <TournamentModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSave}
        tournament={editingTournament}
      />
    </div>
  );
}
