import { Injectable } from '@angular/core';
import { transformWeek } from '../utils/transform.model';
interface Place {
  id: number;
  name: string;
  rent: number;
  isAvailable: boolean;
  bookingDay: number;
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
  private places = [...PLACES];

  getPlaces(): Place[] {
    return [...this.places];
  }

  getBookingDate(day: number): string | undefined {
    console.log('Day is', transformWeek(day));
    return transformWeek(day);
  }
}
