import { Routes } from '@angular/router';
import { Home } from './home/home';
import { About } from './about/about';
import { Contact } from './contact/contact';

export const routes: Routes = [
    {path:'home', component:Home},
    {path:'about/:id', component:About},
    {path:'contact', component:Contact},
    {path:'lazyload', loadComponent:()=>import('./lazyfeature/lazyfeature').then(m=>m.Lazyfeature)}
];
