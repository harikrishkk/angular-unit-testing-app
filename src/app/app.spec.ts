import { ComponentFixture, TestBed } from '@angular/core/testing';
import { App } from './app';
import { By } from '@angular/platform-browser';
import { NavbarComponent } from './components/navbar/navbar.component';
import { HeroComponent } from './components/hero/hero.component';
import { provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';
import { HttpClientInMemoryWebApiModule } from 'angular-in-memory-web-api';
import { MockDataService } from './mocks/mock-data.service';

describe('App', () => {
  let component: App;
  let fixture: ComponentFixture<App>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [App],
    });
    fixture = TestBed.createComponent(App);
    component = fixture.componentInstance;
  });

  it('component to be defined', () => {
    expect(component).toBeDefined();
  });

  it('should find Navbar component in the template', () => {
    fixture.detectChanges();
    const debugEl = fixture.debugElement;
    const header = debugEl.query(By.css('app-navbar'));
    expect(header).toBeTruthy();
  });

  it('should find Navbar component in the template', () => {
    fixture.detectChanges();
    const headerDebugEl = fixture.debugElement.query(By.directive(NavbarComponent));
    expect(headerDebugEl).toBeTruthy();
  });

  it('should find Hero component in the template', () => {
    fixture.detectChanges();
    const headerDebugEl = fixture.debugElement.query(By.directive(HeroComponent));
    expect(headerDebugEl).toBeTruthy();
  });
});
