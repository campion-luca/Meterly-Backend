import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';
@Entity({ schema: 'operations', name: 'smart_extra_visits' })
export class SmartExtraVisits {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 20 })
  brand: string;

  @Column({ length: 20 })
  serial_number: string;

  @Column({ length: 512 })
  payload: string;

  @Column()
  reading_timestamp: Date;

  @Column()
  sync_timestamp: Date;
}
