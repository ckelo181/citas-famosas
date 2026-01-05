import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonHeader, IonToolbar, IonTitle, IonButtons, IonBackButton, IonContent, 
         IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonList, IonItem, 
         IonIcon, IonLabel, IonToggle } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { trash, informationCircle } from 'ionicons/icons';

import { ConfiguracionService } from '../servicios/configuracion';

@Component({
  selector: 'app-configuracion',
  templateUrl: './configuracion.page.html',
  styleUrls: ['./configuracion.page.scss'],
  standalone: true,
  imports: [CommonModule, FormsModule, IonHeader, IonToolbar, IonTitle, IonButtons, 
            IonBackButton, IonContent, IonCard, IonCardHeader, IonCardTitle, IonCardContent, 
            IonList, IonItem, IonIcon, IonLabel, IonToggle]
})
export class ConfiguracionPage implements OnInit {
  permitirBorrar: boolean = false;

  constructor(private configuracionService: ConfiguracionService) {
    addIcons({ trash, informationCircle });
  }

  async ngOnInit() {
    await this.cargarConfiguracion();
  }

  async cargarConfiguracion() {
    this.permitirBorrar = await this.configuracionService.getPermitirBorrarEnInicio();
  }

  async cambiarConfiguracionBorrar(event: any) {
    this.permitirBorrar = event.detail.checked;
    await this.configuracionService.setPermitirBorrarEnInicio(this.permitirBorrar);
  }
}