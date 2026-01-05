import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { IonHeader, IonToolbar, IonTitle, IonButtons, IonBackButton, IonContent, 
         IonButton, IonIcon, IonCard, IonCardHeader, IonCardTitle, IonCardContent, 
         IonItem, IonLabel, IonTextarea, IonInput, IonText, AlertController, LoadingController } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { close, add, save, trash, bookOutline } from 'ionicons/icons';

import { CitasService, Cita } from '../servicios/citas';

@Component({
  selector: 'app-gestion-citas',
  templateUrl: './gestion-citas.page.html',
  styleUrls: ['./gestion-citas.page.scss'],
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule, IonHeader, IonToolbar, IonTitle, 
            IonButtons, IonBackButton, IonContent, IonButton, IonIcon, IonCard, IonCardHeader, 
            IonCardTitle, IonCardContent, IonItem, IonLabel, IonTextarea, IonInput, IonText]
})
export class GestionCitasPage implements OnInit {
  citas: Cita[] = [];
  formularioCita: FormGroup;
  mostrarFormulario: boolean = false;

  constructor(
    private citasService: CitasService,
    private formBuilder: FormBuilder,
    private alertController: AlertController,
    private loadingController: LoadingController
  ) {
    addIcons({ close, add, save, trash, bookOutline });
    
    this.formularioCita = this.formBuilder.group({
      frase: ['', [Validators.required, Validators.minLength(5)]],
      autor: ['', [Validators.required, Validators.minLength(2)]]
    });
  }

  async ngOnInit() {
    await this.cargarCitas();
  }

  async ionViewWillEnter() {
    await this.cargarCitas();
  }

  async cargarCitas() {
    try {
      this.citas = await this.citasService.obtenerCitas();
    } catch (error) {
      console.error('Error al cargar citas:', error);
    }
  }

  toggleFormulario() {
    this.mostrarFormulario = !this.mostrarFormulario;
    if (!this.mostrarFormulario) {
      this.formularioCita.reset();
    }
  }

  async agregarCita() {
    if (this.formularioCita.valid) {
      const loading = await this.loadingController.create({
        message: 'Guardando cita...'
      });
      await loading.present();

      try {
        const { frase, autor } = this.formularioCita.value;
        await this.citasService.agregarCita(frase, autor);
        this.formularioCita.reset();
        await this.cargarCitas();
        this.mostrarFormulario = false;
        await this.mostrarMensaje('Éxito', 'Cita agregada correctamente');
      } catch (error) {
        console.error('Error al agregar cita:', error);
        await this.mostrarMensaje('Error', 'No se pudo agregar la cita');
      } finally {
        await loading.dismiss();
      }
    }
  }

  async confirmarEliminar(cita: Cita) {
    const alert = await this.alertController.create({
      header: 'Confirmar eliminación',
      message: `¿Estás seguro de que deseas eliminar la cita de ${cita.autor}?`,
      buttons: [
        {
          text: 'Cancelar',
          role: 'cancel'
        },
        {
          text: 'Eliminar',
          handler: () => {
            this.eliminarCita(cita.id);
          }
        }
      ]
    });

    await alert.present();
  }

  async eliminarCita(id: number) {
    const loading = await this.loadingController.create({
      message: 'Eliminando cita...'
    });
    await loading.present();

    try {
      const eliminada = await this.citasService.eliminarCita(id);
      if (eliminada) {
        await this.cargarCitas();
        await this.mostrarMensaje('Éxito', 'Cita eliminada correctamente');
      }
    } catch (error) {
      console.error('Error al eliminar cita:', error);
      await this.mostrarMensaje('Error', 'No se pudo eliminar la cita');
    } finally {
      await loading.dismiss();
    }
  }

  async mostrarMensaje(titulo: string, mensaje: string) {
    const alert = await this.alertController.create({
      header: titulo,
      message: mensaje,
      buttons: ['OK']
    });
    await alert.present();
  }

  get frase() {
    return this.formularioCita.get('frase');
  }

  get autor() {
    return this.formularioCita.get('autor');
  }
}