
import { getPedidoRepository } from "../repositories/pedido.repository";
import { Pedido } from "../entities/pedido.entity";
import { getDetallePedidoRepository } from "../../detallePedidos/repositories/detallePedido.repository";

// Obtiene todos los pedidos con usuario y detalles
export const getPedidos = async () => {
  const repo = getPedidoRepository();
  return await repo.find({ relations: ["usuario", "detallePedidos"] });
};

// Crea un pedido
export const createPedido = async (data: Partial<Pedido> & { usuario_id: number }) => {
  const repo = getPedidoRepository();

  const pedido = repo.create({
    ...data,
    usuario: { id: data.usuario_id },
    subtotal: 0,
    total: 0,
    estado: data.estado ?? "pendiente",
    metodo_pago: data.metodo_pago ?? "efectivo",
  });

  return await repo.save(pedido);
};

// Actualiza un pedido existente
export const updatePedido = async (id: number, data: Partial<Pedido> & { usuario_id?: number }) => {
  const repo = getPedidoRepository();
  const pedido = await repo.findOne({ where: { id } });
  if (!pedido) throw new Error("Pedido no encontrado");

  repo.merge(pedido, {
    ...data,
    usuario: data.usuario_id ? { id: data.usuario_id } : undefined,
  });

  return await repo.save(pedido);
};

// Elimina un pedido
export const deletePedido = async (id: number) => {
  const repo = getPedidoRepository();
  const pedido = await repo.findOne({ where: { id } });
  if (!pedido) throw new Error("Pedido no encontrado");

  await repo.remove(pedido);
  return "Pedido eliminado correctamente";
};

// 🔥 Recalcula subtotal y total acumulando todos los detalles
export const recalcularTotales = async (pedidoId: number) => {
  const pedidoRepo = getPedidoRepository();
  const detalleRepo = getDetallePedidoRepository();

  const detalles = await detalleRepo.find({
    where: { pedido: { id: pedidoId } },
    relations: ["plato"],
  });

  const subtotal = detalles.reduce((acc, det) => {
    // Convertir subtotal a número explícitamente para evitar concatenaciones
    const subtotalDetalle = Number(det.subtotal ?? 0);
    return acc + subtotalDetalle;
  }, 0);

  const total = subtotal; // puedes agregar impuestos u otros cargos aquí

  const pedido = await pedidoRepo.findOne({ where: { id: pedidoId } });
  if (!pedido) throw new Error("Pedido no encontrado");

  pedido.subtotal = subtotal;
  pedido.total = total;

  return await pedidoRepo.save(pedido);
};
