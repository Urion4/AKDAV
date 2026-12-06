import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

import {
  IonContent,
  IonIcon,
  IonSpinner
} from '@ionic/angular';

import {
  PedidoService,
  PedidoHistorial
} from '../../Services/Pedido.service';

@Component({
  selector: 'app-mis-pedidos',
  templateUrl: './mis-pedidos.page.html',
  styleUrls: ['./mis-pedidos.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonContent,
    IonIcon,
    IonSpinner
  ]
})
export class MisPedidosPage implements OnInit {

  pedidos: PedidoHistorial[] = [];

  cargando = false;
  mensajeError = '';

  constructor(
    private pedidoService: PedidoService,
    private router: Router
  ) {}

  ngOnInit() {
    this.cargarPedidos();
  }

  cargarPedidos() {
    this.cargando = true;
    this.mensajeError = '';

    this.pedidoService.obtenerMisPedidos().subscribe({

      next: (respuesta) => {
        this.pedidos = respuesta;
        this.cargando = false;
      },

      error: (error: any) => {
        this.cargando = false;

        this.mensajeError =
          error.error?.mensaje ||
          error.message ||
          'No fue posible cargar tus pedidos. Intenta nuevamente.';
      }

    });
  }

  obtenerFolio(pedidoID: number): string {
    return 'AKD-' + pedidoID.toString().padStart(5, '0');
  }

  obtenerCafeteria(cafeteriaID: number): string {
    return 'Cafetería ' + cafeteriaID;
  }

  obtenerClaseEstado(estado: string): string {
    switch (estado.toLowerCase()) {
      case 'pendiente':
        return 'pendiente';

      case 'aceptado':
        return 'aceptado';

      case 'en preparacion':
      case 'en preparación':
        return 'preparacion';

      case 'listo para recoger':
        return 'listo';

      case 'entregado':
        return 'entregado';

      case 'cancelado':
        return 'cancelado';

      default:
        return 'pendiente';
    }
  }

  obtenerDescripcion(productos: PedidoHistorial['productos']): string {
    return productos
      .map(producto => `${producto.cantidad} x ${producto.nombre}`)
      .join(', ');
  }

  volverInicio() {
    this.router.navigate(['/home']);
  }

  volverAtras() {
    this.router.navigate(['/home']);
  }

  irAlCarrito() {
    this.router.navigate(['/carrito']);
  }
  calificarPedido(pedido: PedidoHistorial) {
  this.router.navigate(['/opiniones'], {
    state: { pedido }
  });
}

}
