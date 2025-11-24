'use client';

import type React from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import LoadingButton from '../common/button/LoadingButton';
import Venue from './Venue';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { VenueInputField, venueSchema } from '@/schema/venueSchema';
import GenericInputField from '../common/generic-form/GenericInputField';
import GenericSelectField from '../common/generic-form/GenericSelectField';
import { PitchType, pitchTypes } from '@/constant/selectConstant';
import GenericCalender from '../common/generic-form/GenericCalender';
import useCreateVanue from './hooks/useCreateVanue';

interface VenueModalProps {
  onClose: () => void;
  mood: 'add' | 'edit';
  defaultValue: Venue | null;
}

export function VenueForm({ onClose, mood, defaultValue }: VenueModalProps) {
  const { createVenue, isPending } = useCreateVanue();
  const {
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<VenueInputField>({
    resolver: zodResolver(venueSchema),
    defaultValues: {},
  });
  const onSubmit = (data: VenueInputField) => {
    if (mood === 'add') {
      createVenue(data);
    } else {
    }
  };

  console.log('errors', errors);

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div className="col-span-2">
          <GenericInputField<VenueInputField>
            control={control}
            name="name"
            label="Venue Name"
            placeholder="e.g., Sher-e-Bangla National Cricket Stadium"
            required={true}
          />
        </div>

        <div>
          <GenericInputField<VenueInputField>
            control={control}
            name="city"
            label="City"
            placeholder="e.g., Dhaka"
            required={true}
          />
        </div>

        <div>
          <GenericInputField<VenueInputField>
            control={control}
            name="country"
            label="Country"
            placeholder="e.g., Bangladesh"
            required={true}
          />
        </div>

        <div>
          <GenericInputField<VenueInputField>
            control={control}
            name="capacity"
            label="Capacity"
            type="number"
            placeholder="e.g., 54000"
            required={true}
          />
        </div>

        <div>
          <GenericInputField<VenueInputField>
            control={control}
            name="matchHosted"
            label="Match Hosted"
            type="number"
            placeholder="e.g., 156"
            required={true}
          />
        </div>

        <div>
          <GenericSelectField<VenueInputField, PitchType>
            control={control}
            name="pitchType"
            label="Pitch Type"
            placeholder="Select Pitch Type"
            items={pitchTypes}
            required={true}
          />
        </div>

        <div>
          <GenericCalender<VenueInputField>
            control={control}
            name="establishedYear"
            label="Established Year"
          />
        </div>

        <div className="col-span-2">
          <GenericInputField<VenueInputField>
            control={control}
            name="homeTeam"
            label="Home Team"
            placeholder="e.g., Dhaka Dynamites"
            required={true}
          />
        </div>

        <div className="col-span-2">
          <GenericInputField<VenueInputField>
            control={control}
            name="imageUrl"
            label="Image URL"
            placeholder="e.g., https://example.com/venue-image.jpg"
            required={true}
          />
        </div>
      </div>

      <div className="flex justify-end mt-6">
        <Button type="button" variant="outline" onClick={onClose}>
          Cancel
        </Button>
        <LoadingButton type="submit" loading={false}>
          Create Venue
        </LoadingButton>
      </div>
    </form>
  );
}
