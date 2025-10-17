import { fakeAsync, TestBed, tick } from '@angular/core/testing';
import { PlacesService } from './places.service';
import { HttpClient, provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';

describe('Places Service', () => {
  let service: PlacesService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(PlacesService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  // it('should fetch value statically', () => {
  //   const allPlaces = service.getStaticPlaces();
  //   expect(allPlaces.length).toBe(3);
  // });

  // it('should fetch value observable', (done: DoneFn) => {
  //   service.getPlaces().subscribe((res) => {
  //     expect(res.length).toBe(3);
  //     done();
  //   });
  // });

  // it('should fetch value observable delay', fakeAsync(() => {
  //   service.getPlaces().subscribe((res) => {
  //     tick();
  //     expect(res.length).toBe(3);
  //   });
  // }));

  it('should call /api/places', () => {
    service.getPlaces().subscribe();

    const req = httpMock.expectOne('/api/places');
    expect(req.request.method).toBe('GET');
    req.flush([{ id: 1 }, { id: 2 }, { id: 3 }]); // mock response
  });
});
