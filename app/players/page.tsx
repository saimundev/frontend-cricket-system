'use client';

import { useState } from 'react';
import { Navbar } from '@/components/navbar';
import { Sidebar } from '@/components/sidebar';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import { PlayersTable } from '@/components/players-table';
import { PlayerModal } from '@/components/player-modal';

export interface Player {
  id: string;
  name: string;
  photo?: string;
  age: number;
  country: string;
  role: 'Batsman' | 'Bowler' | 'All-rounder' | 'Wicket-keeper';
  battingStyle: 'Right-hand' | 'Left-hand';
  bowlingStyle:
    | 'Right-arm Fast'
    | 'Left-arm Fast'
    | 'Right-arm Spin'
    | 'Left-arm Spin'
    | 'None';
  team: string;
  matches: number;
  runs: number;
  wickets: number;
  average: number;
  strikeRate: number;
}

const mockPlayers: Player[] = [
  {
    id: '1',
    name: 'Shakib Al Hasan',
    age: 36,
    country: 'Bangladesh',
    role: 'All-rounder',
    battingStyle: 'Left-hand',
    bowlingStyle: 'Left-arm Spin',
    team: 'Dhaka Dynamites',
    matches: 95,
    runs: 2156,
    wickets: 108,
    average: 24.5,
    strikeRate: 128.3,
  },
  {
    id: '2',
    name: 'Tamim Iqbal',
    age: 35,
    country: 'Bangladesh',
    role: 'Batsman',
    battingStyle: 'Left-hand',
    bowlingStyle: 'None',
    team: 'Comilla Victorians',
    matches: 78,
    runs: 2345,
    wickets: 0,
    average: 32.8,
    strikeRate: 132.5,
  },
  {
    id: '3',
    name: 'Mustafizur Rahman',
    age: 28,
    country: 'Bangladesh',
    role: 'Bowler',
    battingStyle: 'Right-hand',
    bowlingStyle: 'Left-arm Fast',
    team: 'Rangpur Riders',
    matches: 62,
    runs: 145,
    wickets: 85,
    average: 18.2,
    strikeRate: 95.4,
  },
];

export default function PlayersPage() {
  const [players, setPlayers] = useState<Player[]>(mockPlayers);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingPlayer, setEditingPlayer] = useState<Player | null>(null);

  const handleCreate = () => {
    setEditingPlayer(null);
    setIsModalOpen(true);
  };

  const handleEdit = (player: Player) => {
    setEditingPlayer(player);
    setIsModalOpen(true);
  };

  const handleDelete = (id: string) => {
    setPlayers(players.filter((p) => p.id !== id));
  };

  const handleSave = (player: Player) => {
    if (editingPlayer) {
      setPlayers(players.map((p) => (p.id === player.id ? player : p)));
    } else {
      setPlayers([...players, { ...player, id: Date.now().toString() }]);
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
              <h1 className="text-3xl font-bold text-foreground">Players</h1>
              <p className="mt-1 text-muted-foreground">
                Manage player profiles and statistics
              </p>
            </div>
            <Button onClick={handleCreate} className="gap-2">
              <Plus className="h-4 w-4" />
              Add Player
            </Button>
          </div>

          <PlayersTable
            players={players}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        </main>
      </div>

      <PlayerModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSave}
        player={editingPlayer}
      />
    </div>
  );
}
