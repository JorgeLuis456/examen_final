
import { Router } from "express";
import { getDetallePedidos, createDetallePedido, updateDetallePedido, deleteDetallePedido } from "../services/detallePedido.service";

const router = Router();

// GET
router.get("/", async (req, res) => {
    try {
        const detalles = await getDetallePedidos();
        res.json(detalles);
    } catch (error: any) {
        res.status(500).json({ message: error.message });
    }
});

// POST
router.post("/", async (req, res) => {
    try {
        const detalle = await createDetallePedido(req.body);
        res.json(detalle);
    } catch (error: any) {
        res.status(400).json({ message: error.message });
    }
});

// PUT
router.put("/:id", async (req, res) => {
    try {
        const detalle = await updateDetallePedido(Number(req.params.id), req.body);
        res.json(detalle);
    } catch (error: any) {
        res.status(400).json({ message: error.message });
    }
});

// DELETE
router.delete("/:id", async (req, res) => {
    try {
        const msg = await deleteDetallePedido(Number(req.params.id));
        res.json({ message: msg });
    } catch (error: any) {
        res.status(400).json({ message: error.message });
    }
});

export default router;
