import { Component } from '@angular/core';
import { IonContent, IonIcon, IonButton, IonText } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { heartOutline } from 'ionicons/icons';

@Component({
  selector: 'app-gracias',
  standalone: true,
  imports: [IonContent, IonIcon, IonButton, IonText],
  template: `
    <ion-content class="ion-padding ion-text-center" [fullscreen]="true">
      <div class="contenedor-gracias">
        <!-- Aquí puedes colocar el logo de akdav -->
        <div class="logo-placeholder">akdav</div>
        
        <ion-icon name="heart-outline" class="icono-corazon" color="success"></ion-icon>
        
        <h2>¡Gracias por tu opinión!</h2>
        
        <div class="tarjeta-info">
          <ion-text>
            <p>Opinión enviada · Estado de confirmación de ejemplo.</p>
          </ion-text>
        </div>

        <ion-text class="texto-gris">
          <p>Tu experiencia nos ayuda a mejorar el servicio de la cafetería. Gracias por dedicarle un momento.</p>
        </ion-text>

        <div class="caja-voluntaria">
          <h4>Tu participación es voluntaria</h4>
          <p>El análisis se hará de forma anonimizada. No cambia tu pedido ni el servicio que recibes.</p>
        </div>

        <ion-button expand="block" class="btn-accion" routerLink="/home">
          Volver al inicio
        </ion-button>
        <ion-button expand="block" fill="clear" class="btn-secundario" routerLink="/pedidos">
          Ver mis pedidos
        </ion-button>
      </div>
    </ion-content>
  `,
  styles: [`
    ion-content { --background: #fef9e7; }
    .contenedor-gracias { display: flex; flex-direction: column; align-items: center; justify-content: center; height: 100%; padding: 20px; }
    .logo-placeholder { font-size: 2rem; font-weight: bold; color: #d32f2f; margin-bottom: 20px; }
    .icono-corazon { font-size: 4rem; margin: 10px 0; }
    h2 { color: #333; margin-bottom: 20px; }
    .tarjeta-info { background: #e8f5e9; padding: 15px; border-radius: 10px; width: 100%; margin-bottom: 20px; color: #2e7d32; }
    .texto-gris { color: #666; font-size: 0.9rem; margin-bottom: 20px; }
    .caja-voluntaria { background: #fff; padding: 15px; border-radius: 10px; width: 100%; text-align: left; margin-bottom: 30px; box-shadow: 0 2px 5px rgba(0,0,0,0.05); }
    .caja-voluntaria h4 { margin: 0 0 5px 0; color: #333; }
    .caja-voluntaria p { margin: 0; font-size: 0.8rem; color: #888; }
    .btn-accion { --background: #d32f2f; --border-radius: 25px; width: 100%; margin-bottom: 10px; }
    .btn-secundario { --color: #d32f2f; width: 100%; }
  `]
})
export class GraciasPage {
  constructor() {
    addIcons({ heartOutline });
  }
}