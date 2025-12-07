import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from "typeorm";
import { Usuario } from "../../usuarios/entities/usuario.entity";
import { Plato } from "../../platos/entities/plato.entity";

@Entity("resena")
export class Resena {
    @PrimaryGeneratedColumn()
    id!: number;

    @ManyToOne(() => Usuario, usuario => usuario.resenas)
    @JoinColumn({ name: "usuario_id" })
    usuario!: Usuario;

    @ManyToOne(() => Plato, plato => plato.resenas)
    @JoinColumn({ name: "plato_id" })
    plato!: Plato;

    @Column({ type: "int" })
    puntuacion!: number; // 1 a 5

    @Column({ nullable: true })
    comentario!: string;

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
