import { Router } from "express";
import { getPedidos, createPedido, updatePedido, deletePedido } from "../services/pedido.service";

const router = Router();

// GET
router.get("/", async (req, res) => {
    res.json(await getPedidos());
});

// POST
router.post("/", async (req, res) => {
    res.json(await createPedido(req.body));
});

// PUT
router.put("/:id", async (req, res) => {
    try {
        res.json(await updatePedido(Number(req.params.id), req.body));
    } catch (error: any) {
        res.status(400).json({ message: error.message });
    }
});

// DELETE
router.delete("/:id", async (req, res) => {
    try {
        res.json({ message: await deletePedido(Number(req.params.id)) });
    } catch (error: any) {
        res.status(400).json({ message: error.message });
    }
});

export default router;
