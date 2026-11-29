
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import {
  ToastController
} from '@ionic/angular';

import { Router } from '@angular/router';

import { addIcons } from 'ionicons';

import {
  arrowBackOutline,
  cartOutline,
  alertCircleOutline,
  restaurantOutline,
  cubeOutline,
  createOutline,
  saveOutline,
  closeOutline,
  informationCircleOutline
} from 'ionicons/icons';

@Component({
  selector: 'app-editarp',
  templateUrl: './editarp.page.html',
  styleUrls: ['./editarp.page.scss'],

  standalone: true,

  imports: [
    CommonModule,
    FormsModule
  ]
})

export class EditarpPage {

  // =================================
  // DATOS DEL PRODUCTO
  // =================================

  nombre: string = 'Hamburguesa clásica';

  precio: number = 45;

  categoria: string = 'Comida';

  descripcion: string =
    'Carne, queso, lechuga y tomate. Preparada al momento para tu descanso.';

  stock: number = -2;

  noDisponible: boolean = true;


  constructor(
    private router: Router,
    private toastController: ToastController
  ) {

    addIcons({
      arrowBackOutline,
      cartOutline,
      alertCircleOutline,
      restaurantOutline,
      cubeOutline,
      createOutline,
      saveOutline,
      closeOutline,
      informationCircleOutline
    });

  }



  formularioValido(): boolean {

    const nombreValido =
      typeof this.nombre === 'string' &&
      this.nombre.trim().length > 0;

    const precioValido =
      Number.isFinite(Number(this.precio)) &&
      Number(this.precio) > 0;

    const categoriaValida =
      typeof this.categoria === 'string' &&
      this.categoria.trim().length > 0;

    const stockValido =
      this.stock !== null &&
      this.stock !== undefined &&
      this.stock !== '' as any &&
      Number.isFinite(Number(this.stock)) &&
      Number.isInteger(Number(this.stock)) &&
      Number(this.stock) >= 0;

    return (
      nombreValido &&
      precioValido &&
      categoriaValida &&
      stockValido
    );

  }


  
  async guardar(): Promise<void> {

    // Comprobar que los datos sean correctos

    if (!this.formularioValido()) {

      await this.mostrarMensaje(
        'Revisa los datos. Verifica el precio y el stock.',
        'warning'
      );

      return;
    }


    // Crear objeto actualizado

    const productoActualizado = {

      nombre: this.nombre.trim(),

      precio: Number(this.precio),

      categoria: this.categoria,

      descripcion: this.descripcion.trim(),

      stock: Number(this.stock),

      disponible:
        !this.noDisponible && Number(this.stock) > 0

    };


    // Mostrar información en consola

    console.log(
      'Producto actualizado:',
      productoActualizado
    );


    // Confirmar actualización

    await this.mostrarMensaje(
      'Cambios validados correctamente',
      'success'
    );

  }


  async mostrarMensaje(
    mensaje: string,
    color: 'success' | 'warning' | 'danger'
  ): Promise<void> {

    const toast = await this.toastController.create({

      message: mensaje,

      duration: 2500,

      position: 'bottom',

      color: color,

      buttons: [
        {
          text: 'OK',
          role: 'cancel'
        }
      ]

    });

    await toast.present();

  }


  volver(): void {

    this.router.navigate(['/menu']);

  }

}

