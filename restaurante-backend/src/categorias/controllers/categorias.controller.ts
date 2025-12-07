import { Router } from "express";
import { getCategorias, createCategoria, updateCategoria, deleteCategoria } from "../services/categoria.service";

const router = Router();

// GET
router.get("/", async (req, res) => {
    res.json(await getCategorias());
});

// POST
router.post("/", async (req, res) => {
    res.json(await createCategoria(req.body));
});

// PUT
router.put("/:id", async (req, res) => {
    try {
        res.json(await updateCategoria(Number(req.params.id), req.body));
    } catch (error: any) {
        res.status(400).json({ message: error.message });
    }
});

// DELETE
router.delete("/:id", async (req, res) => {
    try {
        res.json({ message: await deleteCategoria(Number(req.params.id)) });
    } catch (error: any) {
        res.status(400).json({ message: error.message });
    }
});

export default router;
