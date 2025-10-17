import { InMemoryDbService } from 'angular-in-memory-web-api';
import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class MockDataService implements InMemoryDbService {
  createDb() {
    const places = [
      { id: 1, name: 'Cottage in Ottawa', rent: 199, isAvailable: true, bookingDay: 1 },
      { id: 2, name: 'Townhouse in Gatineau', rent: 249, isAvailable: false, bookingDay: 4 },
      { id: 3, name: 'Cabin in Tiverton', rent: 299, isAvailable: true, bookingDay: 7 },
    ];
    return { places };
  }
}
