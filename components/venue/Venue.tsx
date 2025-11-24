'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import { VenueCard } from '@/components/venue/venue-card';
import CustomModal from '../common/modal/CustomModal';
import { VenueForm } from './VenueForm';
import { useVenueModal } from '@/store/modals/venueModal';
import DeleteModal from '../common/modal/DeleteModal';
import createModalDeleteStore from '@/store/modals/createModalDeleteStore';

export interface Venue {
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
  const { closeModal, isOpen, data, mode, openAdd, openEdit } = useVenueModal();
  const { isDeleteOpen, onDelete, onClose } = createModalDeleteStore();
  const [venues, setVenues] = useState<Venue[]>(mockVenues);
  const [editingVenue, setEditingVenue] = useState<Venue | null>(null);

  const handleEdit = (venue: Venue) => {
    setEditingVenue(venue);
    openEdit(venue);
  };

  const handleDelete = (id: string) => {
    onDelete(id);
  };

  const onConfirm = () => {};

  console.log('data', data);

  return (
    <>
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Venues</h1>
          <p className="mt-1 text-muted-foreground">
            Manage cricket stadiums and grounds
          </p>
        </div>
        <Button onClick={openAdd} className="gap-2">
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

      {/* add and edit modal */}
      <CustomModal isOpen={isOpen} onClose={closeModal}>
        <VenueForm onClose={closeModal} mood={mode} defaultValue={data} />
      </CustomModal>

      {/* delete modal */}
      <DeleteModal
        loading={false}
        open={isDeleteOpen}
        onClose={onClose}
        onConfirm={onConfirm}
      />
    </>
  );
};

export default Venue;
