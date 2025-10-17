import { fakeAsync, tick } from '@angular/core/testing';
import { PlacesService } from './places.service';

describe('Places Service', () => {
  let placesService: PlacesService;

  beforeEach(() => {
    placesService = new PlacesService();
  });

  it('should fetch value statically', () => {
    const allPlaces = placesService.getStaticPlaces();
    expect(allPlaces.length).toBe(3);
  });

  it('should fetch value from observable', (done: DoneFn) => {
    placesService.getPlaces().subscribe((val) => {
      expect(val.length).toBe(3);
      done();
    });
  });

  it('should fetch value from  observable with delay', fakeAsync(() => {
    placesService.getPlaces().subscribe((val) => {
      tick();
      expect(val.length).toBe(3);
    });
  }));

  it('should return the right booking date', () => {
    const bookingDate = placesService.getBookingDate(3);
    expect(bookingDate).toBe('Wednesday');
  });
});
