
import { Router } from "express";
import { getPlatos, createPlato, updatePlato, deletePlato } from "../services/plato.service";

const router = Router();

// GET
router.get("/", async (req, res) => {
    res.json(await getPlatos());
});

// POST
router.post("/", async (req, res) => {
    res.json(await createPlato(req.body));
});

// PUT
router.put("/:id", async (req, res) => {
    try {
        res.json(await updatePlato(Number(req.params.id), req.body));
    } catch (error: any) {
        res.status(400).json({ message: error.message });
    }
});

// DELETE
router.delete("/:id", async (req, res) => {
    try {
        res.json({ message: await deletePlato(Number(req.params.id)) });
    } catch (error: any) {
        res.status(400).json({ message: error.message });
    }
});

export default router;
