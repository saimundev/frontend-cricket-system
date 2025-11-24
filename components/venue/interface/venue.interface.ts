import { VenueInputField } from '@/schema/venueSchema';

export interface VenueResponse extends VenueInputField {
    id: string;
}
export interface VenuePayload extends VenueInputField {}
export interface UpdateVenuePayload extends VenueInputField {
  id: string;
}

export interface VenueDeleteResponse {
  id: string;
}

export interface VenueDeletePayload {
  id: string;
}