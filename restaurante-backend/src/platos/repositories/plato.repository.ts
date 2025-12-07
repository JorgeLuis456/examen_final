
import { AppDataSource } from "../../data-source";
import { Plato } from "../entities/plato.entity";

export const getPlatoRepository = () => AppDataSource.getRepository(Plato);

