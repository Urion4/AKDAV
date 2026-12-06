import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonButton,
  IonIcon,
  IonCard,
  IonCardContent,
  IonButtons,
  IonBackButton
} from '@ionic/angular';

import { AuthService } from '../../Services/auth.service';
import { addIcons } from 'ionicons';

import {
  personCircleOutline,
  personOutline,
  mailOutline,
  schoolOutline,
  shieldCheckmarkOutline,
  logOutOutline,
  atOutline
} from 'ionicons/icons';

addIcons({
  personCircleOutline,
  personOutline,
  mailOutline,
  schoolOutline,
  shieldCheckmarkOutline,
  logOutOutline,
  atOutline
});

interface UsuarioPerfil {
  usuarioID: number;
  nombre: string;
  apellido: string;
  nombreUsuario: string;
  correo: string;
  rolID: number;
  rol: string;
  cafeteriaID: number | null;
  matricula?: string | null;
}

@Component({
  selector: 'app-perfil',
  templateUrl: './perfil.page.html',
  styleUrls: ['./perfil.page.scss'],
  imports: [
    CommonModule,
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    IonButton,
    IonIcon,
    IonCard,
    IonCardContent,
    IonButtons,
    IonBackButton
  ]
})
export class PerfilPage implements OnInit {

  usuario: UsuarioPerfil | null = null;

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit() {
    const datos = sessionStorage.getItem('usuario');

    if (datos) {
      this.usuario = JSON.parse(datos);
    } else {
      this.router.navigateByUrl('/login', {
        replaceUrl: true
      });
    }
  }

  cerrarSesion() {
    this.authService.cerrarSesion();

    this.router.navigateByUrl('/login', {
      replaceUrl: true
    });
  }

}