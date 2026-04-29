import { Component, signal } from '@angular/core';
import { FormGroup, FormControl, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ExpenseService } from '../expense-list/expenseService/expenseService';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-add-expense',
  imports:[CommonModule,ReactiveFormsModule],
  templateUrl: './add-expense.html',
  styleUrl: './add-expense.css'
})
export class AddExpense {

  sendType: string = 'Agregar';
  formMessage: string = 'Ingresa los datos del nuevo gasto';
  editingId: number | null = null;
  formSubmitted: boolean = false;

  formAddExpense = new FormGroup({
    description: new FormControl('', Validators.required),
    amount: new FormControl('', Validators.required),
    date: new FormControl('', Validators.required),
    category: new FormControl('', Validators.required)
  });

  constructor(
    private expenseService: ExpenseService,
    private router: Router
  ) {}

  changeExpenseList(buttonValue: string){

    const formValues = {
      description: this.formAddExpense.get('description')?.value!,
      amount: Number(this.formAddExpense.get('amount')?.value!),
      date: this.formAddExpense.get('date')?.value!,
      category: this.formAddExpense.get('category')?.value!
    };

    if (this.formAddExpense.invalid) {
      this.formAddExpense.markAllAsTouched();
      return;
    }

    this.expenseService.addExpense(formValues).subscribe({
      next: () => {
        this.formSubmitted = true;
        this.router.navigate(['/expenses'])
      },
      error: (err) => console.error(err.error.message)
    });
  }

  goBack(){
    this.router.navigate(['/expenses']);
  }
}