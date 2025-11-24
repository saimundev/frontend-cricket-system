import { useAppMutation } from '@/hooks/useAppMutation';
import { VenuePayload, VenueResponse } from '../interface/venue.interface';

const useCreateVanue = () => {
  const { mutate: createVenue, isPending } = useAppMutation<
    VenueResponse,
    Error,
    VenuePayload
  >({
    method: 'post',
    url: '/venue',
  });

  return {
    createVenue,
    isPending,
  };
};

export default useCreateVanue;
