import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AuthService } from '../Services/auth.service';
import { environment } from '../../environments/environment';


export interface ProductoPedidoAdmin {
  productoID: number;
  nombre: string;
  cantidad: number;
  precioUnitario: number;
  subtotal: number;
}

export interface PedidoAdmin {
  pedidoID: number;
  fechaPedido: string;
  estado: string;
  total: number;
  productos: ProductoPedidoAdmin[];
}

export interface RespuestaPedidoEntregado {
  mensaje: string;
  pedidoID: number;
  estado: string;
}

export interface RespuestaActualizarEstado {
  mensaje: string;
  pedidoID: number;
  estado: string;
}

@Injectable({
  providedIn: 'root'
})
export class AdminPedidosService {

  private apiUrl = `${environment.apiUrl}/api/admin/pedidos`;

  constructor(
    private http: HttpClient,
    private authService: AuthService
  ) {}

  private obtenerHeaders(): HttpHeaders {
    const token = this.authService.obtenerToken();

    return new HttpHeaders({
      Authorization: `Bearer ${token}`
    });
  }

  // CONSULTAR TODOS LOS PEDIDOS
  obtenerPedidos(): Observable<PedidoAdmin[]> {
    return this.http.get<PedidoAdmin[]>(
      this.apiUrl,
      { headers: this.obtenerHeaders() }
    );
  }

  // CONSULTAR UN PEDIDO POR SU ID
  obtenerPedido(pedidoID: number): Observable<PedidoAdmin> {
    return this.http.get<PedidoAdmin>(
      `${this.apiUrl}/${pedidoID}`,
      { headers: this.obtenerHeaders() }
    );
  }

  // ACTUALIZAR EL ESTADO DE UN PEDIDO
  actualizarEstado(
    pedidoID: number,
    estado: string
  ): Observable<RespuestaActualizarEstado> {

    return this.http.put<RespuestaActualizarEstado>(
      `${this.apiUrl}/${pedidoID}/estado`,
      { estado: estado },
      { headers: this.obtenerHeaders() }
    );
  }

  // MARCAR PEDIDO COMO ENTREGADO
  marcarComoEntregado(
    pedidoID: number
  ): Observable<RespuestaPedidoEntregado> {

    return this.http.put<RespuestaPedidoEntregado>(
      `${this.apiUrl}/${pedidoID}/entregado`,
      {},
      { headers: this.obtenerHeaders() }
    );
  }
}
