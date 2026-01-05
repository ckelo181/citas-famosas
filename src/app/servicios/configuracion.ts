import { Injectable } from '@angular/core';
import { Preferences } from '@capacitor/preferences';

@Injectable({
  providedIn: 'root'
})
export class ConfiguracionService {
  private readonly KEY_BORRAR_INICIO = 'permitirBorrarEnInicio';

  constructor() { }

  async getPermitirBorrarEnInicio(): Promise<boolean> {
    const { value } = await Preferences.get({ key: this.KEY_BORRAR_INICIO });
    return value === 'true';
  }

  async setPermitirBorrarEnInicio(valor: boolean): Promise<void> {
    await Preferences.set({
      key: this.KEY_BORRAR_INICIO,
      value: valor.toString()
    });
  }
}