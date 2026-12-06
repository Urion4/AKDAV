
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonMenu,
  IonIcon,
  IonList,
  IonMenuToggle,
  IonItem,
  IonLabel,
  IonButton,
  IonCard,
  IonCardContent,
  IonButtons,
  IonMenuButton,
  IonSearchbar
} from '@ionic/angular';
import { IonSpinner } from '@ionic/angular';
import { addIcons } from 'ionicons';

import {
  restaurantOutline,
  cartOutline,
  homeOutline,
  personOutline,
  settingsOutline,
  receiptOutline,
  logOutOutline,
  addOutline
} from 'ionicons/icons';

import { Router } from '@angular/router';

import {
  Producto,
  ProductoService
} from '../../Services/producto.service';

import { AuthService } from '../../Services/auth.service';

addIcons({
  restaurantOutline,
  cartOutline,
  homeOutline,
  personOutline,
  settingsOutline,
  receiptOutline,
  logOutOutline,
  addOutline
});

interface Categoria {
  nombre: string;
  icono: string;
}

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  imports: [
    CommonModule,
    FormsModule,
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    IonMenu,
    IonIcon,
    IonList,
    IonMenuToggle,
    IonItem,
    IonLabel,
    IonButton,
    IonCard,
    IonCardContent,
    IonButtons,
    IonMenuButton,
    IonSearchbar,
    IonSpinner
  ]
})
export class HomePage implements OnInit {

  productos: Producto[] = [];
  esAdministradorCafeteria: boolean = false;

  textoBusqueda: string = '';

  categoriaSeleccionada: string = 'Todos';

  cargando: boolean = false;

  errorCarga: boolean = false;

  categorias: Categoria[] = [
    { nombre: 'Todos', icono: '🍽️' },
    { nombre: 'Desayunos', icono: '🍳' },
    { nombre: 'Comidas', icono: '🍔' },
    { nombre: 'Bebidas', icono: '🥤' },
    { nombre: 'Snacks', icono: '🍟' },
    { nombre: 'Postres', icono: '🍰' }
  ];

  constructor(
    private router: Router,
    private productoService: ProductoService,
    private authService: AuthService
  ) {}

  ngOnInit() {
     this.verificarRol();
     this.cargarProductos();
  }
// VERIFICAR SI EL USUARIO ES ADMINISTRADOR DE CAFETERÍA
verificarRol() {

  const usuarioGuardado = sessionStorage.getItem('usuario');

  if (!usuarioGuardado) {
    this.esAdministradorCafeteria = false;
    return;
  }

  try {

    const usuario = JSON.parse(usuarioGuardado);

    const rol = String(usuario.rol || '')
      .trim()
      .toLowerCase();

    this.esAdministradorCafeteria =
      rol === 'administrador de cafeteria' ||
      Number(usuario.rolID) === 5;

  } catch (error) {

    console.error('Error al verificar el rol:', error);
    this.esAdministradorCafeteria = false;

  }
}
  // CONSULTAR PRODUCTOS DE LA API
  cargarProductos() {

    this.cargando = true;
    this.errorCarga = false;

    this.productoService.obtenerProductos().subscribe({

      next: (respuesta: Producto[]) => {

        this.productos = respuesta;

        this.cargando = false;

      },

      error: (error) => {

        console.error('Error al cargar productos:', error);

        this.errorCarga = true;
        this.cargando = false;

      }

    });

  }

  // PRODUCTOS FILTRADOS POR BÚSQUEDA Y CATEGORÍA
  get productosFiltrados(): Producto[] {

    let resultado = this.productos.filter(
      producto => producto.disponible
    );

    // FILTRO POR CATEGORÍA
    if (this.categoriaSeleccionada !== 'Todos') {

      resultado = resultado.filter(
        producto =>
          producto.categoria.toLowerCase() ===
          this.categoriaSeleccionada.toLowerCase()
      );

    }

    // FILTRO POR TEXTO
    const busqueda = this.textoBusqueda
      .trim()
      .toLowerCase();

    if (busqueda) {

      resultado = resultado.filter(producto =>

        producto.nombre.toLowerCase().includes(busqueda) ||

        (producto.descripcion || '')
          .toLowerCase()
          .includes(busqueda) ||

        producto.categoria.toLowerCase().includes(busqueda) ||

        producto.cafeteria.toLowerCase().includes(busqueda)

      );

    }

    return resultado;

  }

  // SELECCIONAR CATEGORÍA
  seleccionarCategoria(nombre: string) {

    this.categoriaSeleccionada = nombre;

  }

  // MOSTRAR TODOS LOS PRODUCTOS
  mostrarTodos() {

    this.categoriaSeleccionada = 'Todos';
    this.textoBusqueda = '';

  }

  // ICONO SEGÚN CATEGORÍA
  obtenerIconoCategoria(categoria: string): string {

    switch (categoria.toLowerCase()) {

      case 'desayunos':
        return '🍳';

      case 'comidas':
        return '🍔';

      case 'bebidas':
        return '🥤';

      case 'snacks':
        return '🍟';

      case 'postres':
        return '🍰';

      default:
        return '🍽️';

    }

  }

  // CERRAR SESIÓN
  cerrarSesion() {

    this.authService.cerrarSesion();

    this.router.navigateByUrl('/login', {
      replaceUrl: true
    });

  }

  // NAVEGACIÓN
  configuracion() {

    this.router.navigateByUrl('/config', {
      replaceUrl: true
    });

  }

  carrito() {

    this.router.navigateByUrl('/carrito', {
      replaceUrl: true
    });

  }

  mispedidos() {

    this.router.navigateByUrl('/mis-pedidos', {
      replaceUrl: true
    });

  }

  perfil() {

    this.router.navigateByUrl('/perfil', {
      replaceUrl: true
    });

  }
  // ABRIR DETALLES DEL PRODUCTO
verDetalles(producto: Producto) {

  this.router.navigate(['/detalles'], {
    queryParams: {
      productoId: producto.productoID
    }
  });

}
// ABRIR ADMINISTRACIÓN DE PEDIDOS
administrarPedidos() {

  this.router.navigateByUrl('/admin-pedidos');

}
}
