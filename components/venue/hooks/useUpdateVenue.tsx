import { useAppMutation } from '@/hooks/useAppMutation';
import {
  UpdateVenuePayload,
  VenuePayload,
  VenueResponse,
} from '../interface/venue.interface';

const useUpdateVenue = () => {
  const { mutate: updateVenue, isPending } = useAppMutation<
    VenueResponse,
    Error,
    UpdateVenuePayload
  >({
    method: 'put',
    url: '/venues',
  });

  return {
    updateVenue,
    isPending,
  };
};

export default useUpdateVenue;
