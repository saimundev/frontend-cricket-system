import Venue from '@/components/venue/Venue';
import { createModalStore } from './createModalStore';

export const useVenueModal = createModalStore<Venue>();
