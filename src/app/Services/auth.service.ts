import { environment } from '../../environments/environment';
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';

// Respuesta del inicio de sesión
export interface LoginResponse {
  mensaje: string;
  token: string;
  expiracion: string;
  usuario: {
    usuarioID: number;
    nombre: string | null;
    apellido: string | null;
    nombreUsuario: string;
    correo: string | null;
    rolID: number;
    rol: string;
    cafeteriaID: number | null;
  };
}

// Datos para el registro simplificado
export interface RegistroUsuario {
  nombreUsuario: string;
  contrasena: string;
  confirmarContrasena: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {

 private apiUrl = `${environment.apiUrl}/api/usuarios`;

  constructor(private http: HttpClient) {}

  // INICIAR SESIÓN
  login(
    nombreUsuario: string,
    contrasena: string
  ): Observable<LoginResponse> {

    const datos = {
      nombreUsuario,
      contrasena
    };

    return this.http.post<LoginResponse>(
      `${this.apiUrl}/login`,
      datos
    ).pipe(
      tap(respuesta => {
        sessionStorage.setItem('token', respuesta.token);

        sessionStorage.setItem(
          'usuario',
          JSON.stringify(respuesta.usuario)
        );
      })
    );
  }

  // REGISTRAR USUARIO
  registrar(datos: RegistroUsuario): Observable<any> {
    return this.http.post(
      `${this.apiUrl}/registro`,
      datos
    );
  }

  // OBTENER TOKEN
  obtenerToken(): string | null {
    return sessionStorage.getItem('token');
  }

  // OBTENER USUARIO
  obtenerUsuario(): LoginResponse['usuario'] | null {
    const usuario = sessionStorage.getItem('usuario');

    return usuario ? JSON.parse(usuario) : null;
  }

  // CERRAR SESIÓN
  cerrarSesion(): void {
    sessionStorage.removeItem('token');
    sessionStorage.removeItem('usuario');
  }
}
