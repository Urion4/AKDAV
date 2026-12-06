import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { Component, OnInit, ChangeDetectorRef } from '@angular/core';

import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonButton,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardTitle,
  IonSelect,
  IonSelectOption,
  IonItem,
  IonLabel,
  IonIcon,
  IonSpinner,
  ToastController,
  IonBadge
} from '@ionic/angular';

import { addIcons } from 'ionicons';
import {
  arrowBackOutline,
  saveOutline,
  receiptOutline
} from 'ionicons/icons';

import {
  AdminPedidosService,
  PedidoAdmin
} from '../../Services/admin-pedidos.service';

@Component({
  selector: 'app-editarp',
  templateUrl: './editarp.page.html',
  styleUrls: ['./editarp.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    IonButton,
    IonCard,
    IonCardContent,
    IonCardHeader,
    IonCardTitle,
    IonSelect,
    IonSelectOption,
    IonItem,
    IonLabel,
    IonIcon,
    IonSpinner,
    FormsModule,
    IonBadge
  ]
})
export class EditarpPage implements OnInit {

  pedidoID: number | null = null;

  pedido: PedidoAdmin | null = null;

  estadoSeleccionado = '';

  estadosDisponibles = [
    'Pendiente',
    'Aceptado',
    'En preparación',
    'Listo para recoger'
  ];

  cargando = false;
  guardando = false;
  error = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private adminPedidosService: AdminPedidosService,
    private toastController: ToastController,
    private cdr: ChangeDetectorRef
  ) {
    addIcons({
      arrowBackOutline,
      saveOutline,
      receiptOutline
    });
  }

  ngOnInit() {
    this.route.queryParams.subscribe(params => {

      const id = Number(params['pedidoID']);

      if (!id || !Number.isInteger(id)) {
        this.error = 'No se recibió un número de pedido válido.';
        return;
      }

      this.pedidoID = id;
      this.cargarPedido();
    });
  }

  // CONSULTAR INFORMACIÓN DEL PEDIDO
  cargarPedido() {

    if (this.pedidoID === null) {
      return;
    }

    this.cargando = true;
    this.error = '';

    this.adminPedidosService.obtenerPedido(this.pedidoID)
      .subscribe({

        next: (respuesta) => {
  console.log('Pedido recibido:', respuesta);

  this.pedido = respuesta;
  this.estadoSeleccionado = respuesta.estado;
  this.cargando = false;

  this.cdr.detectChanges();
},

        error: (error) => {
  console.error('Error al consultar pedido:', error);

  this.error = error.error?.mensaje ||
    'No fue posible cargar la información del pedido.';

  this.cargando = false;

  this.cdr.detectChanges();
}

      });
  }

  // GUARDAR CAMBIO DE ESTADO
  guardarCambios() {

    if (this.pedidoID === null || !this.estadoSeleccionado) {
      this.mostrarMensaje('Selecciona un estado válido.');
      return;
    }

    if (!this.pedido || this.estadoSeleccionado === this.pedido.estado) {
      this.mostrarMensaje('No hay cambios para guardar.');
      return;
    }

    this.guardando = true;

    this.adminPedidosService.actualizarEstado(
      this.pedidoID,
      this.estadoSeleccionado
    ).subscribe({

      next: (respuesta) => {

        if (this.pedido) {
          this.pedido.estado = respuesta.estado;
        }

        this.estadoSeleccionado = respuesta.estado;
        this.guardando = false;

        this.mostrarMensaje('Estado actualizado correctamente.');

      },

      error: (error) => {

        console.error('Error al actualizar estado:', error);

        this.guardando = false;

        this.mostrarMensaje(
          error.error?.mensaje ||
          'No se pudo actualizar el estado del pedido.'
        );

      }

    });
  }

  // FORMATEAR FECHA
  formatearFecha(fecha: string): string {

    return new Date(fecha).toLocaleString('es-MX', {
      dateStyle: 'short',
      timeStyle: 'short'
    });

  }

  // MOSTRAR MENSAJES
  async mostrarMensaje(mensaje: string) {

    const toast = await this.toastController.create({
      message: mensaje,
      duration: 2500,
      position: 'bottom'
    });

    await toast.present();
  }

  regresar() {
    this.router.navigate(['/admin-pedidos']);
  }

}
