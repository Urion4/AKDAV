import { Router } from '@angular/router';
import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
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
  IonBadge,
  IonIcon,
  IonSpinner,
  IonRefresher,
  IonRefresherContent,
  AlertController,
  ToastController} from '@ionic/angular';
import { addIcons } from 'ionicons';
import {
  receiptOutline,
  checkmarkCircleOutline,
  refreshOutline,
  restaurantOutline,
  timeOutline, createOutline } from 'ionicons/icons';

import {
  AdminPedidosService,
  PedidoAdmin
} from '../../Services/admin-pedidos.service';

@Component({
  selector: 'app-admin-pedidos',
  templateUrl: './admin-pedidos.page.html',
  styleUrls: ['./admin-pedidos.page.scss'],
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
    IonBadge,
    IonIcon,
    IonSpinner,
    IonRefresher,
    IonRefresherContent
  ]
})
export class AdminPedidosPage implements OnInit {

  pedidos: PedidoAdmin[] = [];
  get pedidosPorEntregar(): number {
  return this.pedidos.filter(
    pedido => pedido.estado === 'Listo para recoger'
  ).length;
}
  cargando = false;
  error = '';
  pedidoActualizando: number | null = null;


  constructor(
  private adminPedidosService: AdminPedidosService,
  private alertController: AlertController,
  private toastController: ToastController,
  private cdr: ChangeDetectorRef,
  private router: Router
){
    addIcons({restaurantOutline,receiptOutline,refreshOutline,timeOutline,createOutline,checkmarkCircleOutline});
  }

  ngOnInit() {
    this.cargarPedidos();
  }

  // CONSULTAR PEDIDOS
cargarPedidos() {

  this.cargando = true;
  this.error = '';
  this.cdr.detectChanges();

  console.log('Consultando pedidos administrativos...');

  this.adminPedidosService.obtenerPedidos().subscribe({

    next: (respuesta) => {

      console.log('Pedidos recibidos:', respuesta);

      this.pedidos = respuesta;
      this.cargando = false;

      this.cdr.detectChanges();

      console.log('Carga finalizada:', this.pedidos.length);

    },

    error: (error) => {

      console.error('Error al consultar pedidos:', error);

      this.error = error.status === 401 || error.status === 403
        ? 'No tienes autorización para consultar estos pedidos.'
        : 'No fue posible cargar los pedidos. Comprueba que la API esté funcionando.';

      this.cargando = false;

      this.cdr.detectChanges();

    }

  });

}

  // ACTUALIZAR LISTA
  actualizar(event: any) {
    this.adminPedidosService.obtenerPedidos().subscribe({
      next: (respuesta) => {
        this.pedidos = respuesta;
        event.target.complete();
      },
      error: () => {
        event.target.complete();
        this.mostrarMensaje('No se pudieron actualizar los pedidos.');
      }
    });
  }

  // MARCAR COMO ENTREGADO
  async confirmarEntrega(pedido: PedidoAdmin) {

    const alerta = await this.alertController.create({
      header: 'Confirmar entrega',
      message: `¿Confirmas que el pedido #${pedido.pedidoID} fue entregado al cliente?`,
      buttons: [
        {
          text: 'Cancelar',
          role: 'cancel'
        },
        {
          text: 'Sí, entregar',
          handler: () => {
            this.marcarEntregado(pedido);
          }
        }
      ]
    });

    await alerta.present();
  }

  marcarEntregado(pedido: PedidoAdmin) {

    this.pedidoActualizando = pedido.pedidoID;

    this.adminPedidosService
      .marcarComoEntregado(pedido.pedidoID)
      .subscribe({
        next: (respuesta) => {
          pedido.estado = respuesta.estado;
          this.pedidoActualizando = null;
          this.mostrarMensaje('El pedido fue marcado como entregado.');
        },
        error: (error) => {
          console.error('Error al actualizar pedido:', error);

          this.pedidoActualizando = null;

          this.mostrarMensaje(
            error.error?.mensaje || 'No se pudo actualizar el pedido.'
          );
        }
      });
  }

  // MENSAJES
  async mostrarMensaje(mensaje: string) {
    const toast = await this.toastController.create({
      message: mensaje,
      duration: 2500,
      position: 'bottom'
    });

    await toast.present();
  }

  // FORMATO DE FECHA
  formatearFecha(fecha: string): string {
    return new Date(fecha).toLocaleString('es-MX', {
      dateStyle: 'short',
      timeStyle: 'short'
    });
  }
editarPedido(pedido: PedidoAdmin) {
  this.router.navigate(['/editarp'], {
    queryParams: {
      pedidoID: pedido.pedidoID
    }
  });
}
}
