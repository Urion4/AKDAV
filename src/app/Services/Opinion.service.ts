import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { environment } from '../../environments/environment';


import { AuthService } from '../Services/auth.service';

export interface CrearOpinion {
  pedidoID: number;
  calificacion: number;
  comentario: string;
}

export interface OpinionRegistrada {
  mensaje: string;
  opinionID: number;
  pedidoID: number;
  calificacion: number;
  comentario: string | null;
  fechaOpinion: string;
}

@Injectable({
  providedIn: 'root'
})
export class OpinionService {

  private apiUrl = `${environment.apiUrl}/api/opiniones`;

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

  registrarOpinion(datos: CrearOpinion): Observable<OpinionRegistrada> {
    const headers = this.obtenerHeaders();

    if (!headers) {
      return throwError(() =>
        new Error('No se encontró una sesión activa. Inicia sesión nuevamente.')
      );
    }

    return this.http.post<OpinionRegistrada>(
      this.apiUrl,
      datos,
      { headers }
    );
  }
}
