import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'carga',
    pathMatch: 'full',
  },
  {
    path: 'carga',
    loadComponent: () => import('./pages/carga/carga.page').then( m => m.CargaPage)
  },
  {
    path: 'login',
    loadComponent: () => import('./pages/login/login.page').then( m => m.LoginPage)
  },
  {
    path: 'register',
    loadComponent: () => import('./pages/register/register.page').then( m => m.RegisterPage)
  },
  {
    path: 'home',
    loadComponent: () => import('./pages/home/home.page').then( m => m.HomePage)
  },
  {
    path: 'config',
    loadComponent: () => import('./option/config/config.page').then( m => m.ConfigPage)
  },
  {
    path: 'mis-pedidos',
    loadComponent: () => import('./option/mis-pedidos/mis-pedidos.page').then( m => m.MisPedidosPage)
  },
  {
    path: 'carrito',
    loadComponent: () => import('./option/carrito/carrito.page').then( m => m.CarritoPage)
  },
  {
    path: 'tupedido',
    loadComponent: () => import('./pages/tupedido/tupedido.page').then( m => m.TupedidoPage)
  },
  {
    path: 'perfil',
    loadComponent: () => import('./pages/perfil/perfil.page').then( m => m.PerfilPage)
  },
  {
    path: 'detalles',
    loadComponent: () => import('./option/detalles/detalles.page').then( m => m.DetallesPage)
  },
  {
    path: 'editarp',
    loadComponent: () => import('./option/editarp/editarp.page').then( m => m.EditarpPage)
  },
  {
    path: 'entrega',
    loadComponent: () => import('./option/entrega/entrega.page').then( m => m.EntregaPage)
  },
  {
    path: 'opiniones',
    loadComponent: () => import('./option/opiniones/opiniones.page').then( m => m.OpinionesPage)
  },
  {
    path: 'admin-pedidos',
    loadComponent: () => import('./option/admin-pedidos/admin-pedidos.page').then( m => m.AdminPedidosPage)
  },
];
