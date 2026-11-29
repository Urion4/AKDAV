
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonButtons,
  IonButton,
  IonMenuButton,
  IonContent,
  IonIcon,
  IonCard,
  IonCardContent,
  IonInput,
  AlertController
} from '@ionic/angular';

import { addIcons } from 'ionicons';
import {
  cartOutline,
  informationCircleOutline
} from 'ionicons/icons';

interface ItemPedido {
  cantidad: number;
  nombre: string;
  precio: number;
}

type EstadoPedido =
  | 'En preparación'
  | 'Listo'
  | 'En camino'
  | 'Entregado';

@Component({
  selector: 'app-cocina',
  standalone: true,
  templateUrl: './cocina.page.html',
  styleUrls: ['./cocina.page.scss'],
  imports: [
    CommonModule,
    FormsModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonButtons,
    IonButton,
    IonMenuButton,
    IonContent,
    IonIcon,
    IonCard,
    IonCardContent,
    IonInput
  ],
})
export class CocinaPage {

  // ESTADÍSTICAS DE PEDIDOS
  preparando = 1;
  listos = 0;
  enCamino = 0;

  // INFORMACIÓN DEL PEDIDO
  pedido: {
    folio: string;
    cliente: string;
    ubicacion: string;
    estado: EstadoPedido;
    recibido: string;
    salida: string;
    items: ItemPedido[];
  } = {
    folio: 'AKD-00127',
    cliente: 'Andrea López',
    ubicacion: 'Edificio B · Salón 204 (ejemplo)',
    estado: 'En preparación',
    recibido: '10:24',
    salida: '10:40',
    items: [
      {
        cantidad: 1,
        nombre: 'Hamburguesa clásica',
        precio: 45
      },
      {
        cantidad: 1,
        nombre: 'Tacos',
        precio: 35
      }
    ]
  };

  // INFORMACIÓN DEL EFECTIVO
  efectivoPrevisto = 100;
  efectivoRecibido: number | null = null;

  pagoRegistrado = false;
  mensajePago = '';

  constructor(private alertController: AlertController) {
    addIcons({
      cartOutline,
      informationCircleOutline
    });
  }

  // CALCULAR TOTAL DEL PEDIDO
  get total(): number {
    return this.pedido.items.reduce(
      (suma, item) => suma + item.cantidad * item.precio,
      0
    );
  }

  // CALCULAR CAMBIO
  get cambio(): number {
    const efectivo = this.efectivoRecibido ?? this.efectivoPrevisto;

    return Math.max(efectivo - this.total, 0);
  }

  // VALIDAR SI SE PUEDE REGISTRAR EL PAGO
  get puedeRegistrar(): boolean {
    return (
      !this.pagoRegistrado &&
      this.efectivoRecibido !== null &&
      Number.isFinite(this.efectivoRecibido) &&
      this.efectivoRecibido >= this.total
    );
  }

  // VALIDAR BOTÓN MARCAR LISTO
  get puedeMarcarListo(): boolean {
    return this.pedido.estado === 'En preparación';
  }

  // VALIDAR BOTÓN EN CAMINO
  get puedeEnviar(): boolean {
    return this.pedido.estado === 'Listo';
  }

  // CAMBIAR PEDIDO A LISTO
  async marcarListo() {

    if (!this.puedeMarcarListo) {
      return;
    }

    this.preparando = Math.max(this.preparando - 1, 0);
    this.listos++;

    this.pedido.estado = 'Listo';

    await this.mostrarAlerta(
      'Pedido listo',
      `El pedido ${this.pedido.folio} está preparado y listo para entregar.`
    );
  }

  // ENVIAR PEDIDO
  async enCaminoClick() {

    if (!this.puedeEnviar) {
      return;
    }

    this.listos = Math.max(this.listos - 1, 0);
    this.enCamino++;

    this.pedido.estado = 'En camino';

    await this.mostrarAlerta(
      'Pedido en camino',
      `El pedido ${this.pedido.folio} salió de cocina y se dirige al salón indicado.`
    );
  }

  // REGISTRAR EFECTIVO
  async registrarEfectivo() {

    if (this.pagoRegistrado) {
      return;
    }

    if (!this.puedeRegistrar) {
      await this.mostrarAlerta(
        'Pago incompleto',
        'El efectivo recibido debe ser igual o mayor al total del pedido.'
      );
      return;
    }

    this.pagoRegistrado = true;

    this.mensajePago =
      `Pago recibido correctamente. Cambio entregado: $${this.cambio.toFixed(2)}.`;

    await this.mostrarAlerta(
      'Pago registrado',
      `Se recibió $${this.efectivoRecibido!.toFixed(2)}.\n` +
      `Total del pedido: $${this.total.toFixed(2)}.\n` +
      `Cambio entregado: $${this.cambio.toFixed(2)}.\n\n` +
      'Saldo pendiente: $0.00'
    );

    console.log('Pago registrado:', {
      pedido: this.pedido.folio,
      total: this.total,
      efectivoRecibido: this.efectivoRecibido,
      cambio: this.cambio,
      estadoPago: 'Pagado'
    });
  }

  // MOSTRAR MENSAJES
  async mostrarAlerta(titulo: string, mensaje: string) {

    const alerta = await this.alertController.create({
      header: titulo,
      message: mensaje,
      buttons: ['Aceptar']
    });

    await alerta.present();
  }

}
