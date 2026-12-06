
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Producto } from './producto.service';

export interface ProductoCarrito extends Producto {
  cantidad: number;
}

@Injectable({
  providedIn: 'root'
})
export class CarritoService {

  private readonly storageKey = 'akdav_carrito';

  private productosSubject = new BehaviorSubject<ProductoCarrito[]>(
    this.leerCarrito()
  );

  productos$: Observable<ProductoCarrito[]> =
    this.productosSubject.asObservable();

  private leerCarrito(): ProductoCarrito[] {
    const datos = sessionStorage.getItem(this.storageKey);

    if (!datos) {
      return [];
    }

    try {
      return JSON.parse(datos) as ProductoCarrito[];
    } catch {
      return [];
    }
  }

  private guardarCarrito(productos: ProductoCarrito[]): void {
    sessionStorage.setItem(
      this.storageKey,
      JSON.stringify(productos)
    );

    this.productosSubject.next(productos);
  }

  agregarProducto(producto: Producto): void {
    const carrito = [...this.productosSubject.value];

    const existente = carrito.find(
      item => item.productoID === producto.productoID
    );

    if (existente) {
      existente.cantidad++;
    } else {
      carrito.push({
        ...producto,
        cantidad: 1
      });
    }

    this.guardarCarrito(carrito);
  }

  actualizarCantidad(productoID: number, cantidad: number): void {
    if (cantidad < 1) {
      return;
    }

    const carrito = this.productosSubject.value.map(producto =>
      producto.productoID === productoID
        ? { ...producto, cantidad }
        : producto
    );

    this.guardarCarrito(carrito);
  }

  obtenerProductos(): ProductoCarrito[] {
    return this.productosSubject.value;
  }

  obtenerCantidadTotal(): number {
    return this.productosSubject.value.reduce(
      (total, producto) => total + producto.cantidad,
      0
    );
  }

  obtenerTotal(): number {
    return this.productosSubject.value.reduce(
      (total, producto) =>
        total + producto.precio * producto.cantidad,
      0
    );
  }

  eliminarProducto(productoID: number): void {
    const carrito = this.productosSubject.value.filter(
      producto => producto.productoID !== productoID
    );

    this.guardarCarrito(carrito);
  }

  vaciarCarrito(): void {
    this.guardarCarrito([]);
  }
}
