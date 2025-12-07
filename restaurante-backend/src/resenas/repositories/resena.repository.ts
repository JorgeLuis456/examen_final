import { AppDataSource } from "../../data-source";
import { Resena } from "../entities/resena.entity";

export const getResenaRepository = () => AppDataSource.getRepository(Resena);
