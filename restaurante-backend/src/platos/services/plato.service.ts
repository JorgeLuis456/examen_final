
import { getPlatoRepository } from "../repositories/plato.repository";
import { Plato } from "../entities/plato.entity";

export const getPlatos = async () => {
    const repo = getPlatoRepository();
    return await repo.find({ relations: ["categoria", "detalles", "resenas"] });
};

export const createPlato = async (data: Partial<Plato>) => {
    const repo = getPlatoRepository();

    // Validar que se envíe categoria_id
    if (!data.categoria || !data.categoria.id) {
        throw new Error("Debe especificar la categoría del plato");
    }

    const plato = repo.create(data);
    return await repo.save(plato);
};

export const updatePlato = async (id: number, data: Partial<Plato>) => {
    const repo = getPlatoRepository();
    const plato = await repo.findOne({ where: { id } });
    if (!plato) throw new Error("Plato no encontrado");
    repo.merge(plato, data);
    return await repo.save(plato);
};

export const deletePlato = async (id: number) => {
    const repo = getPlatoRepository();
    const plato = await repo.findOne({ where: { id } });
    if (!plato) throw new Error("Plato no encontrado");
    await repo.remove(plato);
    return "Plato eliminado correctamente";
};


