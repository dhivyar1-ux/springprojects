import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TemplateExample } from './template-example';

describe('TemplateExample', () => {
  let component: TemplateExample;
  let fixture: ComponentFixture<TemplateExample>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TemplateExample]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TemplateExample);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
