import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'encuesta', pathMatch: 'full' },
  { path: 'encuesta', loadComponent: () => import('./encuesta/encuesta.page').then(m => m.EncuestaPage) },
  { path: 'gracias', loadComponent: () => import('./gracias/gracias.page').then(m => m.GraciasPage) },
  // ... otras rutas
];