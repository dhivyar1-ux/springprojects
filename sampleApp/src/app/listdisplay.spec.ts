import { TestBed } from '@angular/core/testing';

import { Listdisplay } from './listdisplay';

describe('Listdisplay', () => {
  let service: Listdisplay;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Listdisplay);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
