/*
import "reflect-metadata";
import { DataSource } from "typeorm";

// ENTIDADES
import { Usuario } from "./usuarios/entities/usuario.entity";
import { Plato } from "./platos/entities/plato.entity";
import { Rol } from "./roles/entities/rol.entity";
import { Categoria } from "./categorias/entities/categoria.entity";
import { Pedido } from "./pedidos/entities/pedido.entity";
import { DetallePedido } from "./detallePedidos/entities/detallePedido.entity";
import { Resena } from "./resenas/entities/resena.entity";

export const AppDataSource = new DataSource({
    type: "mysql",
    host: "localhost",
    port: 3306,
    username: "root",          // Cambiar si tu MySQL tiene otro usuario
    password: "jorge",         // Cambiar según tu contraseña
    database: "Guindas",       // Tu base de datos real
    synchronize: false,         // Crea tablas automáticamente según entidades
    logging: true,
    entities: [Usuario, Plato, Rol, Categoria, Pedido, DetallePedido, Resena],
    migrations: [],
    subscribers: [],
});
*/
import "reflect-metadata";
import { DataSource } from "typeorm";

// ENTIDADES
import { Usuario } from "./usuarios/entities/usuario.entity";
import { Plato } from "./platos/entities/plato.entity";
import { Rol } from "./roles/entities/rol.entity";
import { Categoria } from "./categorias/entities/categoria.entity";
import { Pedido } from "./pedidos/entities/pedido.entity";
import { DetallePedido } from "./detallePedidos/entities/detallePedido.entity";
import { Resena } from "./resenas/entities/resena.entity";

export const AppDataSource = new DataSource({
    type: "mysql",
    host: "localhost",
    port: 3306,
    username: "root",          // usuario MySQL
    password: "jorge",       
    database: "Guindas",       //base de datos
    synchronize: false,
    logging: true,
    entities: [Usuario, Plato, Rol, Categoria, Pedido, DetallePedido, Resena],
    migrations: [],
    subscribers: [],
});
