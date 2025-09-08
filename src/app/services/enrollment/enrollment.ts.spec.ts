import { TestBed } from '@angular/core/testing';

import { EnrollmentTs } from './enrollment.ts';

describe('EnrollmentTs', () => {
  let service: EnrollmentTs;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(EnrollmentTs);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
