import { Routes } from '@angular/router';
import { Layout } from './features/layout/layout/layout';
import { Login } from './features/login/login';
import { ExpenseList } from './features/expense-list/expense-list';
import { authGuard } from './core/guards/auth-guard';
import { canDeactivateGuard } from './core/guards/can-deactivate-guard';

export const routes: Routes = [
    {
        path: 'login',
        loadComponent: ()=> import('./features/login/login').then(c => c.Login)
    },
    {
        path: '',
        redirectTo: '/login',
        pathMatch: 'full'
    },
    {
        path: '',
        component: Layout,
        children: [
            // { 
            //     path: 'dashboard', 
            //     component: Dashboard
            // },
            { path: 'expenses',  
              loadComponent: ()=> import('./features/expense-list/expense-list').then(c => c.ExpenseList),
              canActivate: [authGuard],
              children: [
                {
                    path:'newExpense',
                    loadComponent: ()=> import('./features/add-expense/add-expense').then(c => c.AddExpense),
                    canActivate: [authGuard],
                    canDeactivate: [canDeactivateGuard]
                }
              ]
            }
            // { 
            //     path: 'ingresos', 
            //     component: Ingresos 
            // }

        ]
    }
];