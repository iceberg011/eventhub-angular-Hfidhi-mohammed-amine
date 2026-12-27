import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { EventDetails } from './event-details';

describe('EventDetails', () => {
  let fixture: ComponentFixture<EventDetails>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EventDetails],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(EventDetails);
  });

  it('should display the event matching the id', async () => {
    fixture.componentRef.setInput('id', '1');
    await fixture.whenStable();
    expect(fixture.nativeElement.textContent).toContain('Atelier TypeScript');
  });

  it('should display a message when the id does not exist', async () => {
    fixture.componentRef.setInput('id', '999');
    await fixture.whenStable();
    expect(fixture.nativeElement.textContent).toContain('Événement introuvable');
  });
});
