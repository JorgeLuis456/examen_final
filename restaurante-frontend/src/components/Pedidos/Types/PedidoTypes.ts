export interface Usuario {
  id: number;
  nombre: string;
}

export interface Pedido {
  id?: number;
  usuario: Usuario;
  fecha_pedido?: string;
  hora_retiro?: string;
  subtotal: number;
  total: number;
  metodo_pago: "efectivo" | "qr" | "tarjeta";
  estado?: "pendiente" | "preparando" | "listo" | "entregado" | "cancelado";
  fecha_entrega?: string;
  creado_por?: number;
  modificado_por?: number;
}
