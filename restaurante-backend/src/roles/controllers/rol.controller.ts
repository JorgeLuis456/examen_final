import { Router } from "express";
import { getRoles, createRol, updateRol, deleteRol } from "../services/rol.service";

const router = Router();

// GET
router.get("/", async (req, res) => {
    res.json(await getRoles());
});

// POST
router.post("/", async (req, res) => {
    res.json(await createRol(req.body));
});

// PUT
router.put("/:id", async (req, res) => {
    try {
        res.json(await updateRol(Number(req.params.id), req.body));
    } catch (error: any) {
        res.status(400).json({ message: error.message });
    }
});

// DELETE
router.delete("/:id", async (req, res) => {
    try {
        res.json({ message: await deleteRol(Number(req.params.id)) });
    } catch (error: any) {
        res.status(400).json({ message: error.message });
    }
});

export default router;
