import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Templateex } from './templateex';

describe('Templateex', () => {
  let component: Templateex;
  let fixture: ComponentFixture<Templateex>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Templateex]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Templateex);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
