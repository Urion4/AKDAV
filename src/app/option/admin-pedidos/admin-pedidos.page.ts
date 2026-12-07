
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardTitle,
  IonButton,
  IonBadge,
  IonIcon,
  IonSpinner
} from '@ionic/angular/standalone';

import { addIcons } from 'ionicons';
import {
  receiptOutline,
  calendarOutline,
  checkmarkCircleOutline,
  refreshOutline,
  cubeOutline
} from 'ionicons/icons';

interface ProductoPedido {
  nombre: string;
  cantidad: number;
  subtotal: number;
}

interface Pedido {
  pedidoID: number;
  fechaPedido: Date;
  estado: string;
  productos: ProductoPedido[];
  total: number;
}

@Component({
  selector: 'app-admin-pedidos',
  standalone: true,
  templateUrl: './admin-pedidos.page.html',
  styleUrls: ['./admin-pedidos.page.scss'],
  imports: [
    CommonModule,
    FormsModule,
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    IonCard,
    IonCardContent,
    IonCardHeader,
    IonCardTitle,
    IonButton,
    IonBadge,
    IonIcon,
    IonSpinner
  ]
})
export class AdminPedidosPage implements OnInit {

  pedidos: Pedido[] = [
    {
      pedidoID: 127,
      fechaPedido: new Date(),
      estado: 'Pendiente',
      productos: [
        { nombre: 'Hamburguesa clásica', cantidad: 1, subtotal: 45 },
        { nombre: 'Tacos', cantidad: 1, subtotal: 35 }
      ],
      total: 80
    },
    {
      pedidoID: 128,
      fechaPedido: new Date(),
      estado: 'Entregado',
      productos: [
        { nombre: 'Ensalada', cantidad: 1, subtotal: 55 }
      ],
      total: 55
    }
  ];

  cargando = false;
  error = '';
  pedidoActualizando: number | null = null;

  constructor() {
    addIcons({
      receiptOutline,
      calendarOutline,
      checkmarkCircleOutline,
      refreshOutline,
      cubeOutline
    });
  }

  ngOnInit() {}

  get pedidosPorEntregar(): number {
    return this.pedidos.filter(
      pedido => pedido.estado !== 'Entregado'
    ).length;
  }

  formatearFecha(fecha: Date): string {
    return new Date(fecha).toLocaleString('es-MX');
  }

  actualizarPedidos() {
    this.error = '';
  }

  marcarComoEntregado(pedido: Pedido) {
    if (pedido.estado === 'Entregado') {
      return;
    }

    pedido.estado = 'Entregado';
  }
}