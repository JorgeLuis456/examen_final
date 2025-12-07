
import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from "typeorm";
import { Pedido } from "../../pedidos/entities/pedido.entity";
import { Plato } from "../../platos/entities/plato.entity";

@Entity("detalle_pedido")
export class DetallePedido {
  @PrimaryGeneratedColumn()
  id!: number;

  @ManyToOne(() => Pedido, pedido => pedido.detallePedidos)
  @JoinColumn({ name: "pedido_id" })
  pedido!: Pedido;

  @ManyToOne(() => Plato, plato => plato.detalles)
  @JoinColumn({ name: "plato_id" })
  plato!: Plato;

  @Column({ type: "int", default: 1 })
  cantidad!: number;

  @Column("decimal", { precision: 10, scale: 2, default: 0 })
  subtotal!: number;

  @Column({ nullable: true })
  nota!: string;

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
