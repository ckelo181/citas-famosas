import { Injectable } from '@angular/core';
import { DatabaseService } from './database';
import { ApiCitasService } from './api-citas';

export interface Cita {
  id: number;
  frase: string;
  autor: string;
}

@Injectable({
  providedIn: 'root'
})
export class CitasService {

  constructor(
    private databaseService: DatabaseService,
    private apiCitasService: ApiCitasService
  ) { }

  async inicializar(): Promise<void> {
    await this.databaseService.inicializarDB();
  }

  async obtenerCitas(): Promise<Cita[]> {
    return await this.databaseService.obtenerTodasLasCitas();
  }

  
  async obtenerCitaAleatoriaLocal(): Promise<Cita | null> {
    const citas = await this.obtenerCitas();
    if (citas.length === 0) return null;
    const indiceAleatorio = Math.floor(Math.random() * citas.length);
    return citas[indiceAleatorio];
  }

  
  async obtenerCitaAleatoriaAPI(): Promise<{ frase: string, autor: string } | null> {
    return await this.apiCitasService.obtenerCitaAleatoriaAPI();
  }

  
  async obtenerCitaAleatoria(): Promise<any> {
    try {
      
      const citaAPI = await this.obtenerCitaAleatoriaAPI();
      if (citaAPI) {
        return {
          id: 0, 
          frase: citaAPI.frase,
          autor: citaAPI.autor,
          esDeAPI: true 
        };
      }
    } catch (error) {
      console.log('API no disponible, usando citas locales');
    }

   
    return await this.obtenerCitaAleatoriaLocal();
  }

  async agregarCita(frase: string, autor: string): Promise<Cita> {
    return await this.databaseService.agregarCita(frase, autor);
  }

  async eliminarCita(id: number): Promise<boolean> {
    return await this.databaseService.eliminarCita(id);
  }

  async contarCitas(): Promise<number> {
    return await this.databaseService.contarCitas();
  }
}