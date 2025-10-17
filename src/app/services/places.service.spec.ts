import { fakeAsync, TestBed, tick } from '@angular/core/testing';
import { PlacesService } from './places.service';

describe('Places Service', () => {
  let service: PlacesService;

  beforeEach(() => {
    service = TestBed.inject(PlacesService);
  });

  it('should fetch value statically', () => {
    const allPlaces = service.getStaticPlaces();
    expect(allPlaces.length).toBe(3);
  });

  it('should fetch value observable', (done: DoneFn) => {
    service.getPlaces().subscribe((res) => {
      expect(res.length).toBe(3);
      done();
    });
  });

  it('should fetch value observable delay', fakeAsync(() => {
    service.getPlaces().subscribe((res) => {
      tick();
      expect(res.length).toBe(3);
    });
  }));
});
