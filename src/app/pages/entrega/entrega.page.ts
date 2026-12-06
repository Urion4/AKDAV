import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import {
  IonContent,
  IonIcon
} from '@ionic/angular';

interface ProductoEntrega {
  productoID: number;
  nombre: string;
  cantidad: number;
  precioUnitario: number;
  subtotal: number;
}

interface PedidoEntrega {
  mensaje: string;
  pedidoID: number;
  usuarioID: number;
  cafeteriaID: number;
  estado: string;
  fechaPedido: string;
  total: number;
  productos: ProductoEntrega[];
}

@Component({
  selector: 'app-entrega',
  templateUrl: './entrega.page.html',
  styleUrls: ['./entrega.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonContent,
    IonIcon
  ]
})
export class EntregaPage implements OnInit {

  pedido: PedidoEntrega | null = null;

  constructor(
    private router: Router
  ) {}

  ngOnInit() {

    // Recuperar los datos enviados desde Tu pedido.
    const navegacion = this.router.getCurrentNavigation();

    this.pedido =
      navegacion?.extras.state?.['pedido'] ||
      history.state?.pedido ||
      null;

    // Si no existen datos del pedido, regresar a Mis pedidos.
    if (!this.pedido) {
      this.router.navigate(['/mis-pedidos']);
    }

  }

  get folio(): string {
    if (!this.pedido) return '';

    return 'AKD-' +
      this.pedido.pedidoID.toString().padStart(5, '0');
  }

  get cafeteria(): string {
    if (!this.pedido) return '';

    return 'Cafetería ' + this.pedido.cafeteriaID;
  }

  get fecha(): string {
    if (!this.pedido) return '';

    return new Date(this.pedido.fechaPedido).toLocaleString(
      'es-MX',
      {
        dateStyle: 'long',
        timeStyle: 'short'
      }
    );
  }

  volverInicio() {
    this.router.navigate(['/home']);
  }

  verHistorial() {
    this.router.navigate(['/mis-pedidos']);
  }

  volverAtras() {
    this.router.navigate(['/home']);
  }

  irAlCarrito() {
    this.router.navigate(['/carrito']);
  }

}
