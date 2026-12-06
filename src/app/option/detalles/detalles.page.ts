
import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { addIcons } from 'ionicons';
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
  IonCardContent,
  IonSpinner
} from '@ionic/angular';
import {
  cartOutline,
  flashOutline,
  restaurantOutline
} from 'ionicons/icons';

import {
  Producto,
  ProductoService
} from '../../Services/producto.service';

import { CarritoService } from '../../Services/carrito.service';

addIcons({
  cartOutline,
  flashOutline,
  restaurantOutline
});

@Component({
  selector: 'app-detalles',
  standalone: true,
  templateUrl: './detalles.page.html',
  styleUrls: ['./detalles.page.scss'],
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
  IonCardContent,
  IonSpinner
]
})
export class DetallesPage implements OnInit {

  producto: Producto | null = null;
  cargando = true;
  error = false;
  mensajeCarrito = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private productoService: ProductoService,
    private carritoService: CarritoService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    const id = Number(
      this.route.snapshot.queryParamMap.get('productoId')
    );

    if (!id || isNaN(id)) {
      this.cargando = false;
      this.error = true;
      return;
    }

    this.cargarProducto(id);
  }

  cargarProducto(id: number) {
    this.cargando = true;
    this.error = false;

    this.productoService.obtenerProductos().subscribe({
      next: (productos) => {
        this.producto = productos.find(
          p => Number(p.productoID) === id
        ) ?? null;

        this.error = !this.producto;
        this.cargando = false;

        this.cdr.detectChanges();
      },

      error: (error) => {
        console.error('Error al consultar productos:', error);

        this.error = true;
        this.cargando = false;

        this.cdr.detectChanges();
      }
    });
  }

  obtenerIcono(): string {
    if (!this.producto) {
      return '🍽️';
    }

    switch (this.producto.categoria.toLowerCase()) {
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

  agregarAlCarrito() {
    if (!this.producto || !this.producto.disponible) {
      return;
    }

    this.carritoService.agregarProducto(this.producto);

    this.mensajeCarrito =
      '¡Producto agregado correctamente al carrito!';
  }

  comprarAhora() {
    if (!this.producto || !this.producto.disponible) {
      return;
    }

    this.carritoService.agregarProducto(this.producto);

    this.router.navigateByUrl('/carrito');
  }

  volverInicio() {
    this.router.navigateByUrl('/home');
  }
}
