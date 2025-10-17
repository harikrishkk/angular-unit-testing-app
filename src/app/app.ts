import { Component } from '@angular/core';
import { NavbarComponent } from './components/navbar/navbar.component';
import { HeroComponent } from './components/hero/hero.component';
import { PlacesComponent } from './components/places/places.component';

@Component({
  selector: 'app-root',
  imports: [NavbarComponent, HeroComponent, PlacesComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  showComponent = true;
}
