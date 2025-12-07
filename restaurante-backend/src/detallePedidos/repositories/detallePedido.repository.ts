import { AppDataSource } from "../../data-source";
import { DetallePedido } from "../entities/detallePedido.entity";

export const getDetallePedidoRepository = () => AppDataSource.getRepository(DetallePedido);