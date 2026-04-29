import { TestBed } from '@angular/core/testing';

import { Expenses } from './expenseService';

describe('Expenses', () => {
  let service: Expenses;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Expenses);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
