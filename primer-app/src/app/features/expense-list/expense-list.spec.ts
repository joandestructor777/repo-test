import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ExpenseList } from './expense-list';

describe('ExpenseList', () => {
  let component: ExpenseList;
  let fixture: ComponentFixture<ExpenseList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ExpenseList],
    }).compileComponents();

    fixture = TestBed.createComponent(ExpenseList);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  test('sendType deberia ser un string vacío', ()=>{
    expect(component.sendType).toBe('');
  })

  test('La ventana modal debe ser vacía inicialmente', ()=>{
    expect(component.openedAddExpense).toBeFalsy();
  })

  test('editingId debe ser null inicialmente', ()=>{
    expect(component.editingId).toBeNull();
  })

});
