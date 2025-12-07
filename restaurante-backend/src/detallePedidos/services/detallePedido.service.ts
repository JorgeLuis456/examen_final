
import { getDetallePedidoRepository } from "../repositories/detallePedido.repository";
import { DetallePedido } from "../entities/detallePedido.entity";
import { recalcularTotales } from "../../pedidos/services/pedido.service";
import { getPlatoRepository } from "../../platos/repositories/plato.repository";

// Obtiene todos los detalles de pedidos con pedido y plato
export const getDetallePedidos = async () => {
  const repo = getDetallePedidoRepository();
  return await repo.find({ relations: ["pedido", "plato"] });
};

// Crea un detalle de pedido asegurando subtotal y relaciones
export const createDetallePedido = async (
  data: Partial<DetallePedido> & { pedido_id: number; plato_id: number }
) => {
  const repo = getDetallePedidoRepository();
  const platoRepo = getPlatoRepository();

  const plato = await platoRepo.findOne({ where: { id: data.plato_id } });
  if (!plato) throw new Error("Plato no encontrado");

  // Convertir a número explícitamente
  const cantidad = Number(data.cantidad ?? 1);
  const precio = Number(plato.precio);
  const subtotal = cantidad * precio;

  const detalle = repo.create({
    ...data,
    pedido: { id: data.pedido_id },
    plato: { id: data.plato_id },
    cantidad,
    subtotal,
  });

  const savedDetalle = await repo.save(detalle);

  // Recalcular totales del pedido
  await recalcularTotales(data.pedido_id);

  return savedDetalle;
};

// Actualiza un detalle de pedido existente
export const updateDetallePedido = async (
  id: number,
  data: Partial<DetallePedido> & { pedido_id?: number; plato_id?: number }
) => {
  const repo = getDetallePedidoRepository();
  const platoRepo = getPlatoRepository();

  const detalle = await repo.findOne({ where: { id }, relations: ["plato", "pedido"] });
  if (!detalle) throw new Error("Detalle de pedido no encontrado");

  let subtotal = Number(detalle.subtotal);

  if (data.plato_id || data.cantidad) {
    const platoId = data.plato_id ?? detalle.plato.id;
    const plato = await platoRepo.findOne({ where: { id: platoId } });
    if (!plato) throw new Error("Plato no encontrado");

    const cantidad = Number(data.cantidad ?? detalle.cantidad);
    const precio = Number(plato.precio);
    subtotal = cantidad * precio;
  }

  repo.merge(detalle, {
    ...data,
    cantidad: data.cantidad ?? detalle.cantidad,
    subtotal,
    pedido: data.pedido_id ? { id: data.pedido_id } : undefined,
    plato: data.plato_id ? { id: data.plato_id } : undefined,
  });

  const savedDetalle = await repo.save(detalle);

  // Recalcular totales del pedido
  const pedidoId = data.pedido_id ?? detalle.pedido.id;
  await recalcularTotales(pedidoId);

  return savedDetalle;
};

// Elimina un detalle de pedido
export const deleteDetallePedido = async (id: number) => {
  const repo = getDetallePedidoRepository();
  const detalle = await repo.findOne({ where: { id }, relations: ["pedido"] });
  if (!detalle) throw new Error("Detalle de pedido no encontrado");

  const pedidoId = detalle.pedido.id;

  await repo.remove(detalle);

  // Recalcular totales del pedido
  await recalcularTotales(pedidoId);

  return "Detalle de pedido eliminado correctamente";
};

