import { useAppMutation } from '@/hooks/useAppMutation';
import {
  VenueDeletePayload,
  VenueDeleteResponse,
} from '../interface/venue.interface';

const useDeleteVenue = () => {
  const { mutate: updateVenue, isPending } = useAppMutation<
    VenueDeleteResponse,
    Error,
    VenueDeletePayload
  >({
    method: 'delete',
    url: '/venues',
  });

  return {
    updateVenue,
    isPending,
  };
};

export default useDeleteVenue;
