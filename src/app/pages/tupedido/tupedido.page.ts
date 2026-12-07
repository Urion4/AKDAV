
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AlertController, IonContent, IonIcon } from '@ionic/angular';
import { Router } from '@angular/router';

import { CarritoService } from '../../Services/carrito.service';
import { PedidoService } from '../../Services/Pedido.service';

interface ProductoPedidoVista {
  productoID: number;
  nombre: string;
  precio: number;
  cantidad: number;
}

@Component({
  selector: 'app-tupedido',
  templateUrl: './tupedido.page.html',
  styleUrls: ['./tupedido.page.scss'],
  standalone: true,
  imports: [CommonModule, IonContent, IonIcon]
})
export class TupedidoPage implements OnInit {

  numeroPedido = '';
  nombreCliente = 'Tu cuenta';
  ubicacion = 'Cafetería correspondiente';
  tipoEntrega = 'Recoger en cafetería';
  horaEntrega = 'Por confirmar';
  direccionEntrega = 'Acude a la cafetería donde se preparará tu pedido.';

  productos: ProductoPedidoVista[] = [];

  pedidoConfirmado = false;
  procesando = false;
  estadoPedido = '';
  mensajeError = '';

  private totalServidor: number | null = null;

  constructor(
    private router: Router,
    private alertController: AlertController,
    private carritoService: CarritoService,
    private pedidoService: PedidoService
  ) {}

  ngOnInit() {
    this.productos = this.carritoService.obtenerProductos().map(producto => ({
      productoID: producto.productoID,
      nombre: producto.nombre,
      precio: producto.precio,
      cantidad: producto.cantidad
    }));

    if (this.productos.length === 0) {
      this.router.navigate(['/carrito']);
    }
  }

  get total(): number {
    if (this.totalServidor !== null) {
      return this.totalServidor;
    }

    return this.productos.reduce(
      (suma, producto) => suma + producto.precio * producto.cantidad,
      0
    );
  }

  
confirmarPedido() {
  if (this.procesando || this.pedidoConfirmado) {
    return;
  }

  if (this.productos.length === 0) {
    this.mensajeError = 'No hay productos en tu carrito.';
    return;
  }

  this.procesando = true;
  this.mensajeError = '';

  const productosEnviar = this.productos.map(producto => ({
    productoID: producto.productoID,
    cantidad: producto.cantidad
  }));

  console.log('Enviando pedido:', productosEnviar);

  this.pedidoService.crearPedido(productosEnviar).subscribe({
    next: (respuesta) => {
      console.log('Respuesta del servidor:', respuesta);

      this.carritoService.vaciarCarrito();
      this.procesando = false;

      this.router.navigate(['/entrega'], {
        state: {
          pedido: respuesta
        }
      });
    },

    error: (error: any) => {
      console.error('ERROR AL REGISTRAR PEDIDO:', error);
      console.error('Estado HTTP:', error.status);
      console.error('Respuesta del servidor:', error.error);

      this.procesando = false;

      this.mensajeError =
        error.error?.mensaje ||
        error.error?.title ||
        error.message ||
        'No fue posible registrar tu pedido. Intenta nuevamente.';
    }
  });
}


  async abrirMenu() {
    const alerta = await this.alertController.create({
      header: 'Menú principal',
      message: 'Consulta los alimentos disponibles.',
      buttons: ['Aceptar']
    });

    await alerta.present();
  }

  irAlCarrito() {
    this.router.navigate(['/carrito']);
  }

  seguirPedido() {
    this.router.navigate(['/mis-pedidos']);
  }

  volverInicio() {
    this.router.navigate(['/home']);
  }

}
