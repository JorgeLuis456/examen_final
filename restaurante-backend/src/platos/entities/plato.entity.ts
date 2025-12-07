
import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany, JoinColumn } from "typeorm";
import { Categoria } from "../../categorias/entities/categoria.entity";
import { DetallePedido } from "../../detallePedidos/entities/detallePedido.entity";
import { Resena } from "../../resenas/entities/resena.entity";

@Entity("plato")
export class Plato {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column()
    nombre!: string;

    @Column({ nullable: true })
    descripcion!: string;

    @Column("decimal", { precision: 10, scale: 2 })
    precio!: number;

    @Column({ nullable: true })
    imagen!: string;

    @Column({ default: true })
    disponible!: boolean;

    // Relaciones
    @ManyToOne(() => Categoria, categoria => categoria.platos)
    @JoinColumn({ name: "categoria_id" })
    categoria!: Categoria;

    @OneToMany(() => DetallePedido, detalle => detalle.plato)
    detalles!: DetallePedido[];

    @OneToMany(() => Resena, resena => resena.plato)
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

