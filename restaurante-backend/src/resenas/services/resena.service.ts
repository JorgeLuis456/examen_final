
import { getResenaRepository } from "../repositories/resena.repository";
import { Resena } from "../entities/resena.entity";

export const getResenas = async () => {
  const repo = getResenaRepository();
  return await repo.find({ relations: ["usuario", "plato"] });
};

export const createResena = async (data: Partial<Resena>) => {
  const repo = getResenaRepository();
  const resena = repo.create({
    ...data,
    usuario: { id: data.usuario?.id }, // asignar relación correctamente
    plato: { id: data.plato?.id },
  });
  return await repo.save(resena);
};

export const updateResena = async (id: number, data: Partial<Resena>) => {
  const repo = getResenaRepository();
  const resena = await repo.findOne({ where: { id } });
  if (!resena) throw new Error("Reseña no encontrada");
  repo.merge(resena, {
    ...data,
    usuario: data.usuario ? { id: data.usuario.id } : undefined,
    plato: data.plato ? { id: data.plato.id } : undefined,
  });
  return await repo.save(resena);
};

export const deleteResena = async (id: number) => {
  const repo = getResenaRepository();
  const resena = await repo.findOne({ where: { id } });
  if (!resena) throw new Error("Reseña no encontrada");
  await repo.remove(resena);
  return "Reseña eliminada correctamente";
};

