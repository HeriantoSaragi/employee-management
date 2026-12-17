import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
    {
        path : 'login',
        loadComponent : () => import('./features/login/login').then(m => m.Login)
    },
    {
        path : 'employees',
        canActivate : [authGuard],
        children : [
            {
                path : '',
                loadComponent : () => import('./features/employee-list/employee-list').then(m => m.EmployeeList)
            },
            {
                path : 'add',
                loadComponent : () => import('./features/employee-add/employee-add').then(m => m.EmployeeAdd)
            },
            {
                path : ':username',
                loadComponent : () => import('./features/employee-detail/employee-detail').then(m => m.EmployeeDetail)
            }
            // {
            //     path : 'edit/:username',
            //     loadComponent : () => import('./features/employee-edit/employee-edit').then(m => m.EmployeeEdit)
            // }
        ]
    },
    {
        path : '**',
        redirectTo : 'login'
    },
    {
        path : '',
        redirectTo : 'login',
        pathMatch : 'full'
    }
];
     