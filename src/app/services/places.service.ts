import { Injectable } from '@angular/core';

const PLACES = [
  { id: 1, name: 'Cottage in Ottawa', rent: '199', isAvailable: true, bookingDay: 1 },
  { id: 2, name: 'Townhouse in Gatineau', rent: '249', isAvailable: false, bookingDay: 4 },
  { id: 3, name: 'Cabin in Tiverton', rent: '299', isAvailable: true, bookingDay: 7 },
];

@Injectable({
  providedIn: 'root',
})
export class PlacesService {
  private places = [...PLACES];

  getPlaces() {
    return [...this.places];
  }
}
