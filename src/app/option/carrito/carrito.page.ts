import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  IonContent,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonButtons,
  IonBackButton,
  IonButton,
  IonIcon,
  IonCard,
  IonCardContent
} from '@ionic/angular';

import { Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { addIcons } from 'ionicons';

import {
  cartOutline,
  addOutline,
  removeOutline,
  trashOutline,
  restaurantOutline,
  arrowForwardOutline
} from 'ionicons/icons';

import {
  CarritoService,
  ProductoCarrito
} from '../../Services/carrito.service';

addIcons({
  cartOutline,
  addOutline,
  removeOutline,
  trashOutline,
  restaurantOutline,
  arrowForwardOutline
});

@Component({
  selector: 'app-carrito',
  standalone: true,
  templateUrl: './carrito.page.html',
  styleUrls: ['./carrito.page.scss'],
  imports: [
    CommonModule,
    IonContent,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonButtons,
    IonBackButton,
    IonButton,
    IonIcon,
    IonCard,
    IonCardContent
  ]
})
export class CarritoPage implements OnInit, OnDestroy {

  productos: ProductoCarrito[] = [];

  private carritoSubscription?: Subscription;

  constructor(
    private carritoService: CarritoService,
    private router: Router
  ) {
      addIcons({cartOutline,restaurantOutline,trashOutline,removeOutline,addOutline,arrowForwardOutline});}

  ngOnInit(): void {
    this.carritoSubscription =
      this.carritoService.productos$.subscribe(productos => {
        this.productos = productos;
      });
  }

  ngOnDestroy(): void {
    this.carritoSubscription?.unsubscribe();
  }

  get cantidadTotal(): number {
    return this.carritoService.obtenerCantidadTotal();
  }

  get subtotal(): number {
    return this.carritoService.obtenerTotal();
  }

  aumentarCantidad(producto: ProductoCarrito): void {
    this.carritoService.actualizarCantidad(
      producto.productoID,
      producto.cantidad + 1
    );
  }

  disminuirCantidad(producto: ProductoCarrito): void {
    if (producto.cantidad > 1) {
      this.carritoService.actualizarCantidad(
        producto.productoID,
        producto.cantidad - 1
      );
    }
  }

  eliminarProducto(productoID: number): void {
    this.carritoService.eliminarProducto(productoID);
  }

  vaciarCarrito(): void {
    this.carritoService.vaciarCarrito();
  }

  obtenerIconoCategoria(categoria: string): string {
    switch (categoria.toLowerCase()) {
      case 'desayunos':
        return '🍳';
      case 'comidas':
        return '🍔';
      case 'bebidas':
        return '🥤';
      case 'snacks':
        return '🍟';
      case 'postres':
        return '🍰';
      default:
        return '🍽️';
    }
  }

  volverInicio(): void {
    this.router.navigateByUrl('/home');
  }

  continuarPedido(): void {
    if (this.productos.length === 0) {
      return;
    }

    this.router.navigateByUrl('/tupedido');
  }
}
