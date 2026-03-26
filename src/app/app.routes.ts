import { Routes } from '@angular/router';
import { Home } from './features/home/home';
import { Principal } from './features/principal/principal';
import { Secundario } from './features/secundario/secundario';


export const routes: Routes = [
    { path: '', redirectTo: 'home', pathMatch: 'full' },
    { path: 'home', component: Home },
    { path: 'principal', component: Principal },
    { path: 'secundario', component: Secundario },
    { path: '**', redirectTo: 'home' }
];