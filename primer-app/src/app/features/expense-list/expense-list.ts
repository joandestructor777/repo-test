import { Component, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { ExpenseService, Expense } from './expenseService/expenseService';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs';

@Component({
  selector: 'app-expense-list',
  imports: [CommonModule, ReactiveFormsModule, MatIconModule, RouterOutlet],
  templateUrl: './expense-list.html',
  styleUrl: './expense-list.css',
})
export class ExpenseList implements OnInit {
  formValues : any = {};
  categoryColorOptions : any;
  sendType : string = '';
  openedAddExpense : boolean = false; 
  editingId: number | null = null;
  formMessage : string = '';
  expenses = signal<Expense[]>([]);
  formAddExpense = new FormGroup({
    description: new FormControl('', Validators.required ),
    amount: new FormControl('', Validators.required),
    date: new FormControl('', Validators.required),
    category: new FormControl('', Validators.required)
  });

  constructor(private expenseService: ExpenseService, private router: Router){
      this.categoryColorOptions = this.expenseService.categoryColorOptions;

      this.router.events.pipe(
        filter(event => event instanceof NavigationEnd)
      ).subscribe(()=>{
        if(this.router.url === '/expenses'){
          this.loadExpenses();
        }
      })
  }

  ngOnInit(){
    this.loadExpenses();
  }

  loadExpenses(){
     this.expenseService.getExpenses().subscribe({
      next: (res) => this.expenses.set(res) ,
      error:(err)=> console.error(err.error?.message)
    });
  }

  addExpenseModal(){
    this.sendType = 'Agregar';
    this.formMessage = 'Ingresa los datos del nuevo gasto';
    this.formAddExpense.reset();
    this.router.navigate(['/expenses/newExpense']);
    this.openedAddExpense = !this.openedAddExpense;
  }

  changeExpenseList(buttonValue: string){

    this.formValues = {
      description: this.formAddExpense.get('description')?.value!,
      amount: Number(this.formAddExpense.get('amount')?.value!),
      date: this.formAddExpense.get('date')?.value!,
      category: this.formAddExpense.get('category')?.value!
    };

    switch(buttonValue){

      case 'Agregar':
        if(this.formAddExpense.invalid){
          this.formAddExpense.markAllAsTouched();
          return;
        }
        this.expenseService.addExpense(this.formValues).subscribe({
          next:(res)=> {
            this.expenses.update(list => [...list, res.createdExpense])
            this.openedAddExpense = !this.openedAddExpense;
          },
          error:(err)=> console.error(err.error.message)
        });
        break;

      case 'Actualizar':
        if (this.editingId !== null) {
          const data = {
            description: this.formAddExpense.get('description')?.value!,
            amount: Number(this.formAddExpense.get('amount')?.value!),
            date: this.formAddExpense.get('date')?.value!,
            category: this.formAddExpense.get('category')?.value!
          };
          this.expenseService.updateExpense(this.editingId, data)
            .subscribe({
              next: (res) => {
                this.expenses.update(list =>
                  list.map(e => e.id === res.id ? res : e));

                this.openedAddExpense = false;
                this.editingId = null;
              },
              error: (err) => console.error(err.error.message)
            });
        }
  break;
    }
  }

  deleteExpense(idExpense: number){
    console.log(idExpense);
    this.expenseService.deleteExpense(idExpense).subscribe({
      next:(res)=>{
        console.log(res)
        this.expenses.update(list => list.filter(e => e.id !== idExpense))
      },
      error: (err) => console.error('hola',err.error.message)
    });
  }

  updateExpenseModal(idExpense: number) {
    const expense = this.expenses().find(e => e.id === idExpense);
    if (!expense) return;
    this.editingId = idExpense;
    this.formAddExpense.patchValue({
      description: expense.description,
      amount: String(expense.amount),
      date: expense.date,
      category: expense.category
    });

    this.sendType = 'Actualizar';
    this.formMessage = 'Actualiza el gasto';
    this.openedAddExpense = true;
  }



}