import "reflect-metadata";
import { AppDataSource } from "../../data-source";
import { getUsuarioRepository } from "../repositories/usuario.repository";
import bcrypt from "bcryptjs";

const run = async () => {
  try {
    await AppDataSource.initialize();
    const repo = getUsuarioRepository();

    const usuarios = await repo.find();
    for (const usuario of usuarios) {
      if (!usuario.password.startsWith("$2a$")) { // Si no está hasheada
        const hashed = await bcrypt.hash(usuario.password, 10);
        usuario.password = hashed;
        await repo.save(usuario);
        console.log(`Usuario ${usuario.correo} actualizado`);
      }
    }

    console.log("Todos los usuarios han sido actualizados");
    process.exit(0);
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

run();
