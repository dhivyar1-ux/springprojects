import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Ngifsimple } from './ngifsimple';

describe('Ngifsimple', () => {
  let component: Ngifsimple;
  let fixture: ComponentFixture<Ngifsimple>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Ngifsimple]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Ngifsimple);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
