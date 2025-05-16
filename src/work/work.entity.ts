import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  OneToMany,
} from 'typeorm';
import { Procurement } from '../procurement/procurement.entity';
import { Load } from '../loads/loads.entity';
import { Utility } from '../utilities/utenze.entity';

@Entity({ schema: 'operations', name: 'works' })
export class Work {
  @PrimaryGeneratedColumn()
  work_id: number;

  @Column({ length: 255 })
  work_name: string;

  @ManyToOne(() => Procurement, (procurement) => procurement.works)
  @JoinColumn({ name: 'procurement_id' })
  procurement: Procurement;

  @Column({ type: 'date', nullable: true })
  start_date: string;

  @Column({ type: 'date', nullable: true })
  end_date: string;

  @OneToMany(() => Load, (load) => load.work)
  loads: Load[];

  @OneToMany(() => Utility, (utility) => utility.work)
  utilities: Utility[];
}
