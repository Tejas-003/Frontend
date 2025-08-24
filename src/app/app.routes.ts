import { Routes } from '@angular/router';
import { Inventory } from './pages/inventory/inventory';
import { Home } from './pages/home/home';
import { Bill } from './pages/bill/bill';
import { Customer } from './pages/customer/customer';

export const routes: Routes = [
    {path:'',redirectTo: 'home',pathMatch:'full' },
    {path: 'home', component: Home },
    {path: 'inventory', component:Inventory},
    {path: 'bill', component:Bill},
    {path: 'customer', component:Customer}
];
