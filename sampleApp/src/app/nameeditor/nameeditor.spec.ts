import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Nameeditor } from './nameeditor';

describe('Nameeditor', () => {
  let component: Nameeditor;
  let fixture: ComponentFixture<Nameeditor>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Nameeditor]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Nameeditor);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
