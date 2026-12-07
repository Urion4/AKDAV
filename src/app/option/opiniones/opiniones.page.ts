
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

import {
  IonContent,
  IonIcon,
  IonTextarea,
  IonSpinner
} from '@ionic/angular';

import {
  OpinionService,
  OpinionRegistrada
} from '../../Services/Opinion.service';

import { PedidoHistorial } from '../../Services/Pedido.service';

@Component({
  selector: 'app-opiniones',
  templateUrl: './opiniones.page.html',
  styleUrls: ['./opiniones.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonContent,
    IonIcon,
    IonTextarea,
    IonSpinner,
    FormsModule
  ]
})
export class OpinionesPage {

  pedido: PedidoHistorial | null = null;

  calificacion = 0;
  comentario = '';

  enviando = false;
  mensajeError = '';
  mensajeExito = '';

  opinionRegistrada: OpinionRegistrada | null = null;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private opinionService: OpinionService
  ) {
    const pedidoState = this.router.getCurrentNavigation()?.extras.state?.['pedido'];

    this.pedido =
      pedidoState ||
      history.state?.pedido ||
      null;

    if (!this.pedido) {
      const pedidoID = Number(this.route.snapshot.queryParamMap.get('pedidoID'));

      if (pedidoID > 0) {
        // El pedido se recibirá desde Mis pedidos mediante navegación.
        this.mensajeError = 'No se recibió la información del pedido. Regresa a Mis pedidos y vuelve a intentarlo.';
      }
    }
  }

  obtenerFolio(): string {
    if (!this.pedido) return '';
    return 'AKD-' + this.pedido.pedidoID.toString().padStart(5, '0');
  }

  seleccionarCalificacion(valor: number) {
    if (valor >= 1 && valor <= 5) {
      this.calificacion = valor;
      this.mensajeError = '';
    }
  }

  enviarOpinion() {
    this.mensajeError = '';
    this.mensajeExito = '';

    if (!this.pedido) {
      this.mensajeError = 'No se encontró la información del pedido.';
      return;
    }

    if (this.pedido.estado.toLowerCase() !== 'entregado') {
      this.mensajeError = 'Solo puedes calificar pedidos entregados.';
      return;
    }

    if (this.calificacion < 1 || this.calificacion > 5) {
      this.mensajeError = 'Selecciona una calificación de 1 a 5 estrellas.';
      return;
    }

    this.enviando = true;

    this.opinionService.registrarOpinion({
      pedidoID: this.pedido.pedidoID,
      calificacion: this.calificacion,
      comentario: this.comentario.trim()
    }).subscribe({
      next: (respuesta) => {
        this.opinionRegistrada = respuesta;
        this.mensajeExito = respuesta.mensaje;
        this.enviando = false;
      },
      error: (error) => {
        this.enviando = false;

        this.mensajeError =
          error.error?.mensaje ||
          error.message ||
          'No fue posible registrar tu opinión. Intenta nuevamente.';
      }
    });
  }

  volverMisPedidos() {
    this.router.navigate(['/mis-pedidos']);
  }

  volverInicio() {
    this.router.navigate(['/home']);
  }
}