import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { environment } from '../../environments/environment';


import { AuthService } from '../Services/auth.service';

export interface ProductoPedido {
  productoID: number;
  cantidad: number;
}

export interface ProductoPedidoDetalle {
  productoID: number;
  nombre: string;
  cantidad: number;
  precioUnitario: number;
  subtotal: number;
}

export interface PedidoCreado {
  mensaje: string;
  pedidoID: number;
  usuarioID: number;
  cafeteriaID: number;
  estado: string;
  fechaPedido: string;
  total: number;
  productos: ProductoPedidoDetalle[];
}

export interface PedidoHistorial {
  pedidoID: number;
  cafeteriaID: number;
  estado: string;
  fechaPedido: string;
  total: number;
  tieneOpinion: boolean;
  productos: ProductoPedidoDetalle[];
}

@Injectable({
  providedIn: 'root'
})
export class PedidoService {

  private apiUrl = `${environment.apiUrl}/api/pedidos`;

  constructor(
    private http: HttpClient,
    private authService: AuthService
  ) {}

  private obtenerHeaders(): HttpHeaders | null {
    const token = this.authService.obtenerToken();

    if (!token) {
      return null;
    }

    return new HttpHeaders({
      Authorization: `Bearer ${token}`
    });
  }

  crearPedido(productos: ProductoPedido[]): Observable<PedidoCreado> {
    const headers = this.obtenerHeaders();

    if (!headers) {
      return throwError(() =>
        new Error('No se encontró una sesión activa. Inicia sesión nuevamente.')
      );
    }

    return this.http.post<PedidoCreado>(
      this.apiUrl,
      { productos },
      { headers }
    );
  }

  obtenerMisPedidos(): Observable<PedidoHistorial[]> {
    const headers = this.obtenerHeaders();

    if (!headers) {
      return throwError(() =>
        new Error('No se encontró una sesión activa. Inicia sesión nuevamente.')
      );
    }

    return this.http.get<PedidoHistorial[]>(
      `${this.apiUrl}/mis-pedidos`,
      { headers }
    );
  }

}
