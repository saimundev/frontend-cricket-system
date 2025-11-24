import { useAppQuery } from '@/hooks/useAppQuery';
import { VenueResponse } from '../interface/venue.interface';

const useGetAllVenue = () => {
  const { data, isLoading } = useAppQuery<VenueResponse[], Error>({
    url: '/venues',
    queryKey: ['venues'],
  });

  return {
    venues: data || [],
    isLoading,
  };
};
export default useGetAllVenue;
