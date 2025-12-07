import { getRolRepository } from "../repositories/rol.repository";
import { Rol } from "../entities/rol.entity";

export const getRoles = async () => {
    return await getRolRepository().find();
};

export const createRol = async (data: Partial<Rol>) => {
    const repo = getRolRepository();
    const rol = repo.create(data);
    return await repo.save(rol);
};

export const updateRol = async (id: number, data: Partial<Rol>) => {
    const repo = getRolRepository();
    const rol = await repo.findOneBy({ id });
    if (!rol) throw new Error("Rol no encontrado");
    repo.merge(rol, data);
    return await repo.save(rol);
};

export const deleteRol = async (id: number) => {
    const repo = getRolRepository();
    const rol = await repo.findOneBy({ id });
    if (!rol) throw new Error("Rol no encontrado");
    await repo.remove(rol);
    return "Rol eliminado correctamente";
};
