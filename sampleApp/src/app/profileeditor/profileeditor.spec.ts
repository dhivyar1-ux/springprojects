import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Profileeditor } from './profileeditor';

describe('Profileeditor', () => {
  let component: Profileeditor;
  let fixture: ComponentFixture<Profileeditor>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Profileeditor]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Profileeditor);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
