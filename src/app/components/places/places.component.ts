import { Component, OnInit } from '@angular/core';
import { Place, PlacesService } from '../../services/places.service';
import { transformWeek } from '../../utils/transform.model';
import { map, Observable } from 'rxjs';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-places',
  templateUrl: './places.component.html',
  imports: [AsyncPipe],
  styleUrls: ['./places.component.css'],
})
export class PlacesComponent implements OnInit {
  // places!: Place[];
  place$!: Observable<Place[]>;
  isLoading$!: Observable<boolean>;
  constructor(private placesService: PlacesService) {}

  ngOnInit() {
    // this.places = this.placesService.getStaticPlaces().map((item) => ({
    //   ...item,
    //   bookingDay: transformWeek(+item.bookingDay) || '',
    // }));
    // this.placesService.getPlaces().subscribe((places) => {
    //   this.places = places;
    // });
    this.place$ = this.placesService.getPlaces();
    this.isLoading$ = this.placesService.isLoading$;
  }
}
