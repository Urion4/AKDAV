
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonButtons,
  IonButton,
  IonContent,
  IonIcon,
  IonCard,
  IonCardContent
} from '@ionic/angular';

import { addIcons } from 'ionicons';

import {
  arrowBackOutline,
  cartOutline,
  checkmarkCircleOutline,
  restaurantOutline,
  cubeOutline,
  flagOutline,
  informationCircleOutline
} from 'ionicons/icons';

interface ItemPedido {
  cantidad: number;
  nombre: string;
  precio: number;
}

@Component({
  selector: 'app-pedido',
  standalone: true,
  templateUrl: './pedido.page.html',
  styleUrls: ['./pedido.page.scss'],
  imports: [
    CommonModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonButtons,
    IonButton,
    IonContent,
    IonIcon,
    IonCard,
    IonCardContent
  ]
})

export class PedidoPage {

  pedido = {
    folio: 'AKD-00127',
    cliente: 'Andrea López',
    ubicacion: 'Edificio B / Salón 204',

    horaInicio: '10:40',
    horaFin: '10:50',

    recibido: '10:24',
    horaSalida: '10:40',

    efectivoPrevisto: 100,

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
    ] as ItemPedido[]
  };

  constructor() {
    addIcons({
      arrowBackOutline,
      cartOutline,
      checkmarkCircleOutline,
      restaurantOutline,
      cubeOutline,
      flagOutline,
      informationCircleOutline
    });
  }

  get total(): number {
    return this.pedido.items.reduce(
      (suma, item) => suma + item.cantidad * item.precio,
      0
    );
  }

  get cambio(): number {
    return Math.max(this.pedido.efectivoPrevisto - this.total, 0);
  }

}
