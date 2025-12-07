import { AppDataSource } from "../../data-source";
import { Categoria } from "../entities/categoria.entity";

export const getCategoriaRepository = () => AppDataSource.getRepository(Categoria);
