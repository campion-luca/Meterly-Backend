import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity({ schema: 'config', name: 'alarms' })
export class AlarmsEntity {
  @PrimaryGeneratedColumn({ name: 'id_alarm', type: 'integer' })
  id: number;

  @Column({ type: 'varchar', length: 20 })
  brand: string;

  @Column({ name: 'position', type: 'integer' })
  position: number;

  @Column({ type: 'varchar', length: 20 })
  code: string;

  @Column({ type: 'text', nullable: true })
  description: string | null;
}
