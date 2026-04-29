import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';


export type Expense = {
  id:number
  description: string,
  amount: number,
  date: string,
  category: string
}

export type CreateExpense = Omit<Expense, 'id'>;

@Injectable({
  providedIn: 'root',
})
export class ExpenseService {

  categoryColorOptions: any = {
    comida: '#806000',
    transporte: '#2e0057',
    diversion: '#003d00',
    hogar: '#5a005a',
    facturas: '#00005a',
    otros: '#333333'
  }
  private httpUrl: string = "http://localhost:5162/api/Expense";

  constructor(private http : HttpClient){}

  getExpenses(){
    return this.http.get<Expense[]>(this.httpUrl);
  }

  addExpense(expense : CreateExpense){
    return this.http.post<any>(this.httpUrl, expense);
  };

  updateExpense(id: number, data: Omit<Expense, 'id'>){
    return this.http.put<Expense>(`${this.httpUrl}/${id}`, data);
  }

  deleteExpense(id: number){
    return this.http.delete<Expense>(`${this.httpUrl}/${id}`);
  }
}