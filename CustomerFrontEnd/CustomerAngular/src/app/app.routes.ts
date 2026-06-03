import { Routes } from '@angular/router';
import { PostCustomer } from './components/post-customer/post-customer';
import { GetAllCustomers } from './components/get-all-customers/get-all-customers';

export const routes: Routes = [
    { path:'customer',component:PostCustomer },
    { path:'',component:GetAllCustomers },
];
