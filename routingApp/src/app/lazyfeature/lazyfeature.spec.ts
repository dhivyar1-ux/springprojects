import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Lazyfeature } from './lazyfeature';

describe('Lazyfeature', () => {
  let component: Lazyfeature;
  let fixture: ComponentFixture<Lazyfeature>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Lazyfeature]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Lazyfeature);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
