
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';

import { Incidents } from './incidents';

describe('Incidents', () => {
  let component: Incidents;
  let fixture: ComponentFixture<Incidents>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Incidents],
      providers: [
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(Incidents);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
