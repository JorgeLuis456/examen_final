import { getCategoriaRepository } from "../repositories/categoria.repository";
import { Categoria } from "../entities/categoria.entity";

export const getCategorias = async () => {
    return await getCategoriaRepository().find();
};

export const createCategoria = async (data: Partial<Categoria>) => {
    const repo = getCategoriaRepository();
    const categoria = repo.create(data);
    return await repo.save(categoria);
};

export const updateCategoria = async (id: number, data: Partial<Categoria>) => {
    const repo = getCategoriaRepository();
    const categoria = await repo.findOneBy({ id });
    if (!categoria) throw new Error("Categoria no encontrada");
    repo.merge(categoria, data);
    return await repo.save(categoria);
};

export const deleteCategoria = async (id: number) => {
    const repo = getCategoriaRepository();
    const categoria = await repo.findOneBy({ id });
    if (!categoria) throw new Error("Categoria no encontrada");
    await repo.remove(categoria);
    return "Categoria eliminada correctamente";
};
