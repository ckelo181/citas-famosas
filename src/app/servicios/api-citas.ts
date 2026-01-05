import { Injectable } from '@angular/core';

export interface CitaAPI {
  _id: string;
  content: string;  
  author: string;   
  tags: string[];
  authorSlug: string;
  length: number;
}

@Injectable({
  providedIn: 'root'
})
export class ApiCitasService {

  private readonly API_URL = 'https://api.quotable.io/random';

  constructor() { }

  
   
  async obtenerCitaAleatoriaAPI(): Promise<{ frase: string, autor: string } | null> {
    try {
      const response = await fetch(this.API_URL);
      
      if (!response.ok) {
        throw new Error('Error al obtener cita de la API');
      }

      const data: CitaAPI = await response.json();
      
      return {
        frase: data.content,
        autor: data.author
      };
    } catch (error) {
      console.error('Error al obtener cita de API:', error);
      return null;
    }
  }

  
  async obtenerCitaPorCategoria(categoria: string): Promise<{ frase: string, autor: string } | null> {
    try {
      const url = `${this.API_URL}?tags=${categoria}`;
      const response = await fetch(url);
      
      if (!response.ok) {
        throw new Error('Error al obtener cita de la API');
      }

      const data: CitaAPI = await response.json();
      
      return {
        frase: data.content,
        autor: data.author
      };
    } catch (error) {
      console.error('Error al obtener cita de API:', error);
      return null;
    }
  }
}