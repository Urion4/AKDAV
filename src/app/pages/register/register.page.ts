
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonBackButton,
  IonButtons,
  IonList,
  IonItem,
  IonInput,
  IonButton,
  IonIcon
} from '@ionic/angular';

import { Router } from '@angular/router';
import { addIcons } from 'ionicons';
import {
  lockClosedOutline,
  personCircleOutline
} from 'ionicons/icons';

import { AuthService } from '../../Services/auth.service';

addIcons({
  personCircleOutline,
  lockClosedOutline
});

@Component({
  selector: 'app-register',
  templateUrl: './register.page.html',
  styleUrls: ['./register.page.scss'],
  imports: [
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    IonBackButton,
    IonButtons,
    IonList,
    IonItem,
    IonInput,
    IonButton,
    IonIcon,
    CommonModule,
    FormsModule
  ]
})
export class RegisterPage implements OnInit {

  nombreUsuario: string = '';
  contrasena: string = '';
  confirmarContrasena: string = '';

  mensajeError: string = '';
  mensajeExito: string = '';
  registrando: boolean = false;

  constructor(
    private router: Router,
    private authService: AuthService
  ) {}

  registrar() {

    const usuario = this.nombreUsuario.trim();

    if (
      !usuario ||
      !this.contrasena ||
      !this.confirmarContrasena
    ) {
      this.mensajeError = 'Completa todos los campos.';
      return;
    }

    if (this.contrasena.length < 8) {
      this.mensajeError =
        'La contraseña debe tener al menos 8 caracteres.';
      return;
    }

    if (this.contrasena !== this.confirmarContrasena) {
      this.mensajeError = 'Las contraseñas no coinciden.';
      return;
    }

    this.mensajeError = '';
    this.mensajeExito = '';
    this.registrando = true;

    const datos = {
      nombreUsuario: usuario,
      contrasena: this.contrasena,
      confirmarContrasena: this.confirmarContrasena
    };

    this.authService.registrar(datos).subscribe({

      next: () => {
        this.registrando = false;

        this.mensajeExito =
          '¡Tu cuenta se creó correctamente! Ya puedes iniciar sesión.';

        this.nombreUsuario = '';
        this.contrasena = '';
        this.confirmarContrasena = '';
      },

      error: (error) => {
        this.registrando = false;

        if (error.status === 0) {
          this.mensajeError =
            'No se pudo conectar con el servidor.';
        } else if (error.status === 409) {
          this.mensajeError =
            error.error?.mensaje ||
            'El nombre de usuario ya está registrado.';
        } else {
          this.mensajeError =
            error.error?.mensaje ||
            error.error?.title ||
            'No fue posible crear la cuenta. Verifica tus datos.';
        }
      }

    });
  }

  irLogin() {
    this.router.navigate(['/login']);
  }

  ngOnInit() {}

}
