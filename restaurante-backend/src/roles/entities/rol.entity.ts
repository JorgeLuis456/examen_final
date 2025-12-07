import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from "typeorm";
import { Usuario } from "../../usuarios/entities/usuario.entity";

@Entity("rol")
export class Rol {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column({ unique: true })
    nombre!: string;

    @Column({ nullable: true })
    descripcion!: string;

    // Relaciones
    @OneToMany(() => Usuario, usuario => usuario.rol)
    usuarios!: Usuario[];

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
