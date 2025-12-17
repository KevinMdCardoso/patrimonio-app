import { TestBed } from '@angular/core/testing';

import { Patrimonio, PatrimonioService } from './patrimonio';

describe('Patrimonio', () => {
  let service: PatrimonioService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PatrimonioService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
