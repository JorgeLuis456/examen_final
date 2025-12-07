
import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany, JoinColumn } from "typeorm";
import { Usuario } from "../../usuarios/entities/usuario.entity";
import { DetallePedido } from "../../detallePedidos/entities/detallePedido.entity";

@Entity("pedido")
export class Pedido {
  @PrimaryGeneratedColumn()
  id!: number;

  @ManyToOne(() => Usuario, usuario => usuario.pedidos)
  @JoinColumn({ name: "usuario_id" })
  usuario!: Usuario;

  @Column({ type: "datetime", default: () => "CURRENT_TIMESTAMP" })
  fecha_pedido!: Date;

  @Column({ type: "time", nullable: true })
  hora_retiro!: string;

  @Column("decimal", { precision: 10, scale: 2, default: 0 })
  subtotal!: number;

  @Column("decimal", { precision: 10, scale: 2, default: 0 })
  total!: number;

  @Column({ type: "enum", enum: ["efectivo", "qr", "tarjeta"], default: "efectivo" })
  metodo_pago!: "efectivo" | "qr" | "tarjeta";

  @Column({ type: "enum", enum: ["pendiente","preparando","listo","entregado","cancelado"], default: "pendiente" })
  estado!: string;

  @Column({ type: "datetime", nullable: true })
  fecha_entrega!: Date;

  // Relación con detalles
  @OneToMany(() => DetallePedido, detalle => detalle.pedido, { cascade: true })
  detallePedidos!: DetallePedido[];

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


