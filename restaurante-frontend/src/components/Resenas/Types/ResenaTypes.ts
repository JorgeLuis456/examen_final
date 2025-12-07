export interface Usuario {
  id: number;
  nombre: string;
}

export interface Plato {
  id: number;
  nombre: string;
}

export interface Resena {
  id?: number;
  usuario: Usuario;
  plato: Plato;
  puntuacion: number; // 1 a 5
  comentario?: string;
  creado_por?: number;
  modificado_por?: number;
}
