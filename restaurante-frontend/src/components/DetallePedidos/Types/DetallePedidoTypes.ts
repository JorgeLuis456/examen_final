export interface Plato {
  id: number;
  nombre: string;
}

export interface Pedido {
  id: number;
  nombre: string;
}


export interface DetallePedido {
  id?: number;
  pedido: Pedido;
  plato: Plato;
  cantidad: number;
  subtotal: number;
  nota?: string;
  creado_por?: number;
  modificado_por?: number;
}
