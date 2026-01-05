import { Injectable } from '@angular/core';
import { CapacitorSQLite, SQLiteConnection, SQLiteDBConnection } from '@capacitor-community/sqlite';
import { Capacitor } from '@capacitor/core';

@Injectable({
  providedIn: 'root'
})
export class DatabaseService {
  private sqlite: SQLiteConnection;
  private db!: SQLiteDBConnection;
  private isInitialized = false;

  constructor() {
    this.sqlite = new SQLiteConnection(CapacitorSQLite);
  }

  async inicializarDB(): Promise<void> {
    if (this.isInitialized) return;

    try {
      if (Capacitor.getPlatform() === 'web') {
        await this.sqlite.initWebStore();
      }

      this.db = await this.sqlite.createConnection(
        'citasdb',
        false,
        'no-encryption',
        1,
        false
      );

      await this.db.open();

      const createTableQuery = `
        CREATE TABLE IF NOT EXISTS citas (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          frase TEXT NOT NULL,
          autor TEXT NOT NULL
        );
      `;

      await this.db.execute(createTableQuery);

      const count = await this.db.query('SELECT COUNT(*) as total FROM citas;');
      if (count.values && count.values[0].total === 0) {
        await this.insertarDatosIniciales();
      }

      this.isInitialized = true;
      console.log('✅ Base de datos inicializada correctamente');

    } catch (error) {
      console.error('❌ Error al inicializar la base de datos:', error);
      throw error;
    }
  }

  private async insertarDatosIniciales(): Promise<void> {
    const citasIniciales = [
      { frase: 'La vida es aquello que te va sucediendo mientras te empeñas en hacer otros planes', autor: 'John Lennon' },
      { frase: 'El éxito es la suma de pequeños esfuerzos repetidos día tras día', autor: 'Robert Collier' },
      { frase: 'No cuentes los días, haz que los días cuenten', autor: 'Muhammad Ali' },
      { frase: 'La única forma de hacer un gran trabajo es amar lo que haces', autor: 'Steve Jobs' },
      { frase: 'El futuro pertenece a quienes creen en la belleza de sus sueños', autor: 'Eleanor Roosevelt' }
    ];

    for (const cita of citasIniciales) {
      await this.db.run(
        'INSERT INTO citas (frase, autor) VALUES (?, ?);',
        [cita.frase, cita.autor]
      );
    }
    console.log('✅ Datos iniciales insertados');
  }

  async obtenerTodasLasCitas(): Promise<any[]> {
    const result = await this.db.query('SELECT * FROM citas ORDER BY id DESC;');
    return result.values || [];
  }

  async obtenerCitaPorId(id: number): Promise<any> {
    const result = await this.db.query('SELECT * FROM citas WHERE id = ?;', [id]);
    return result.values && result.values.length > 0 ? result.values[0] : null;
  }

  async agregarCita(frase: string, autor: string): Promise<any> {
    const result = await this.db.run(
      'INSERT INTO citas (frase, autor) VALUES (?, ?);',
      [frase, autor]
    );
    
    if (result.changes && result.changes.lastId) {
      return this.obtenerCitaPorId(result.changes.lastId);
    }
    return null;
  }

  async eliminarCita(id: number): Promise<boolean> {
    const result = await this.db.run('DELETE FROM citas WHERE id = ?;', [id]);
    return result.changes !== undefined && result.changes.changes! > 0;
  }

  async contarCitas(): Promise<number> {
    const result = await this.db.query('SELECT COUNT(*) as total FROM citas;');
    return result.values ? result.values[0].total : 0;
  }
}