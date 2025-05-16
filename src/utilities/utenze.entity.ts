import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  OneToMany,
  JoinColumn,
} from 'typeorm';
import { Load } from '../loads/loads.entity';
import { Work } from '../work/work.entity';
import { State } from '../utility_status/states.entity';
import { Visit } from '../visit/visit.entity';

@Entity({ schema: 'operations', name: 'utilities' })
export class Utility {
  @PrimaryGeneratedColumn()
  utility_id: number;

  @Column({ length: 10 })
  authority_id: string;

  @ManyToOne(() => Work, (work) => work.utilities)
  @JoinColumn({ name: 'work_id' })
  work: Work;

  @ManyToOne(() => Load, (load) => load.utilities, { nullable: true })
  @JoinColumn({ name: 'load_id' })
  load: Load;

  @ManyToOne(() => State, (status) => status.utilities)
  @JoinColumn({ name: 'status_id' })
  status: State;

  @Column({ length: 10 })
  billing_period: string;

  @Column({ type: 'timestamp', nullable: true })
  min_reading_date: Date;

  @Column({ type: 'timestamp', nullable: true })
  max_reading_date: Date;

  @Column({ type: 'timestamp', nullable: true })
  reading_received_date: Date;

  @Column({ length: 8, nullable: true })
  zone_code: string;

  @Column({ length: 10, nullable: true })
  route_code: string;

  @Column({ length: 20 })
  user_code: string;

  @Column({ length: 50 })
  locality: string;

  @Column({ length: 80, nullable: true })
  district: string;

  @Column({ length: 5, nullable: true })
  postal_code: string;

  @Column({ length: 2, nullable: true })
  province: string;

  @Column({ length: 80 })
  address: string;

  @Column({ length: 10 })
  street_number: string;

  @Column({ length: 40, nullable: true })
  street_number_extension: string;

  @Column({ length: 80 })
  company_name: string;

  @Column({ length: 80, nullable: true })
  utility_notes: string;

  @Column({ length: 20 })
  meter_serial_number: string;

  @Column({ length: 20, nullable: true })
  meter_brand: string;

  @Column({ length: 20, nullable: true })
  meter_model: string;

  @Column({ length: 8, nullable: true })
  meter_diameter: string;

  @Column({ length: 10, nullable: true })
  meter_status: string;

  @Column({ length: 2, nullable: true })
  meter_digits: string;

  @Column({ length: 80, nullable: true })
  location_notes: string;

  @Column({ length: 1, nullable: true })
  utility_accessibility: string;

  @Column({ length: 16, nullable: true })
  pdr_pod_pdc: string;

  @Column({ type: 'timestamp', nullable: true })
  previous_reading_date: Date;

  @Column({ length: 12, nullable: true })
  previous_reading_value: string;

  @Column({ nullable: true })
  previous_consumption: number;

  @Column({ type: 'float8', nullable: true })
  lower_consumption_parameter: number;

  @Column({ type: 'float8', nullable: true })
  upper_consumption_parameter: number;

  @Column({ type: 'float8', nullable: true })
  authority_latitude: number;

  @Column({ type: 'float8', nullable: true })
  authority_longitude: number;

  @Column({ length: 20, nullable: true })
  self_reading_code: string;

  @Column({ length: 50, nullable: true })
  photo_basename: string;

  @Column({ length: 1, nullable: true })
  meter_type: string;

  @Column({ length: 30, nullable: true })
  phone_contact_1: string;

  @Column({ length: 30, nullable: true })
  phone_contact_2: string;

  @Column({ length: 30, nullable: true })
  email_contact: string;

  @Column({ length: 5000, nullable: true })
  fixed_header: string;

  @Column({ length: 20 })
  utility_period: string;

  @Column({ nullable: true })
  utility_readability: number;

  @Column({ length: 10, nullable: true })
  contract_code: string;

  @OneToMany(() => Visit, (visit) => visit.utility)
  visits: Visit[];
}
