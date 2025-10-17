import { PlacesService } from './places.service';

describe('Places Service', () => {
  let placesService: PlacesService;

  beforeEach(() => {
    placesService = new PlacesService();
  });

  it('should have 3 places to begin with', () => {
    const allPlaces = placesService.getPlaces();
    expect(allPlaces.length).toBe(3);
  });

  it('should return the right booking date', () => {
    const bookingDate = placesService.getBookingDate(3);
    expect(bookingDate).toBe('Wednesday');
  });
});
