
import { AppDataSource } from "../../data-source";
import { Usuario } from "../entities/usuario.entity";

export const getUsuarioRepository = () => AppDataSource.getRepository(Usuario);
