import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { DebugElement } from '@angular/core';

import { PlacesComponent } from './places.component';
import { HttpClientInMemoryWebApiModule } from 'angular-in-memory-web-api';
import { MockDataService } from '../../mocks/mock-data.service';
import { provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';

describe('PlacesComponent', () => {
  let component: PlacesComponent;
  let fixture: ComponentFixture<PlacesComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      imports: [
        PlacesComponent,
        HttpClientInMemoryWebApiModule.forRoot(MockDataService, {
          delay: 500,
          passThruUnknownUrl: true,
        }),
      ],
      providers: [provideHttpClient(withInterceptorsFromDi())],
    }).compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PlacesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  // it('shoudl have 3 instances to begin with', () => {
  //   const debugEl = fixture.debugElement;
  //   const places = debugEl.queryAll(By.css('.card'));
  //   expect(places.length).toBe(3);
  // });
});
