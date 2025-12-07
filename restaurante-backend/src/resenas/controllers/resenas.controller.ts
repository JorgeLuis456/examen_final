import { Router } from "express";
import { getResenas, createResena, updateResena, deleteResena } from "../services/resena.service";

const router = Router();

// GET
router.get("/", async (req, res) => {
    res.json(await getResenas());
});

// POST
router.post("/", async (req, res) => {
    res.json(await createResena(req.body));
});

// PUT
router.put("/:id", async (req, res) => {
    try {
        res.json(await updateResena(Number(req.params.id), req.body));
    } catch (error: any) {
        res.status(400).json({ message: error.message });
    }
});

// DELETE
router.delete("/:id", async (req, res) => {
    try {
        res.json({ message: await deleteResena(Number(req.params.id)) });
    } catch (error: any) {
        res.status(400).json({ message: error.message });
    }
});

export default router;
