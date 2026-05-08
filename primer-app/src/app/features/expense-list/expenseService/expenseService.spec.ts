import { TestBed } from '@angular/core/testing';

import { ExpenseService } from './expenseService';

describe('Expenses', () => {
  let service: ExpenseService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ExpenseService);
  });

  afterEach(()=>{
  })

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
