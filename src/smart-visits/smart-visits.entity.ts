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

  @Column({ type: 'timestamp', nullable: true })
  decoded_timestamp: Date | null;

  @Column({ type: 'varchar', length: 50, nullable: true })
  decoded_reading: string | null;

  @Column({ type: 'varchar', length: 50, nullable: true })
  decoded_version: string | null;

  @ManyToOne(() => Utility, (utility) => utility.visits)
  @JoinColumn({ name: 'utility_id' })
  utility: Utility;
}
