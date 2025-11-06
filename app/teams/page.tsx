'use client';

import { useState } from 'react';
import { Navbar } from '@/components/navbar';
import { Sidebar } from '@/components/sidebar';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import { TeamsTable } from '@/components/teams-table';
import { TeamModal } from '@/components/team-modal';

export interface Team {
  id: string;
  name: string;
  logo?: string;
  coach: string;
  captain: string;
  players: string[];
  homeCity: string;
  points: number;
  matches: number;
  wins: number;
  losses: number;
}

const mockTeams: Team[] = [
  {
    id: '1',
    name: 'Comilla Victorians',
    coach: 'Mohammad Salahuddin',
    captain: 'Imrul Kayes',
    players: ['player1', 'player2', 'player3'],
    homeCity: 'Comilla',
    points: 18,
    matches: 12,
    wins: 9,
    losses: 3,
  },
  {
    id: '2',
    name: 'Dhaka Dynamites',
    coach: 'Khaled Mahmud',
    captain: 'Shakib Al Hasan',
    players: ['player4', 'player5', 'player6'],
    homeCity: 'Dhaka',
    points: 16,
    matches: 12,
    wins: 8,
    losses: 4,
  },
  {
    id: '3',
    name: 'Rangpur Riders',
    coach: 'Tom Moody',
    captain: 'Mashrafe Mortaza',
    players: ['player7', 'player8', 'player9'],
    homeCity: 'Rangpur',
    points: 14,
    matches: 12,
    wins: 7,
    losses: 5,
  },
];

export default function TeamsPage() {
  const [teams, setTeams] = useState<Team[]>(mockTeams);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTeam, setEditingTeam] = useState<Team | null>(null);

  const handleCreate = () => {
    setEditingTeam(null);
    setIsModalOpen(true);
  };

  const handleEdit = (team: Team) => {
    setEditingTeam(team);
    setIsModalOpen(true);
  };

  const handleDelete = (id: string) => {
    setTeams(teams.filter((t) => t.id !== id));
  };

  const handleSave = (team: Team) => {
    if (editingTeam) {
      setTeams(teams.map((t) => (t.id === team.id ? team : t)));
    } else {
      setTeams([...teams, { ...team, id: Date.now().toString() }]);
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
              <h1 className="text-3xl font-bold text-foreground">Teams</h1>
              <p className="mt-1 text-muted-foreground">
                Manage cricket teams and their rosters
              </p>
            </div>
            <Button onClick={handleCreate} className="gap-2">
              <Plus className="h-4 w-4" />
              Create Team
            </Button>
          </div>

          <TeamsTable
            teams={teams}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        </main>
      </div>

      <TeamModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSave}
        team={editingTeam}
      />
    </div>
  );
}
