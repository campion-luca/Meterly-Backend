import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Utility } from '../utilities/utenze.entity';
import { Load } from '../loads/loads.entity';
import { User } from '../users/user.entity';

@Entity({ schema: 'operations', name: 'visits' })
export class Visit {
  @PrimaryGeneratedColumn()
  visit_id: number;

  @ManyToOne(() => Utility, (utility) => utility.visits)
  @JoinColumn({ name: 'utility_id' })
  utility: Utility;

  @ManyToOne(() => User, (user) => user.visits)
  @JoinColumn({ name: 'operator_id' })
  operator: User;

  @ManyToOne(() => Load, (load) => load.visits)
  @JoinColumn({ name: 'visit_load_id' })
  load: Load;

  @Column({ length: 1 })
  visit_type: string;

  @Column({ length: 12, nullable: true })
  reading_value: string;

  @Column()
  visit_date: Date;

  @Column()
  actual_visit_date: Date;

  @Column()
  visit_time: Date;

  @Column({ nullable: true })
  measurement_1: number;

  @Column({ nullable: true })
  measurement_2: number;

  @Column({ nullable: true })
  measurement_3: number;

  @Column({ length: 100, nullable: true })
  visit_notes: string;

  @Column({ length: 8, nullable: true })
  new_street_number: string;

  @Column({ length: 20, nullable: true })
  new_meter_serial: string;

  @Column({ nullable: true })
  new_meter_digits: number;

  @Column({ type: 'float8', nullable: true })
  measured_latitude: number;

  @Column({ type: 'float8', nullable: true })
  measured_longitude: number;

  @Column({ type: 'float8', nullable: true })
  measured_altitude: number;

  @Column({ type: 'timestamp', nullable: true })
  coordinate_capture_timestamp: Date;

  @Column({ nullable: true })
  coordinate_precision: number;

  @Column({ length: 50, nullable: true })
  visit_photo_filename: string;

  @Column({ nullable: true })
  visit_photo_number: number;

  @Column({ length: 80, nullable: true })
  new_address: string;

  @Column({ length: 50, nullable: true })
  device_used: string;

  @Column({ default: false })
  visit_confirmed: boolean;

  @Column({ type: 'timestamp', nullable: true })
  visit_receipt_timestamp: Date;

  @Column({ length: 2 })
  visit_outcome_code: string;

  @Column({ nullable: true })
  visit_return_id: number;

  @Column({ length: 1, nullable: true })
  measured_accessibility: string;

  @Column({ nullable: true })
  previous_alternative_visit: number;

  @Column({ length: 40, nullable: true })
  new_location_type: string;

  @Column({ length: 80, nullable: true })
  new_company_name: string;

  @Column({ length: 20, nullable: true })
  visit_confirmation_operator: string;

  @Column({ type: 'timestamp', nullable: true })
  visit_verification_timestamp: Date;

  @Column({ length: 20, nullable: true })
  captured_phone_number: string;

  @Column({ default: false })
  visit_suspended: boolean;

  @Column({ default: true })
  last_visit_passage: boolean;
}
