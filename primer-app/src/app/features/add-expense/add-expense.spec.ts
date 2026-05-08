import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddExpense } from './add-expense';

describe('AddExpense', () => {
  let component: AddExpense;
  let fixture: ComponentFixture<AddExpense>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddExpense],
    }).compileComponents();

    fixture = TestBed.createComponent(AddExpense);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  test('sendType should have Agregar', ()=>{
    expect(component.sendType).toContain('Agregar');
  })

  test('formulario deberia comenzar siendo inválido', () => {
    expect(component.formAddExpense.invalid).toBeTruthy();
  })

  test('El formulario debe ser valido al llenarse por completo', ()=>{

    component.formAddExpense.setValue({
      description: 'Gasto de prueba',
      amount: '10000',
      date: '2024-06-01',
      category: 'Comida'
    })
    
    expect(component.formAddExpense.valid).toBeTruthy();
  })
});
