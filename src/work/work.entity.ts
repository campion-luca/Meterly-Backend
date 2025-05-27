import { Entity, PrimaryColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { Procurement } from '../procurement/procurement.entity';

@Entity({ schema: 'operations', name: 'works' })
export class Work {
  @PrimaryColumn({ length: 30 })
  work_name: string;

  @ManyToOne(() => Procurement, (procurement) => procurement.works)
  @JoinColumn({ name: 'procurement_id' })
  procurement: Procurement;

  @Column({ type: 'date', nullable: true })
  start_date: string;

  @Column({ length: 100, nullable: true })
  work_description: string;

  @Column({ type: 'date', nullable: true })
  end_date: string;

  @Column({ length: 30 })
  frequency: string;

  @Column({ default: true })
  is_active: boolean;
}
