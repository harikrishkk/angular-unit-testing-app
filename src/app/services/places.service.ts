import { inject, Injectable } from '@angular/core';
import { transformWeek } from '../utils/transform.model';
import { BehaviorSubject, delay, finalize, map, Observable, of, tap } from 'rxjs';
import { HttpClient } from '@angular/common/http';
export interface Place {
  id: number;
  name: string;
  rent: number;
  isAvailable: boolean;
  bookingDay: number | string;
}

@Injectable({
  providedIn: 'root',
})
export class PlacesService {
  http = inject(HttpClient);
  isLoading$ = new BehaviorSubject(false);
  isLoaded$ = new BehaviorSubject(false);

  getPlaces(): Observable<Place[]> {
    this.isLoading$.next(true);
    return this.http.get<Place[]>('/api/places').pipe(
      tap(() => {
        this.isLoaded$.next(true);
      }),
      map((places) => {
        return places.map((p) => ({
          ...p,
          bookingDay: transformWeek(+p.bookingDay) || '',
        }));
      }),
      finalize(() => {
        this.isLoading$.next(false);
      })
    );
  }

  getBookingDate(day: number): string | undefined {
    return transformWeek(day);
  }
}
