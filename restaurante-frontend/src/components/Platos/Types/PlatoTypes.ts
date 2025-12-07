export interface Categoria {
  id: number;
  nombre: string;
}

export interface Plato {
  id?: number;
  categoria: Categoria;
  nombre: string;
  descripcion?: string;
  precio: number;
  imagen?: string;
  disponible?: boolean;
  fecha_creado?: string;
  fecha_modificado?: string;
  creado_por?: number;
  modificado_por?: number;
}
