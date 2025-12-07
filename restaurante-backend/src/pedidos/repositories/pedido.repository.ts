import { AppDataSource } from "../../data-source";
import { Pedido } from "../entities/pedido.entity";

export const getPedidoRepository = () => AppDataSource.getRepository(Pedido);
