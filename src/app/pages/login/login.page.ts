import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonButton,
  IonIcon,
  IonItem,
  IonInput
} from '@ionic/angular';
import { Router } from '@angular/router';
import { AuthService } from '../../Services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  imports: [
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    IonButton,
    IonIcon,
    IonItem,
    IonInput,
    CommonModule,
    FormsModule
  ]
})
export class LoginPage implements OnInit {

  usuario: string = '';
  password: string = '';
  mostrarPassword: boolean = false;

  mensajeError: string = '';
  cargando: boolean = false;

  constructor(
    private router: Router,
    private authService: AuthService
  ) {}

  iniciarSesion() {

    const nombreUsuario = this.usuario.trim();
    const contrasena = this.password;

    if (!nombreUsuario || !contrasena) {
      this.mensajeError = 'Debes ingresar tu usuario y contraseña.';
      return;
    }

    this.mensajeError = '';
    this.cargando = true;

    this.authService.login(nombreUsuario, contrasena).subscribe({

      next: (respuesta) => {
        this.cargando = false;

        console.log('Inicio de sesión exitoso');

        this.router.navigateByUrl('/home', {
          replaceUrl: true
        });
      },

      error: (error) => {
        this.cargando = false;

        if (error.status === 401) {
          this.mensajeError = 'Usuario o contraseña incorrectos.';
        }
        else if (error.status === 0) {
          this.mensajeError = 'No se pudo conectar con el servidor.';
        }
        else {
          this.mensajeError =
            error.error?.mensaje || 'Ocurrió un error al iniciar sesión.';
        }
      }

    });
  }

  irARegistro() {
    this.router.navigateByUrl('/register');
  }

  ngOnInit() {}

}