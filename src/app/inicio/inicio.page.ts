import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonHeader, IonToolbar, IonTitle, IonButtons, IonButton, IonIcon, 
         IonContent, IonSpinner, IonCard, IonCardHeader, IonCardContent,
         IonBadge } from '@ionic/angular/standalone';
import { RouterLink } from '@angular/router';
import { addIcons } from 'ionicons';
import { list, settings, chatboxEllipses, refresh, trash, cloudOutline, phonePortraitOutline, informationCircle } from 'ionicons/icons';

import { CitasService, Cita } from '../servicios/citas';
import { ConfiguracionService } from '../servicios/configuracion';

@Component({
  selector: 'app-inicio',
  templateUrl: './inicio.page.html',
  styleUrls: ['./inicio.page.scss'],
  standalone: true,
  imports: [CommonModule, FormsModule, IonHeader, IonToolbar, IonTitle, IonButtons, 
            IonButton, IonIcon, IonContent, IonSpinner, IonCard, IonCardHeader, 
            IonCardContent, RouterLink, IonBadge]
})
export class InicioPage implements OnInit {
  citaActual: any = null; 
  permiteBorrar: boolean = false;
  cargando: boolean = true;

  constructor(
    private citasService: CitasService,
    private configuracionService: ConfiguracionService
  ) {
    addIcons({list,settings,chatboxEllipses,cloudOutline,phonePortraitOutline,refresh,trash,informationCircle});
  }

  async ngOnInit() {
    await this.inicializar();
  }

  async ionViewWillEnter() {
    this.permiteBorrar = await this.configuracionService.getPermitirBorrarEnInicio();
    await this.cargarCitaAleatoria();
  }

  async inicializar() {
    try {
      await this.citasService.inicializar();
      await this.cargarCitaAleatoria();
      this.permiteBorrar = await this.configuracionService.getPermitirBorrarEnInicio();
    } catch (error) {
      console.error('Error al inicializar:', error);
    } finally {
      this.cargando = false;
    }
  }

  async cargarCitaAleatoria() {
    try {
      this.cargando = true;
      this.citaActual = await this.citasService.obtenerCitaAleatoria();
    } catch (error) {
      console.error('Error al cargar cita:', error);
    } finally {
      this.cargando = false;
    }
  }

  async obtenerNuevaCita() {
    await this.cargarCitaAleatoria();
  }

  async eliminarCitaActual() {
    
    if (this.citaActual && this.permiteBorrar && !this.citaActual.esDeAPI) {
      try {
        const eliminada = await this.citasService.eliminarCita(this.citaActual.id);
        if (eliminada) {
          await this.cargarCitaAleatoria();
        }
      } catch (error) {
        console.error('Error al eliminar cita:', error);
      }
    }
  }

  
  esDeAPI(): boolean {
    return this.citaActual?.esDeAPI === true;
  }
}