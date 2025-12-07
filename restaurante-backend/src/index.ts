
import express from "express";
import cors from "cors";

// DATA SOURCE
import { AppDataSource } from "./data-source";

// ROUTES
import usuarioRouter from "./usuarios/controllers/usuarios.controller";
import platoRouter from "./platos/controllers/platos.controller";
import rolRouter from "./roles/controllers/rol.controller";
import categoriaRouter from "./categorias/controllers/categorias.controller";
import pedidoRouter from "./pedidos/controllers/pedidos.controller";
import detallePedidoRouter from "./detallePedidos/controllers/detallePedidos.controller";
import resenaRouter from "./resenas/controllers/resenas.controller";

// Inicializar DB
AppDataSource.initialize()
    .then(() => console.log("DB Conectada correctamente"))
    .catch(err => console.error("Error conectando a DB:", err));

const app = express();

// MIDDLEWARE
app.use(cors());
app.use(express.json());


// RUTAS
app.use("/usuarios", usuarioRouter);
app.use("/platos", platoRouter);
app.use("/roles", rolRouter);
app.use("/categorias", categoriaRouter);
app.use("/pedidos", pedidoRouter);
app.use("/detalle-pedidos", detallePedidoRouter);
app.use("/resenas", resenaRouter);

// PUERTO
const PORT = 3001;
app.listen(PORT, () => console.log(`Servidor backend corriendo en http://localhost:${PORT}`));




