
import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany, JoinColumn } from "typeorm";
import { Rol } from "../../roles/entities/rol.entity";
import { Pedido } from "../../pedidos/entities/pedido.entity";
import { Resena } from "../../resenas/entities/resena.entity";

@Entity("usuario")
export class Usuario {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column()
    nombre!: string;

    @Column({ unique: true })
    correo!: string;

    @Column()
    password!: string;

    @Column({ type: "enum", enum: ["activo","inactivo"], default: "activo" })
    estado!: "activo" | "inactivo";

    // Relaciones
    @ManyToOne(() => Rol, rol => rol.usuarios)
    @JoinColumn({ name: "rol_id" })
    rol!: Rol;

    @OneToMany(() => Pedido, pedido => pedido.usuario)
    pedidos!: Pedido[];

    @OneToMany(() => Resena, resena => resena.usuario)
    resenas!: Resena[];

    // Auditoría
    @Column({ type: "datetime", default: () => "CURRENT_TIMESTAMP" })
    fecha_creado!: Date;

    @Column({ type: "datetime", nullable: true })
    fecha_modificado!: Date;

    @Column({ nullable: true })
    creado_por!: number;

    @Column({ nullable: true })
    modificado_por!: number;
}
