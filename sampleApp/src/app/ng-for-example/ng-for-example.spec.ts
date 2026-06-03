import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NgForExample } from './ng-for-example';

describe('NgForExample', () => {
  let component: NgForExample;
  let fixture: ComponentFixture<NgForExample>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NgForExample]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NgForExample);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
