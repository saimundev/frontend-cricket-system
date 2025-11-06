'use client';

import { useState } from 'react';
import { Navbar } from '@/components/navbar';
import { Sidebar } from '@/components/sidebar';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import { VenueCard } from '@/components/venue/venue-card';
import CustomModal from '../common/modal/CustomModal';
import { VenueForm } from './VenueForm';
import useModal from '@/store/useModal';

interface Venue {
  id: string;
  name: string;
  city: string;
  country: string;
  capacity: number;
  pitchType: string;
  homeTeam?: string;
  matchesHosted: number;
  established: string;
  image?: string;
}

const mockVenues: Venue[] = [
  {
    id: '1',
    name: 'Sher-e-Bangla National Stadium',
    city: 'Dhaka',
    country: 'Bangladesh',
    capacity: 54000,
    pitchType: 'Grass',
    homeTeam: 'Dhaka Dynamites',
    matchesHosted: 156,
    established: '2007',
  },
  {
    id: '2',
    name: 'Sylhet International Cricket Stadium',
    city: 'Sylhet',
    country: 'Bangladesh',
    capacity: 16000,
    pitchType: 'Grass',
    homeTeam: 'Sylhet Sixers',
    matchesHosted: 89,
    established: '2012',
  },
  {
    id: '3',
    name: 'Zahur Ahmed Chowdhury Stadium',
    city: 'Chattogram',
    country: 'Bangladesh',
    capacity: 22000,
    pitchType: 'Grass',
    homeTeam: 'Chattogram Challengers',
    matchesHosted: 112,
    established: '1999',
  },
  {
    id: '4',
    name: 'Rajshahi International Cricket Stadium',
    city: 'Rajshahi',
    country: 'Bangladesh',
    capacity: 15000,
    pitchType: 'Grass',
    homeTeam: 'Rajshahi Royals',
    matchesHosted: 67,
    established: '2010',
  },
];

export const Venue = () => {
  const { isOpen, openModal, closeModal } = useModal();
  const [venues, setVenues] = useState<Venue[]>(mockVenues);
  const [editingVenue, setEditingVenue] = useState<Venue | null>(null);

  const handleEdit = (venue: Venue) => {
    setEditingVenue(venue);
  };

  const handleDelete = (id: string) => {
    setVenues(venues.filter((v) => v.id !== id));
  };

  return (
    <>
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Venues</h1>
          <p className="mt-1 text-muted-foreground">
            Manage cricket stadiums and grounds
          </p>
        </div>
        <Button onClick={openModal} className="gap-2">
          <Plus className="h-4 w-4" />
          Add Venue
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {venues.map((venue) => (
          <VenueCard
            key={venue.id}
            venue={venue}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        ))}
      </div>
      <CustomModal isOpen={isOpen} onClose={closeModal}>
        <VenueForm onClose={closeModal} />
      </CustomModal>
    </>
  );
};

export default Venue;
