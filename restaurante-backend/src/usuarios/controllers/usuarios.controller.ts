
import { Router } from "express";
import { getUsuarios, createUsuario, updateUsuario, deleteUsuario, loginUsuario } from "../services/usuario.service";

const router = Router();

// LOGIN
router.post("/login", async (req, res) => {
    try {
        const { correo, password } = req.body;
        const result = await loginUsuario(correo, password);
        res.json(result);
    } catch (error: any) {
        res.status(400).json({ message: error.message });
    }
});

// GET USUARIOS
router.get("/", async (req, res) => {
    res.json(await getUsuarios());
});

// CREATE USUARIO
router.post("/", async (req, res) => {
    res.json(await createUsuario(req.body));
});

// UPDATE USUARIO
router.put("/:id", async (req, res) => {
    try {
        res.json(await updateUsuario(Number(req.params.id), req.body));
    } catch (error: any) {
        res.status(400).json({ message: error.message });
    }
});

// DELETE USUARIO
router.delete("/:id", async (req, res) => {
    try {
        res.json({ message: await deleteUsuario(Number(req.params.id)) });
    } catch (error: any) {
        res.status(400).json({ message: error.message });
    }
});

export default router;
