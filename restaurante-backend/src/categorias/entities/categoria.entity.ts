import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from "typeorm";
import { Plato } from "../../platos/entities/plato.entity";

@Entity("categoria")
export class Categoria {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column()
    nombre!: string;

    @Column({ nullable: true })
    descripcion!: string;

    // Relaciones
    @OneToMany(() => Plato, plato => plato.categoria)
    platos!: Plato[];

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
