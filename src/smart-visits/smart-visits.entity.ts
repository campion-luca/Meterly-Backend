import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Utility } from '../utilities/utenze.entity';

@Entity({ schema: 'operations', name: 'smart_visits' })
export class SmartVisits {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 20 })
  brand: string;

  @Column({ length: 20 })
  serial_number: string;

  @Column({ type: 'text' })
  payload: string;

  @Column()
  reading_timestamp: Date;

  @Column()
  sync_timestamp: Date;

  @ManyToOne(() => Utility, (utility) => utility.visits)
  @JoinColumn({ name: 'utility_id' })
  utility: Utility;
}
