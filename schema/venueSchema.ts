import { PItCH_TYPES } from '@/constant/selectConstant';
import { z } from 'zod';
export const venueSchema = z.object({
  name: z
    .string({ message: 'Venue name is required' })
    .min(3, { message: 'Venue name should be at least 3 characters long' }),
  city: z
    .string({ message: 'City is required' })
    .min(2, { message: 'City name should be at least 2 characters long' }),
  country: z
    .string({ message: 'Country is required' })
    .min(2, { message: 'Country name should be at least 2 characters long' }),
  pitchType: z.enum(PItCH_TYPES, {
    message: 'Pitch type is required',
  }),
  establishedYear: z
    .string({ required_error: 'Date is required' })
    .refine((val) => !isNaN(Date.parse(val)), {
      message: 'Invalid date',
    }),
  homeTeam: z
    .string({ message: 'Home team is required' })
    .min(3, { message: 'Home team name should be at least 3 characters long' }),
  matchHosted: z.coerce.number({ message: 'Match hosted is requried' }).min(0),
  capacity: z.coerce.number({ message: 'Capacity is required' }).min(10000),
  imageUrl: z.string({ message: 'Image URL is required' }).url(),
});

export type VenueInputField = z.infer<typeof venueSchema>;
