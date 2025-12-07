import { AppDataSource } from "../../data-source";

import { Rol } from "../entities/rol.entity";

export const getRolRepository = () => AppDataSource.getRepository(Rol);
