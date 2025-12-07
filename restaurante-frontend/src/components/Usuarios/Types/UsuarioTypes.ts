/*export interface Usuario {
  id?: number;
  rol_id: number;
  nombre: string;
  correo: string;
  password: string;
  estado?: "activo" | "inactivo";
  fecha_creado?: string;
  fecha_modificado?: string;
  creado_por?: number;
  modificado_por?: number;
}*/
export interface Rol {
  id: number;
  nombre: string;
}

export interface Usuario {
  id?: number;
  rol: Rol;  // <-- cambiamos de rol_id:number a objeto Rol
  nombre: string;
  correo: string;
  password: string;
  estado?: "activo" | "inactivo";
  fecha_creado?: string;
  fecha_modificado?: string;
  creado_por?: number;
  modificado_por?: number;
}

