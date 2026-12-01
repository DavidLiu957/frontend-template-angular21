import { Routes } from '@angular/router';

export const ELEMENT_ROUTES: Routes = [
    {
        path: '',
        loadComponent: () =>
            import('./element.component').then((m) => m.ElementComponent),
    },
];