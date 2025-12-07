
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { getUsuarioRepository } from "../repositories/usuario.repository";
import { getRolRepository } from "../../roles/repositories/rol.repository";
import { Usuario } from "../entities/usuario.entity";

const JWT_SECRET = "tu_clave_secreta"; // Cambiar a variable de entorno

export const getUsuarios = async () => {
    const repo = getUsuarioRepository();
    return await repo.find({ relations: ["rol", "pedidos", "resenas"] });
};

export const createUsuario = async (data: any) => {
    const usuarioRepo = getUsuarioRepository();
    const rolRepo = getRolRepository();

    const rol = await rolRepo.findOne({ where: { id: data.rol_id } });
    if (!rol) throw new Error("Rol no encontrado");

    const hashedPassword = await bcrypt.hash(data.password, 10);

    const usuario = usuarioRepo.create({
        nombre: data.nombre,
        correo: data.correo,
        password: hashedPassword,
        estado: data.estado || "activo",
        rol: rol
    });

    return await usuarioRepo.save(usuario);
};

export const updateUsuario = async (id: number, data: any) => {
    const usuarioRepo = getUsuarioRepository();
    const usuario = await usuarioRepo.findOne({ where: { id }, relations: ["rol"] });
    if (!usuario) throw new Error("Usuario no encontrado");

    if (data.rol_id) {
        const rolRepo = getRolRepository();
        const rol = await rolRepo.findOne({ where: { id: data.rol_id } });
        if (!rol) throw new Error("Rol no encontrado");
        data.rol = rol;
    }

    usuarioRepo.merge(usuario, data);
    return await usuarioRepo.save(usuario);
};

export const deleteUsuario = async (id: number) => {
    const usuarioRepo = getUsuarioRepository();
    const usuario = await usuarioRepo.findOne({ where: { id } });
    if (!usuario) throw new Error("Usuario no encontrado");

    await usuarioRepo.remove(usuario);
    return "Usuario eliminado correctamente";
};

export const loginUsuario = async (correo: string, password: string) => {
    const usuarioRepo = getUsuarioRepository();
    const usuario = await usuarioRepo.findOne({ where: { correo }, relations: ["rol"] });

    if (!usuario) throw new Error("Usuario no encontrado");
    if (usuario.estado !== "activo") throw new Error("Usuario inactivo");

    const validPassword = await bcrypt.compare(password, usuario.password);
    if (!validPassword) throw new Error("Contraseña incorrecta");

    const token = jwt.sign(
        { id: usuario.id, correo: usuario.correo, rol: usuario.rol.nombre },
        JWT_SECRET,
        { expiresIn: "8h" }
    );

    return { usuario, token };
};

