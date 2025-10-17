import { Injectable } from '@angular/core';
import { transformWeek } from '../utils/transform.model';
import { delay, Observable, of } from 'rxjs';
export interface Place {
  id: number;
  name: string;
  rent: number;
  isAvailable: boolean;
  bookingDay: number | string;
}

const PLACES: Place[] = [
  { id: 1, name: 'Cottage in Ottawa', rent: 199, isAvailable: true, bookingDay: 1 },
  { id: 2, name: 'Townhouse in Gatineau', rent: 249, isAvailable: false, bookingDay: 4 },
  { id: 3, name: 'Cabin in Tiverton', rent: 299, isAvailable: true, bookingDay: 7 },
];

@Injectable({
  providedIn: 'root',
})
export class PlacesService {
  private places: Place[] = [...PLACES].map((p) => {
    return {
      ...p,
      bookingDay: transformWeek(+p.bookingDay) || '',
    };
  });

  getStaticPlaces() {
    return this.places;
  }

  getPlaces(): Observable<Place[]> {
    return of([...this.places]);
  }

  getPlacesWithDelay(): Observable<Place[]> {
    return of([...this.places]).pipe(delay(4000));
  }

  getBookingDate(day: number): string | undefined {
    return transformWeek(day);
  }
}
