import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { User } from '../users/user.entity';

@Entity({ schema: 'operations', name: 'extra_visits' })
export class ExtraVisit {
  @PrimaryGeneratedColumn({ name: 'visit_id' })
  visitId: number;

  @ManyToOne(() => User)
  @JoinColumn({ name: 'user_id' })
  user: User;

  @Column({ name: 'visit_type', type: 'char', length: 1 })
  visitType: string;

  @Column({ name: 'visit_reading', length: 12 })
  visitReading: string;

  @Column({ name: 'visit_date', type: 'timestamp' })
  visitDate: Date;

  @Column({ name: 'visit_time', type: 'timestamp' })
  visitTime: Date;

  @Column({ name: 'visit_notes', length: 100, nullable: true })
  visitNotes?: string;

  @Column({ name: 'new_location', length: 100, nullable: true })
  newLocation?: string;

  @Column({ name: 'new_address', length: 80, nullable: true })
  newAddress?: string;

  @Column({ name: 'new_street_number', length: 8, nullable: true })
  newStreetNumber?: string;

  @Column({ name: 'new_meter_id', length: 20, nullable: true })
  newMeterId?: string;

  @Column({ name: 'new_meter_reading', nullable: true })
  newMeterReading?: number;

  @Column({
    name: 'accessibility_detected',
    type: 'char',
    length: 1,
    nullable: true,
  })
  accessibilityDetected?: string;

  @Column({ name: 'latitude_detected', type: 'float', nullable: true })
  latitudeDetected?: number;

  @Column({ name: 'longitude_detected', type: 'float', nullable: true })
  longitudeDetected?: number;

  @Column({ name: 'altitude_detected', type: 'float', nullable: true })
  altitudeDetected?: number;

  @Column({ name: 'coordinates_timestamp', type: 'timestamp', nullable: true })
  coordinatesTimestamp?: Date;

  @Column({ name: 'position_accuracy', nullable: true })
  positionAccuracy?: number;

  @Column({ name: 'altitude_accuracy', nullable: true })
  altitudeAccuracy?: number;

  @Column({ name: 'new_installation', length: 80, nullable: true })
  newInstallation?: string;

  @Column({ name: 'new_installation_code', length: 20, nullable: true })
  newInstallationCode?: string;

  @Column({ name: 'new_company_name', length: 80, nullable: true })
  newCompanyName?: string;

  @Column({ name: 'device_info', length: 50, nullable: true })
  deviceInfo?: string;

  @Column({ name: 'visit_confirmed', nullable: true })
  visitConfirmed?: number;

  @Column({ name: 'visit_received_at', type: 'timestamp', nullable: true })
  visitReceivedAt?: Date;

  @Column({ name: 'visit_return_id', nullable: true })
  visitReturnId?: number;
}
